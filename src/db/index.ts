import { createHash } from "node:crypto";
import type { Db } from "mongodb";
import { MongoClient } from "mongodb";

const databaseName = process.env.MONGODB_DB ?? "indian_football_authority";
const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsMongoClient?: MongoClient;
  __arenaNextJsMongoClientUriHash?: string;
};

function normalizeMongoUri(databaseUrl: string): string {
  const schemeSeparator = databaseUrl.indexOf("://");
  if (schemeSeparator === -1) return databaseUrl;

  const authorityStart = schemeSeparator + 3;
  const authorityEndOffset = databaseUrl.slice(authorityStart).search(/[/?#]/);
  const authorityEnd =
    authorityEndOffset === -1 ? databaseUrl.length : authorityStart + authorityEndOffset;
  const authority = databaseUrl.slice(authorityStart, authorityEnd);
  const hostSeparator = authority.lastIndexOf("@");
  if (hostSeparator === -1) return databaseUrl;

  const userInfo = authority.slice(0, hostSeparator);
  const passwordSeparator = userInfo.indexOf(":");
  if (passwordSeparator === -1) return databaseUrl;

  const username = userInfo.slice(0, passwordSeparator);
  const password = userInfo.slice(passwordSeparator + 1);
  let decodedPassword = password;

  try {
    decodedPassword = decodeURIComponent(password);
  } catch {
    // Let MongoClient report malformed percent encoding.
  }

  const normalizedAuthority =
    `${encodeURIComponent(username)}:${encodeURIComponent(decodedPassword)}` +
    authority.slice(hostSeparator);
  return databaseUrl.slice(0, authorityStart) + normalizedAuthority + databaseUrl.slice(authorityEnd);
}

function getMongoClient(): MongoClient {
  const databaseUrl = process.env.MONGODB_URI;
  if (!databaseUrl) {
    throw new Error("MONGODB_URI is required");
  }

  const normalizedUri = normalizeMongoUri(databaseUrl);
  const uriHash = createHash("sha256").update(normalizedUri).digest("hex");
  if (
    globalForDb.__arenaNextJsMongoClient &&
    globalForDb.__arenaNextJsMongoClientUriHash === uriHash
  ) {
    return globalForDb.__arenaNextJsMongoClient;
  }

  const staleClient = globalForDb.__arenaNextJsMongoClient;
  const mongoClient = new MongoClient(normalizedUri, {
    serverSelectionTimeoutMS: 8_000,
    connectTimeoutMS: 8_000,
  });
  globalForDb.__arenaNextJsMongoClient = mongoClient;
  globalForDb.__arenaNextJsMongoClientUriHash = uriHash;

  if (staleClient) {
    void staleClient.close().catch((error: unknown) => {
      console.warn("Failed to close stale MongoDB client", error);
    });
  }

  return mongoClient;
}

export function getDb(): Db {
  return getMongoClient().db(databaseName);
}
