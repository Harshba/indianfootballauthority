import type { Event } from "@/db/schema";
import { isRecord } from "@/lib/api-utils";

const textLimits = {
  title: 160,
  description: 5000,
  venue: 200,
  city: 120,
  category: 80,
} as const;

const requiredTextFields = ["title", "description", "venue", "city", "category"] as const;
type EventWrite = Omit<Event, "_id" | "id" | "createdAt" | "updatedAt">;

export function isCompleteEventInput(value: Partial<EventWrite>): value is EventWrite {
  return (
    typeof value.title === "string" &&
    typeof value.description === "string" &&
    typeof value.eventDate === "string" &&
    (value.endDate === null || typeof value.endDate === "string") &&
    typeof value.venue === "string" &&
    typeof value.city === "string" &&
    typeof value.category === "string" &&
    (value.imageUrl === null || typeof value.imageUrl === "string")
  );
}

function isDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validateEventInput(
  input: unknown,
  partial = false,
): { data?: Partial<EventWrite>; error?: string } {
  if (!isRecord(input)) return { error: "Request body must be a JSON object." };

  const data: Partial<EventWrite> = {};

  for (const field of requiredTextFields) {
    const raw = input[field];
    if (raw === undefined && partial) continue;
    if (typeof raw !== "string" || !raw.trim()) {
      return { error: `${field} is required.` };
    }

    const value = raw.trim();
    if (value.length > textLimits[field]) {
      return { error: `${field} must be ${textLimits[field]} characters or fewer.` };
    }
    data[field] = value;
  }

  const rawEventDate = input.eventDate;
  if (rawEventDate !== undefined || !partial) {
    if (typeof rawEventDate !== "string" || !isDate(rawEventDate)) {
      return { error: "eventDate must be a valid YYYY-MM-DD date." };
    }
    data.eventDate = rawEventDate;
  }

  const rawEndDate = input.endDate;
  if (rawEndDate !== undefined || !partial) {
    if (
      rawEndDate !== null &&
      (typeof rawEndDate !== "string" || !isDate(rawEndDate))
    ) {
      return { error: "endDate must be null or a valid YYYY-MM-DD date." };
    }
    if (rawEndDate === null || typeof rawEndDate === "string") {
      data.endDate = rawEndDate;
    }
  }

  const rawImageUrl = input.imageUrl;
  if (rawImageUrl !== undefined || !partial) {
    if (
      rawImageUrl !== null &&
      (typeof rawImageUrl !== "string" ||
        !/^\/images\/[a-zA-Z0-9._/-]+$/.test(rawImageUrl) ||
        rawImageUrl.includes(".."))
    ) {
      return { error: "imageUrl must be null or a local path under /images/." };
    }
    if (rawImageUrl === null || typeof rawImageUrl === "string") {
      data.imageUrl = rawImageUrl;
    }
  }

  if (Object.keys(data).length === 0) {
    return { error: "Provide at least one event field to update." };
  }

  const eventDate = data.eventDate;
  const endDate = data.endDate;
  if (eventDate && endDate && endDate < eventDate) {
    return { error: "endDate cannot be earlier than eventDate." };
  }

  return { data };
}

export function toEventResponse(event: Event) {
  const { _id, ...rest } = event;
  return { ...rest, id: _id?.toString() ?? event.id };
}
