import "server-only";
import { MongoClient, type Db } from "mongodb";

// One client per server instance, reused across requests and hot reloads.
const globalForMongo = globalThis as unknown as { _mongoClient?: Promise<MongoClient> };

export function hasDatabase() {
  return Boolean(process.env.MONGODB_URI);
}

export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  globalForMongo._mongoClient ??= new MongoClient(uri, { appName: "criptbuilders" }).connect();
  const client = await globalForMongo._mongoClient.catch((err) => {
    globalForMongo._mongoClient = undefined;
    throw err;
  });
  return client.db(process.env.MONGODB_DB || "criptbuilders");
}

export type SectionDoc = { _id: string; data: unknown; updatedAt: Date };

export async function sectionsCollection() {
  return (await getDb()).collection<SectionDoc>("sections");
}
