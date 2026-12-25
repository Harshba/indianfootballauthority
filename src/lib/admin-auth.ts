import { createHash, timingSafeEqual } from "node:crypto";

export function requireAdmin(request: Request): Response | null {
  const expectedKey = process.env.ADMIN_API_KEY;
  if (!expectedKey) {
    return Response.json(
      { ok: false, error: "Admin API is not configured." },
      { status: 503 },
    );
  }

  const authorization = request.headers.get("authorization");
  const token = authorization?.match(/^Bearer\s+(\S+)$/i)?.[1];
  if (!token) {
    return Response.json({ ok: false, error: "Admin authorization required." }, { status: 401 });
  }

  const expectedDigest = createHash("sha256").update(expectedKey).digest();
  const suppliedDigest = createHash("sha256").update(token).digest();
  if (!timingSafeEqual(expectedDigest, suppliedDigest)) {
    return Response.json({ ok: false, error: "Invalid admin credentials." }, { status: 401 });
  }

  return null;
}
