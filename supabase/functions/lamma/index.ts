import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type, apikey",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "cache-control": "private, no-store",
};

const supabase = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? Deno.env.get("SUPABASE_SECRET_KEY") ?? "",
);

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "content-type": "application/json; charset=utf-8" },
  });
}

function cleanUsername(value: string) {
  return String(value || "").trim().replace(/\s+/g, " ");
}

function usernameKey(value: string) {
  return cleanUsername(value).toLocaleLowerCase("en");
}

function validUsername(value: string) {
  return /^[\p{L}\p{M}\p{N}_ ]{2,24}$/u.test(cleanUsername(value));
}

function validPassword(value: string) {
  return typeof value === "string" && value.length >= 4 && value.length <= 72;
}

function b64(bytes: ArrayBuffer | Uint8Array) {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let text = "";
  for (const byte of view) text += String.fromCharCode(byte);
  return btoa(text);
}

function fromB64(value: string) {
  const text = atob(value);
  const out = new Uint8Array(text.length);
  for (let i = 0; i < text.length; i++) out[i] = text.charCodeAt(i);
  return out;
}

async function hashPassword(password: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" }, key, 256);
  return `pbkdf2$${b64(salt)}$${b64(bits)}`;
}

async function passwordMatches(password: string, stored: string) {
  const [kind, saltText, hashText] = String(stored || "").split("$");
  if (kind !== "pbkdf2" || !saltText || !hashText) return false;
  const salt = fromB64(saltText);
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" }, key, 256));
  const expected = fromB64(hashText);
  if (bits.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < bits.length; i++) diff |= bits[i] ^ expected[i];
  return diff === 0;
}

async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function newId() {
  return [...crypto.getRandomValues(new Uint8Array(12))].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function newToken() {
  return [...crypto.getRandomValues(new Uint8Array(32))].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function issueSession(userId: string, name: string) {
  const token = newToken();
  const expires = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString();
  await supabase.from("sessions").delete().lt("expires_at", new Date().toISOString());
  const { error } = await supabase.from("sessions").insert({ token_hash: await sha256(token), user_id: userId, expires_at: expires });
  if (error) return { ok: false, error: "ما قدرنا نفتح الحساب." };
  return { ok: true, name, token };
}

async function userFromRequest(req: Request) {
  const header = req.headers.get("authorization") || "";
  const match = header.match(/^Bearer\s+([a-f0-9]{64})$/i);
  if (!match) return null;
  const { data } = await supabase
    .from("sessions")
    .select("user_id, expires_at, users(id, username)")
    .eq("token_hash", await sha256(match[1]))
    .gt("expires_at", new Date().toISOString())
    .maybeSingle();
  const user = data?.users as { id: string; username: string } | { id: string; username: string }[] | null;
  if (!user) return null;
  return Array.isArray(user) ? user[0] ?? null : user;
}

function routeOf(req: Request) {
  const path = new URL(req.url).pathname.replace(/\/+$/, "");
  const parts = path.split("/").filter(Boolean);
  return parts[parts.length - 1] || "";
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const route = routeOf(req);

  if (req.method === "POST" && (route === "register" || route === "login")) {
    const body = await req.json().catch(() => null);
    const username = body && typeof body.username === "string" ? body.username : "";
    const password = body && typeof body.password === "string" ? body.password : "";
    if (route === "register") {
      const name = cleanUsername(username);
      if (!validUsername(name) || !validPassword(password)) {
        return json({ ok: false, error: "الاسم من حرفين إلى 24، وكلمة المرور من 4 حروف وفوق." }, 400);
      }
      const key = usernameKey(name);
      const existing = await supabase.from("users").select("id").eq("username_key", key).maybeSingle();
      if (existing.data) return json({ ok: false, error: "هذا الاسم مستخدم. اختاروا اسم ثاني." }, 400);
      const id = newId();
      const inserted = await supabase.from("users").insert({
        id,
        username: name,
        username_key: key,
        password_hash: await hashPassword(password),
      });
      if (inserted.error) return json({ ok: false, error: "ما قدرنا نسوي الحساب." }, 400);
      return json(await issueSession(id, name));
    }
    const key = usernameKey(username);
    if (!key || !validPassword(password)) return json({ ok: false, error: "الاسم أو كلمة المرور غلط." }, 400);
    const found = await supabase.from("users").select("id, username, password_hash").eq("username_key", key).maybeSingle();
    if (!found.data || !(await passwordMatches(password, found.data.password_hash))) {
      return json({ ok: false, error: "الاسم أو كلمة المرور غلط." }, 400);
    }
    return json(await issueSession(found.data.id, found.data.username));
  }

  if (req.method === "POST" && route === "logout") {
    const header = req.headers.get("authorization") || "";
    const match = header.match(/^Bearer\s+([a-f0-9]{64})$/i);
    if (match) await supabase.from("sessions").delete().eq("token_hash", await sha256(match[1]));
    return json({ ok: true });
  }

  const user = await userFromRequest(req);
  if (!user) return json({ ok: false }, 401);

  if (req.method === "GET" && route === "me") return json({ ok: true, name: user.username });

  if (route === "games" && req.method === "GET") {
    const id = new URL(req.url).searchParams.get("id");
    if (id) {
      const { data } = await supabase.from("games").select("id, title, state, updated_at").eq("id", id).eq("owner", user.id).maybeSingle();
      if (!data) return json({ ok: false }, 404);
      return json({ ok: true, game: data });
    }
    const { data } = await supabase.from("games").select("id, title, state, updated_at").eq("owner", user.id).order("updated_at", { ascending: false }).limit(30);
    return json({ ok: true, games: data ?? [] });
  }

  if (route === "games" && req.method === "POST") {
    const body = await req.json().catch(() => null);
    if (!body || typeof body.id !== "string" || body.id.length > 80 || typeof body.title !== "string" || !body.state) {
      return json({ ok: false }, 400);
    }
    const state = JSON.stringify(body.state);
    if (state.length > 100000) return json({ ok: false }, 413);
    const existing = await supabase.from("games").select("owner").eq("id", body.id).maybeSingle();
    if (existing.data && existing.data.owner !== user.id) return json({ ok: false }, 403);
    const saved = await supabase.from("games").upsert({
      id: body.id,
      owner: user.id,
      title: body.title.slice(0, 80),
      state: body.state,
      updated_at: new Date().toISOString(),
    });
    if (saved.error) return json({ ok: false }, 400);
    return json({ ok: true });
  }

  return json({ ok: false }, 404);
});
