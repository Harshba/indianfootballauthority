import { getDb } from "@/db";
import { getLicenseDocumentBucket, licenseDocumentFields, type LicenseDocumentField } from "@/db/private-files";
import type { LicenseApplication } from "@/db/schema";
import { requireAdmin } from "@/lib/admin-auth";
import { parseObjectId } from "@/lib/api-utils";
import type { GridFSFile } from "mongodb";

type RouteContext = { params: Promise<{ id: string; field: string }> };

function isLicenseDocumentField(value: string): value is LicenseDocumentField {
  return (licenseDocumentFields as readonly string[]).includes(value);
}

function contentTypeExtension(contentType: unknown) {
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
      return null;
  }
}

export async function GET(request: Request, { params }: RouteContext) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  const { id, field } = await params;
  const applicationId = parseObjectId(id);
  if (!applicationId || !isLicenseDocumentField(field)) {
    return Response.json({ ok: false, error: "Invalid document reference." }, { status: 400 });
  }

  try {
    const application = await getDb()
      .collection<LicenseApplication>("licenseApplications")
      .findOne({ _id: applicationId });
    const fileIdString = application?.[field];
    if (!application || typeof fileIdString !== "string" || !/^[a-f\d]{24}$/i.test(fileIdString)) {
      return Response.json({ ok: false, error: "Document not found." }, { status: 404 });
    }

    const fileId = parseObjectId(fileIdString);
    if (!fileId) return Response.json({ ok: false, error: "Document not found." }, { status: 404 });
    const bucket = getLicenseDocumentBucket();
    const file = await bucket
      .find({
        _id: fileId,
        "metadata.applicationId": applicationId.toHexString(),
        "metadata.field": field,
      })
      .limit(1)
      .next() as GridFSFile | null;
    if (!file) return Response.json({ ok: false, error: "Document not found." }, { status: 404 });

    const contentType = file.metadata?.contentType;
    const extension = contentTypeExtension(contentType);
    if (!extension) {
      return Response.json({ ok: false, error: "Unsupported stored document type." }, { status: 415 });
    }

    const nodeStream = bucket.openDownloadStream(fileId);
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        nodeStream.on("data", (chunk: Buffer) => controller.enqueue(chunk));
        nodeStream.once("end", () => controller.close());
        nodeStream.once("error", (error) => controller.error(error));
      },
      cancel() {
        nodeStream.destroy();
      },
    });

    return new Response(body, {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${field}.${extension}"`,
        "Content-Length": String(file.length),
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Failed to download license document", error);
    return Response.json({ ok: false, error: "Unable to retrieve document." }, { status: 500 });
  }
}
