import { randomUUID } from "node:crypto";
import { finished } from "node:stream/promises";
import { GridFSBucket, ObjectId } from "mongodb";
import { getDb } from "@/db";

export const licenseDocumentFields = [
  "idProofFile",
  "photoFile",
  "hivReportFile",
  "hepatitisReportFile",
  "hcvReportFile",
] as const;

export type LicenseDocumentField = (typeof licenseDocumentFields)[number];

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_TOTAL_FILE_SIZE = 25 * 1024 * 1024;
const uploadBucketName = "licenseDocuments";

export class InvalidLicenseFileError extends Error {}

function detectContentType(buffer: Buffer): "application/pdf" | "image/jpeg" | "image/png" | "image/webp" | null {
  if (buffer.subarray(0, 5).toString() === "%PDF-") return "application/pdf";
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return "image/jpeg";
  if (buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    return "image/png";
  }
  if (buffer.subarray(0, 4).toString() === "RIFF" && buffer.subarray(8, 12).toString() === "WEBP") {
    return "image/webp";
  }
  return null;
}

function fileExtension(contentType: string) {
  switch (contentType) {
    case "application/pdf":
      return "pdf";
    case "image/jpeg":
      return "jpg";
    case "image/png":
      return "png";
    case "image/webp":
      return "webp";
    default:
      throw new Error("Unsupported document file type.");
  }
}

export function getLicenseDocumentBucket() {
  return new GridFSBucket(getDb(), { bucketName: uploadBucketName });
}

export async function storeLicenseDocument(
  file: File,
  applicationId: string,
  field: LicenseDocumentField,
) {
  if (file.size === 0) {
    throw new InvalidLicenseFileError("Please upload all mandatory documents.");
  }
  if (file.size > MAX_FILE_SIZE) {
    throw new InvalidLicenseFileError("Each document must be 5MB or smaller.");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const contentType = detectContentType(buffer);
  const isPhoto = field === "photoFile";
  if (!contentType || (isPhoto && !contentType.startsWith("image/"))) {
    throw new InvalidLicenseFileError(
      isPhoto
        ? "The photograph must be a valid JPEG, PNG or WebP image."
        : "Documents must be valid PDF, JPEG, PNG or WebP files.",
    );
  }

  const extension = fileExtension(contentType);
  const bucket = getLicenseDocumentBucket();
  const upload = bucket.openUploadStream(
    `${field}-${randomUUID()}.${extension}`,
    {
      metadata: {
        applicationId,
        field,
        contentType,
        downloadName: `${field}.${extension}`,
      },
    },
  );
  upload.end(buffer);
  await finished(upload);

  return upload.id.toHexString();
}

export async function removeLicenseDocument(fileId: string) {
  const bucket = getLicenseDocumentBucket();
  await bucket.delete(new ObjectId(fileId));
}

export function isAllowedLicenseFileSize(totalBytes: number) {
  return totalBytes <= MAX_TOTAL_FILE_SIZE;
}
