import { userFromRequest } from "../auth.mjs";
import { sql } from "../db.mjs";

const headers = { "cache-control": "private, no-store" };

export async function GET(request) {
  const user = await userFromRequest(request);
  if (!user) return Response.json({ ok: false }, { status: 401, headers });
  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  if (id) {
    const rows = await sql(
      "select id, title, state, updated_at from games where id = $1 and owner = $2",
      [id, user.id],
    );
    if (!rows[0]) return Response.json({ ok: false }, { status: 404, headers });
    return Response.json({ ok: true, game: rows[0] }, { headers });
  }
  const rows = await sql(
    "select id, title, state, updated_at from games where owner = $1 order by updated_at desc limit 30",
    [user.id],
  );
  return Response.json({ ok: true, games: rows }, { headers });
}

export async function POST(request) {
  const user = await userFromRequest(request);
  if (!user) return Response.json({ ok: false }, { status: 401, headers });
  const body = await request.json().catch(() => null);
  if (!body || typeof body.id !== "string" || body.id.length > 80 || typeof body.title !== "string" || !body.state) {
    return Response.json({ ok: false }, { status: 400, headers });
  }
  const title = body.title.slice(0, 80);
  const state = JSON.stringify(body.state);
  if (state.length > 100000) {
    return Response.json({ ok: false }, { status: 413, headers });
  }
  await sql(
    `insert into games (id, owner, stage, title, state, updated_at)
     values ($1, $2, 'production', $3, $4::jsonb, now())
     on conflict (id) do update set title = excluded.title, state = excluded.state, updated_at = now()
     where games.owner = excluded.owner`,
    [body.id, user.id, title, state],
  );
  return Response.json({ ok: true }, { headers });
}
