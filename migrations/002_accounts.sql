create table if not exists users (
  id text primary key,
  username text not null,
  username_key text not null unique,
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table if not exists sessions (
  token_hash text primary key,
  user_id text not null references users(id) on delete cascade,
  expires_at timestamptz not null
);

create index if not exists sessions_user_id on sessions (user_id);
create index if not exists sessions_expires_at on sessions (expires_at);
