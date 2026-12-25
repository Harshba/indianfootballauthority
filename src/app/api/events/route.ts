import { getDb } from "@/db";
import { ensureSeedData } from "@/db/seed";
import type { Event } from "@/db/schema";
import { requireAdmin } from "@/lib/admin-auth";
import { isRecord } from "@/lib/api-utils";
import { isCompleteEventInput, toEventResponse, validateEventInput } from "@/lib/events";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureSeedData();
    const allEvents = await getDb()
      .collection<Event>("events")
      .find({})
      .sort({ eventDate: 1 })
      .toArray();
    const events = allEvents.map(toEventResponse);
    return Response.json({ ok: true, events });
  } catch (error) {
    console.error("Failed to load events", error);
    return Response.json({ ok: false, error: "Unable to load events" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Request body must be valid JSON." }, { status: 400 });
  }
  if (!isRecord(body)) {
    return Response.json({ ok: false, error: "Request body must be a JSON object." }, { status: 400 });
  }

  const validation = validateEventInput(body);
  if (validation.error || !validation.data || !isCompleteEventInput(validation.data)) {
    return Response.json(
      { ok: false, error: validation.error ?? "Event fields are incomplete." },
      { status: 400 },
    );
  }

  try {
    await ensureSeedData();
    const result = await getDb().collection<Event>("events").insertOne({
      ...validation.data,
      createdAt: new Date(),
    });
    const event = await getDb().collection<Event>("events").findOne({ _id: result.insertedId });
    return Response.json({ ok: true, event: event ? toEventResponse(event) : null }, { status: 201 });
  } catch (error) {
    console.error("Failed to create event", error);
    return Response.json({ ok: false, error: "Unable to create event." }, { status: 500 });
  }
}