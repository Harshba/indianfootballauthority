import { getDb } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await getDb().command({ ping: 1 });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Health check failed", error);
    return Response.json(
      { ok: false, database: "unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
