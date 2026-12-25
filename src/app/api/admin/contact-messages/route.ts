import { getDb } from "@/db";
import type { ContactMessage } from "@/db/schema";
import { requireAdmin } from "@/lib/admin-auth";
import { getPagination } from "@/lib/api-utils";
import type { Filter } from "mongodb";

export const dynamic = "force-dynamic";

const contactStatuses = ["unread", "read", "resolved"] as const;

export async function GET(request: Request) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  const url = new URL(request.url);
  const { page, limit, skip } = getPagination(url);
  const status = url.searchParams.get("status");
  if (status && !contactStatuses.includes(status as (typeof contactStatuses)[number])) {
    return Response.json({ ok: false, error: "Invalid contact message status." }, { status: 400 });
  }

  try {
    const collection = getDb().collection<ContactMessage>("contactMessages");
    const filter: Filter<ContactMessage> = status
      ? { status: status as (typeof contactStatuses)[number] }
      : {};
    const [messages, total] = await Promise.all([
      collection.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).toArray(),
      collection.countDocuments(filter),
    ]);

    return Response.json({
      ok: true,
      page,
      limit,
      total,
      messages: messages.map(({ _id, ...message }) => ({
        ...message,
        id: _id?.toString(),
      })),
    }, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (error) {
    console.error("Failed to load contact messages", error);
    return Response.json({ ok: false, error: "Unable to load contact messages." }, { status: 500 });
  }
}
