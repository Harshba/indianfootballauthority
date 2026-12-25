import { getDb } from "@/db";
import type { ContactMessage } from "@/db/schema";
import { requireAdmin } from "@/lib/admin-auth";
import { isRecord, parseObjectId } from "@/lib/api-utils";

type RouteContext = { params: Promise<{ id: string }> };
const contactStatuses = ["unread", "read", "resolved"] as const;

export async function PATCH(request: Request, { params }: RouteContext) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const objectId = parseObjectId(id);
  if (!objectId) return Response.json({ ok: false, error: "Invalid contact message ID." }, { status: 400 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Request body must be valid JSON." }, { status: 400 });
  }
  if (!isRecord(body) || !contactStatuses.includes(body.status as (typeof contactStatuses)[number])) {
    return Response.json({ ok: false, error: "Provide status unread, read, or resolved." }, { status: 400 });
  }

  try {
    const result = await getDb()
      .collection<ContactMessage>("contactMessages")
      .updateOne(
        { _id: objectId },
        { $set: { status: body.status as (typeof contactStatuses)[number], updatedAt: new Date() } },
      );
    if (!result.matchedCount) {
      return Response.json({ ok: false, error: "Contact message not found." }, { status: 404 });
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Failed to update contact message", error);
    return Response.json({ ok: false, error: "Unable to update contact message." }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: RouteContext) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const objectId = parseObjectId(id);
  if (!objectId) return Response.json({ ok: false, error: "Invalid contact message ID." }, { status: 400 });

  try {
    const result = await getDb()
      .collection<ContactMessage>("contactMessages")
      .deleteOne({ _id: objectId });
    if (!result.deletedCount) {
      return Response.json({ ok: false, error: "Contact message not found." }, { status: 404 });
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Failed to delete contact message", error);
    return Response.json({ ok: false, error: "Unable to delete contact message." }, { status: 500 });
  }
}
