import { ObjectId } from "mongodb";
import { getDb } from "@/db";
import {
  InvalidLicenseFileError,
  isAllowedLicenseFileSize,
  removeLicenseDocument,
  storeLicenseDocument,
  type LicenseDocumentField,
} from "@/db/private-files";
import type { LicenseApplication } from "@/db/schema";
import { sendAdminNotification } from "@/lib/email-notifications";

export const runtime = "nodejs";

const requiredFiles = [
  ["idProof", "idProofFile"],
  ["photo", "photoFile"],
  ["hivReport", "hivReportFile"],
  ["hepatitisReport", "hepatitisReportFile"],
  ["hcvReport", "hcvReportFile"],
] as const satisfies readonly (readonly [string, LicenseDocumentField])[];
const MAX_FORM_DATA_SIZE = 27 * 1024 * 1024;

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function readText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("multipart/form-data")) {
    return Response.json(
      { ok: false, error: "Content-Type must be multipart/form-data." },
      { status: 415 },
    );
  }
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_FORM_DATA_SIZE) {
    return Response.json(
      { ok: false, error: "The complete application upload must be 27MB or smaller." },
      { status: 413 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ ok: false, error: "Invalid multipart form data." }, { status: 400 });
  }

  const fullName = readText(formData, "fullName");
  const address = readText(formData, "address");
  const gender = readText(formData, "gender");
  const dateOfBirth = readText(formData, "dateOfBirth");
  const email = readText(formData, "email");
  const phone = readText(formData, "phone");
  const heightCm = readText(formData, "heightCm");
  const agreed = formData.get("agreed") === "yes";

  if (!fullName || !address || !gender || !dateOfBirth || !email || !phone) {
    return Response.json(
      { ok: false, error: "Please fill in all required personal details." },
      { status: 400 },
    );
  }
  if (
    fullName.length > 120 ||
    address.length > 300 ||
    email.length > 160 ||
    phone.length > 30 ||
    heightCm.length > 10
  ) {
    return Response.json(
      { ok: false, error: "One or more fields exceed the allowed length." },
      { status: 400 },
    );
  }
  if (!isValidEmail(email)) {
    return Response.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 },
    );
  }
  if (!["Male", "Female", "Other"].includes(gender)) {
    return Response.json({ ok: false, error: "Please select a valid gender." }, { status: 400 });
  }
  if (!isValidDate(dateOfBirth) || dateOfBirth > new Date().toISOString().slice(0, 10)) {
    return Response.json(
      { ok: false, error: "Please provide a valid date of birth." },
      { status: 400 },
    );
  }
  if (heightCm && (!/^\d{1,3}$/.test(heightCm) || Number(heightCm) < 100 || Number(heightCm) > 230)) {
    return Response.json(
      { ok: false, error: "Height must be between 100 and 230 cm." },
      { status: 400 },
    );
  }
  if (!agreed) {
    return Response.json(
      { ok: false, error: "You must agree to the declaration before submitting." },
      { status: 400 },
    );
  }

  const uploadEntries = requiredFiles.map(([formField]) => formData.getAll(formField));
  if (
    uploadEntries.some(
      (entries) =>
        entries.length !== 1 ||
        !entries[0] ||
        typeof entries[0] === "string" ||
        !(entries[0] instanceof File) ||
        entries[0].size === 0,
    )
  ) {
    return Response.json(
      { ok: false, error: "Please upload all mandatory documents." },
      { status: 400 },
    );
  }
  const uploadFiles = uploadEntries.map((entries) => entries[0]);
  const totalFileSize = uploadFiles.reduce(
    (total, entry) => total + (entry instanceof File ? entry.size : 0),
    0,
  );
  if (!isAllowedLicenseFileSize(totalFileSize)) {
    return Response.json(
      { ok: false, error: "The combined document size must be 25MB or smaller." },
      { status: 413 },
    );
  }

  const applicationId = new ObjectId();
  const savedDocumentIds: string[] = [];

  try {
    const storedFiles: Partial<Record<LicenseDocumentField, string>> = {};
    for (const [index, [formField, documentField]] of requiredFiles.entries()) {
      const file = uploadFiles[index];
      if (!(file instanceof File)) continue;
      const fileId = await storeLicenseDocument(file, applicationId.toHexString(), documentField);
      savedDocumentIds.push(fileId);
      storedFiles[documentField] = fileId;
    }

    await getDb().collection<LicenseApplication>("licenseApplications").insertOne({
      _id: applicationId,
      fullName,
      address,
      gender,
      dateOfBirth,
      email,
      phone,
      heightCm: heightCm || null,
      idProofFile: storedFiles.idProofFile ?? null,
      photoFile: storedFiles.photoFile ?? null,
      hivReportFile: storedFiles.hivReportFile ?? null,
      hepatitisReportFile: storedFiles.hepatitisReportFile ?? null,
      hcvReportFile: storedFiles.hcvReportFile ?? null,
      agreed,
      status: "pending",
      createdAt: new Date(),
    });
  } catch (error) {
    const cleanup = await Promise.allSettled(savedDocumentIds.map(removeLicenseDocument));
    for (const result of cleanup) {
      if (result.status === "rejected") {
        console.error("Failed to clean up an incomplete license document upload", result.reason);
      }
    }

    if (error instanceof InvalidLicenseFileError) {
      return Response.json({ ok: false, error: error.message }, { status: 400 });
    }
    console.error("License application submission failed", error);
    return Response.json(
      { ok: false, error: "Unable to submit your application right now. Please try again later." },
      { status: 500 },
    );
  }

  const notification = await sendAdminNotification({
    subject: "New IFA license application",
    text: [
      `Application: IFA-${applicationId.toHexString()}`,
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      "A new application and its private documents are available in the admin API.",
    ].join("\n"),
    replyTo: email,
  });
  if (notification.status !== "sent") {
    console.warn("License application notification was not sent", notification);
  }

  return Response.json(
    {
      ok: true,
      applicationId: applicationId.toHexString(),
      notification: notification.status,
    },
    { status: 201 },
  );
}
