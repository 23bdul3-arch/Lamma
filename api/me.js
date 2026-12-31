import { getIdentity } from "../cursor/identity.js";

export async function GET(request) {
  const identity = await getIdentity(request);
  if (!identity.verified) {
    return Response.json({ ok: false }, { status: 401, headers: { "cache-control": "private, no-store" } });
  }
  return Response.json(
    { ok: true, name: identity.name || "لاعب" },
    { headers: { "cache-control": "private, no-store" } },
  );
}
