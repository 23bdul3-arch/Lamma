import { userFromRequest } from "../auth.mjs";

export async function GET(request) {
  const user = await userFromRequest(request);
  if (!user) {
    return Response.json({ ok: false }, { status: 401, headers: { "cache-control": "private, no-store" } });
  }
  return Response.json(
    { ok: true, name: user.username },
    { headers: { "cache-control": "private, no-store" } },
  );
}
