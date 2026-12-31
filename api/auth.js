import { loginUser, logoutRequest, registerUser } from "../auth.mjs";

const headers = { "cache-control": "private, no-store", "content-type": "application/json; charset=utf-8" };

async function readBody(request) {
  return request.json().catch(() => null);
}

export async function POST(request) {
  const url = new URL(request.url);
  if (url.pathname === "/api/logout") {
    await logoutRequest(request);
    return Response.json({ ok: true }, { headers });
  }
  const body = await readBody(request);
  const username = body && typeof body.username === "string" ? body.username : "";
  const password = body && typeof body.password === "string" ? body.password : "";
  const result = url.pathname === "/api/register"
    ? await registerUser(username, password)
    : await loginUser(username, password);
  return Response.json(result, { status: result.ok ? 200 : 400, headers });
}
