import { getDb } from "@/db";
import { ensureSeedData } from "@/db/seed";
import type { Event } from "@/db/schema";
import { requireAdmin } from "@/lib/admin-auth";
import { isRecord, parseObjectId } from "@/lib/api-utils";
import { isCompleteEventInput, toEventResponse, validateEventInput } from "@/lib/events";

type RouteContext = { params: Promise<{ id: string }> };

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const objectId = parseObjectId(id);
  if (!objectId) return Response.json({ ok: false, error: "Invalid event ID." }, { status: 400 });

  try {
    await ensureSeedData();
    const event = await getDb().collection<Event>("events").findOne({ _id: objectId });
    if (!event) return Response.json({ ok: false, error: "Event not found." }, { status: 404 });
    return Response.json({ ok: true, event: toEventResponse(event) });
  } catch (error) {
    console.error("Failed to load event", error);
    return Response.json({ ok: false, error: "Unable to load event." }, { status: 500 });
  }
}

async function updateEvent(request: Request, context: RouteContext, partial: boolean) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  const { id } = await context.params;
  const objectId = parseObjectId(id);
  if (!objectId) return Response.json({ ok: false, error: "Invalid event ID." }, { status: 400 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Request body must be valid JSON." }, { status: 400 });
  }
  if (!isRecord(body)) {
    return Response.json({ ok: false, error: "Request body must be a JSON object." }, { status: 400 });
  }

  try {
    const collection = getDb().collection<Event>("events");
    const current = await collection.findOne({ _id: objectId });
    if (!current) return Response.json({ ok: false, error: "Event not found." }, { status: 404 });

    const patch = partial ? validateEventInput(body, true) : null;
    if (patch?.error || (partial && !patch?.data)) {
      return Response.json(
        { ok: false, error: patch?.error ?? "Provide at least one event field to update." },
        { status: 400 },
      );
    }

    const input = partial ? { ...current, ...patch?.data } : body;
    const validation = validateEventInput(input, false);
    if (validation.error || !validation.data || !isCompleteEventInput(validation.data)) {
      return Response.json(
        { ok: false, error: validation.error ?? "Event fields are incomplete." },
        { status: 400 },
      );
    }

    await collection.updateOne(
      { _id: objectId },
      { $set: { ...validation.data, updatedAt: new Date() } },
    );
    const updated = await collection.findOne({ _id: objectId });
    return Response.json({ ok: true, event: updated ? toEventResponse(updated) : null });
  } catch (error) {
    console.error("Failed to update event", error);
    return Response.json({ ok: false, error: "Unable to update event." }, { status: 500 });
  }
}

export async function PUT(request: Request, context: RouteContext) {
  return updateEvent(request, context, false);
}

export async function PATCH(request: Request, context: RouteContext) {
  return updateEvent(request, context, true);
}

export async function DELETE(request: Request, { params }: RouteContext) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const objectId = parseObjectId(id);
  if (!objectId) return Response.json({ ok: false, error: "Invalid event ID." }, { status: 400 });

  try {
    const result = await getDb().collection<Event>("events").deleteOne({ _id: objectId });
    if (!result.deletedCount) {
      return Response.json({ ok: false, error: "Event not found." }, { status: 404 });
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Failed to delete event", error);
    return Response.json({ ok: false, error: "Unable to delete event." }, { status: 500 });
  }
}
