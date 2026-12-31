create table if not exists games (
  id text primary key,
  owner text not null,
  stage text not null default 'production',
  title text not null,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

create index if not exists games_owner_stage_updated
  on games (owner, stage, updated_at desc);
