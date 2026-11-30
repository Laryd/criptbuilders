// Creates or updates an admin account from ADMIN_EMAIL and ADMIN_PASSWORD.
// Run: npm run seed:admin   (reads .env.local)
// Running it again with a new ADMIN_PASSWORD resets that admin's password.
import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";
import { MongoClient } from "mongodb";

const { MONGODB_URI, MONGODB_DB = "criptbuilders", ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!MONGODB_URI) fail("MONGODB_URI isn't set.");
if (!ADMIN_EMAIL || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ADMIN_EMAIL)) fail("Set ADMIN_EMAIL to the admin's email address.");
if (!ADMIN_PASSWORD || ADMIN_PASSWORD.length < 10) fail("Set ADMIN_PASSWORD to at least 10 characters.");

// Same format as hashPassword in src/lib/auth.ts.
const salt = randomBytes(16);
const hash = await promisify(scrypt)(ADMIN_PASSWORD, salt, 64);
const passwordHash = `scrypt$${salt.toString("base64url")}$${hash.toString("base64url")}`;

const email = ADMIN_EMAIL.trim().toLowerCase();
const client = new MongoClient(MONGODB_URI);
try {
  const users = client.db(MONGODB_DB).collection("users");
  await users.createIndex({ email: 1 }, { unique: true });
  const result = await users.updateOne(
    { email },
    {
      $set: { passwordHash, ...(ADMIN_NAME ? { name: ADMIN_NAME } : {}) },
      $setOnInsert: { email, createdAt: new Date(), ...(ADMIN_NAME ? {} : { name: email.split("@")[0] }) },
    },
    { upsert: true },
  );
  console.log(result.upsertedCount ? `Created admin ${email}.` : `Updated the password for admin ${email}.`);
} finally {
  await client.close();
}
