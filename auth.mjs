import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { sql } from "./db.mjs";

const scrypt = promisify(scryptCb);
const SESSION_DAYS = 90;

export function cleanUsername(value) {
  return String(value || "").trim().replace(/\s+/g, " ");
}

export function usernameKey(value) {
  return cleanUsername(value).toLocaleLowerCase("en");
}

export function validUsername(value) {
  return /^[\p{L}\p{M}\p{N}_ ]{2,24}$/u.test(cleanUsername(value));
}

export function validPassword(value) {
  return typeof value === "string" && value.length >= 4 && value.length <= 72;
}

async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = await scrypt(password, salt, 32);
  return `scrypt$${salt}$${Buffer.from(hash).toString("hex")}`;
}

async function passwordMatches(password, stored) {
  const [kind, salt, hash] = String(stored || "").split("$");
  if (kind !== "scrypt" || !salt || !hash) return false;
  const actual = Buffer.from(await scrypt(password, salt, 32));
  const expected = Buffer.from(hash, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

function hashToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

function newId() {
  return randomBytes(12).toString("hex");
}

export async function registerUser(username, password) {
  const name = cleanUsername(username);
  if (!validUsername(name) || !validPassword(password)) {
    return { ok: false, error: "الاسم من حرفين إلى 24، وكلمة المرور من 4 حروف وفوق." };
  }
  const key = usernameKey(name);
  const existing = await sql("select id from users where username_key = $1", [key]);
  if (existing[0]) return { ok: false, error: "هذا الاسم مستخدم. اختاروا اسم ثاني." };
  const id = newId();
  await sql(
    "insert into users (id, username, username_key, password_hash) values ($1, $2, $3, $4)",
    [id, name, key, await hashPassword(password)],
  );
  return issueSession(id, name);
}

export async function loginUser(username, password) {
  const key = usernameKey(username);
  if (!key || !validPassword(password)) {
    return { ok: false, error: "الاسم أو كلمة المرور غلط." };
  }
  const rows = await sql("select id, username, password_hash from users where username_key = $1", [key]);
  const user = rows[0];
  if (!user || !(await passwordMatches(password, user.password_hash))) {
    return { ok: false, error: "الاسم أو كلمة المرور غلط." };
  }
  return issueSession(user.id, user.username);
}

async function issueSession(userId, name) {
  const token = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000).toISOString();
  await sql("delete from sessions where expires_at < now()");
  await sql(
    "insert into sessions (token_hash, user_id, expires_at) values ($1, $2, $3)",
    [hashToken(token), userId, expires],
  );
  return { ok: true, name, token };
}

export function readToken(request) {
  const header = request.headers.get("authorization") || "";
  const match = header.match(/^Bearer\s+([a-f0-9]{64})$/i);
  return match ? match[1] : "";
}

export async function userFromRequest(request) {
  const token = readToken(request);
  if (!token) return null;
  const rows = await sql(
    `select users.id, users.username
     from sessions
     join users on users.id = sessions.user_id
     where sessions.token_hash = $1 and sessions.expires_at > now()`,
    [hashToken(token)],
  );
  return rows[0] || null;
}

export async function logoutRequest(request) {
  const token = readToken(request);
  if (!token) return;
  await sql("delete from sessions where token_hash = $1", [hashToken(token)]);
}
