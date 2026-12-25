import { getDb } from "@/db";
import type { LicenseApplication } from "@/db/schema";
import { requireAdmin } from "@/lib/admin-auth";
import { getPagination } from "@/lib/api-utils";
import type { Filter } from "mongodb";

export const dynamic = "force-dynamic";

const applicationStatuses = ["pending", "reviewing", "approved", "rejected"] as const;
const documentFields = [
  "idProofFile",
  "photoFile",
  "hivReportFile",
  "hepatitisReportFile",
  "hcvReportFile",
] as const;

export async function GET(request: Request) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  const url = new URL(request.url);
  const { page, limit, skip } = getPagination(url);
  const status = url.searchParams.get("status");
  if (status && !applicationStatuses.includes(status as (typeof applicationStatuses)[number])) {
    return Response.json({ ok: false, error: "Invalid application status." }, { status: 400 });
  }

  try {
    const collection = getDb().collection<LicenseApplication>("licenseApplications");
    const filter: Filter<LicenseApplication> = status
      ? { status: status as (typeof applicationStatuses)[number] }
      : {};
    const [applications, total] = await Promise.all([
      collection.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).toArray(),
      collection.countDocuments(filter),
    ]);

    return Response.json({
      ok: true,
      page,
      limit,
      total,
      applications: applications.map((application) => {
        const {
          _id,
          idProofFile,
          photoFile,
          hivReportFile,
          hepatitisReportFile,
          hcvReportFile,
          ...fields
        } = application;
        const fileIds = {
          idProofFile,
          photoFile,
          hivReportFile,
          hepatitisReportFile,
          hcvReportFile,
        };
        const documents = Object.fromEntries(
          documentFields.map((field) => [
            field,
            typeof fileIds[field] === "string" && /^[a-f\d]{24}$/i.test(fileIds[field])
              ? `/api/admin/license-applications/${_id?.toString()}/documents/${field}`
              : null,
          ]),
        );
        return { ...fields, id: _id?.toString(), documents };
      }),
    }, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (error) {
    console.error("Failed to load license applications", error);
    return Response.json({ ok: false, error: "Unable to load license applications." }, { status: 500 });
  }
}
