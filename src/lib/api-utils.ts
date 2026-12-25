import { ObjectId } from "mongodb";

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function parseObjectId(value: string): ObjectId | null {
  return /^[a-f\d]{24}$/i.test(value) ? new ObjectId(value) : null;
}

export function getPagination(url: URL) {
  const requestedPage = Number(url.searchParams.get("page") ?? 1);
  const requestedLimit = Number(url.searchParams.get("limit") ?? 25);
  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? Math.min(requestedPage, 1_000_000)
      : 1;
  const limit =
    Number.isSafeInteger(requestedLimit) && requestedLimit > 0
      ? Math.min(requestedLimit, 100)
      : 25;

  return { page, limit, skip: (page - 1) * limit };
}
