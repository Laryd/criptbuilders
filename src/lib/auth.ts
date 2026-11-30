import "server-only";
import { createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { ObjectId } from "mongodb";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { getDb, hasDatabase } from "./mongodb";

const COOKIE = "cb_admin";
const MAX_AGE = 60 * 60 * 24 * 7; // a week

const scryptAsync = promisify(scrypt) as (password: string, salt: Buffer, keylen: number) => Promise<Buffer>;

// Admin accounts. Create the first one with `npm run seed:admin`.
export type AdminUser = {
  _id: ObjectId;
  email: string;
  name: string;
  // scrypt$<salt>$<hash>, both base64url. Written by scripts/seed-admin.mjs too.
  passwordHash: string;
  createdAt: Date;
};

export async function usersCollection() {
  return (await getDb()).collection<AdminUser>("users");
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const hash = await scryptAsync(password, salt, 64);
  return `scrypt$${salt.toString("base64url")}$${hash.toString("base64url")}`;
}

async function verifyPassword(password: string, stored: string) {
  const [scheme, salt, hash] = stored.split("$");
  if (scheme !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "base64url");
  const actual = await scryptAsync(password, Buffer.from(salt, "base64url"), expected.length);
  return timingSafeEqual(actual, expected);
}

// Spent on unknown emails too, so response time doesn't reveal which emails exist.
const DUMMY_HASH = `scrypt$${Buffer.alloc(16).toString("base64url")}$${Buffer.alloc(64).toString("base64url")}`;

function sessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  return secret && secret.length >= 16 ? secret : null;
}

export function adminConfigured() {
  return hasDatabase() && sessionSecret() !== null;
}

// The signature covers the password hash, so changing a password signs that
// user out everywhere. Changing ADMIN_SESSION_SECRET signs everyone out.
function sign(userId: string, expires: string, passwordHash: string, secret: string) {
  return createHmac("sha256", secret).update(`${userId}.${expires}.${passwordHash}`).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export async function checkCredentials(email: string, password: string): Promise<AdminUser | null> {
  const user = await (await usersCollection()).findOne({ email: email.trim().toLowerCase() });
  const ok = await verifyPassword(password, user?.passwordHash ?? DUMMY_HASH);
  return user && ok ? user : null;
}

export async function startSession(user: AdminUser) {
  const secret = sessionSecret();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not set");
  const id = user._id.toHexString();
  const expires = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  (await cookies()).set(COOKIE, `${id}.${expires}.${sign(id, expires, user.passwordHash, secret)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function currentAdmin(): Promise<AdminUser | null> {
  const secret = sessionSecret();
  const token = (await cookies()).get(COOKIE)?.value;
  if (!secret || !token || !hasDatabase()) return null;
  const [id, expires, signature] = token.split(".");
  if (!id || !expires || !signature || !/^[0-9a-f]{24}$/.test(id)) return null;
  // Reading the clock needs a request; connection() marks this as request-time work.
  await connection();
  if (Number(expires) * 1000 <= Date.now()) return null;
  const user = await (await usersCollection()).findOne({ _id: new ObjectId(id) });
  if (!user || !safeEqual(signature, sign(id, expires, user.passwordHash, secret))) return null;
  return user;
}

export async function isAdmin() {
  return (await currentAdmin()) !== null;
}

export async function requireAdmin() {
  const user = await currentAdmin();
  if (!user) redirect("/admin/login");
  return user;
}
