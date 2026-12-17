import { cookies } from "next/headers";
import crypto from "crypto";

const SESSION_COOKIE_NAME = "scriptus_admin_token";
const SECRET_KEY = process.env.ADMIN_SECRET_KEY || "scriptus_super_secret_master_key_2026";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "Scriptus.gcet@gmail.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "scriptus2026";

// Permitted admin emails
const ALLOWED_ADMIN_EMAILS = [
  "scriptus.gcet@gmail.com",
  "admin@scriptus.org",
  ADMIN_EMAIL.toLowerCase(),
];

export function createSessionToken(email: string): string {
  const timestamp = Date.now();
  const payload = `${email}:${timestamp}`;
  const signature = crypto.createHmac("sha256", SECRET_KEY).update(payload).digest("hex");
  return `${payload}:${signature}`;
}

export function verifySessionToken(token?: string | null): boolean {
  if (!token) return false;
  try {
    const raw = decodeURIComponent(token);
    const parts = raw.split(":");
    if (parts.length !== 3) return false;
    const [email, timestampStr, signature] = parts;
    const timestamp = parseInt(timestampStr, 10);
    // 7 days expiration
    if (Date.now() - timestamp > 7 * 24 * 60 * 60 * 1000) return false;

    const payload = `${email}:${timestampStr}`;
    const expectedSignature = crypto.createHmac("sha256", SECRET_KEY).update(payload).digest("hex");
    return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));
  } catch (err) {
    return false;
  }
}

export function checkAdminCredentials(email: string, pass: string): boolean {
  const normalized = email.trim().toLowerCase();
  return ALLOWED_ADMIN_EMAILS.includes(normalized) && pass === ADMIN_PASSWORD;
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export { SESSION_COOKIE_NAME, ADMIN_EMAIL };
