import { getDb } from "@/db";
import type { LicenseApplication } from "@/db/schema";
import { requireAdmin } from "@/lib/admin-auth";
import { isRecord, parseObjectId } from "@/lib/api-utils";

type RouteContext = { params: Promise<{ id: string }> };
const applicationStatuses = ["pending", "reviewing", "approved", "rejected"] as const;

export async function PATCH(request: Request, { params }: RouteContext) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const objectId = parseObjectId(id);
  if (!objectId) {
    return Response.json({ ok: false, error: "Invalid license application ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Request body must be valid JSON." }, { status: 400 });
  }
  if (!isRecord(body) || !applicationStatuses.includes(body.status as (typeof applicationStatuses)[number])) {
    return Response.json(
      { ok: false, error: "Provide status pending, reviewing, approved, or rejected." },
      { status: 400 },
    );
  }

  try {
    const result = await getDb()
      .collection<LicenseApplication>("licenseApplications")
      .updateOne(
        { _id: objectId },
        { $set: { status: body.status as (typeof applicationStatuses)[number], updatedAt: new Date() } },
      );
    if (!result.matchedCount) {
      return Response.json({ ok: false, error: "License application not found." }, { status: 404 });
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Failed to update license application", error);
    return Response.json({ ok: false, error: "Unable to update license application." }, { status: 500 });
  }
}
