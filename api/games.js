import { requireIdentity } from "../cursor/identity.js";
import { sql } from "../db.mjs";

function stageOf(identity) {
  return identity.stage === "preview" ? "preview" : "production";
}

export async function GET(request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  const stage = stageOf(identity);
  if (id) {
    const rows = await sql(
      "select id, title, state, updated_at from games where id = $1 and owner = $2 and stage = $3",
      [id, identity.sub, stage],
    );
    if (!rows[0]) return Response.json({ ok: false }, { status: 404, headers: { "cache-control": "private, no-store" } });
    return Response.json({ ok: true, game: rows[0] }, { headers: { "cache-control": "private, no-store" } });
  }
  const rows = await sql(
    "select id, title, state, updated_at from games where owner = $1 and stage = $2 order by updated_at desc limit 30",
    [identity.sub, stage],
  );
  return Response.json({ ok: true, games: rows }, { headers: { "cache-control": "private, no-store" } });
}

export async function POST(request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  const body = await request.json().catch(() => null);
  if (!body || typeof body.id !== "string" || body.id.length > 80 || typeof body.title !== "string" || !body.state) {
    return Response.json({ ok: false }, { status: 400, headers: { "cache-control": "private, no-store" } });
  }
  const title = body.title.slice(0, 80);
  const state = JSON.stringify(body.state);
  if (state.length > 100000) {
    return Response.json({ ok: false }, { status: 413, headers: { "cache-control": "private, no-store" } });
  }
  await sql(
    `insert into games (id, owner, stage, title, state, updated_at)
     values ($1, $2, $3, $4, $5::jsonb, now())
     on conflict (id) do update set title = excluded.title, state = excluded.state, updated_at = now()
     where games.owner = excluded.owner and games.stage = excluded.stage`,
    [body.id, identity.sub, stageOf(identity), title, state],
  );
  return Response.json({ ok: true }, { headers: { "cache-control": "private, no-store" } });
}
