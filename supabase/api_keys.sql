create extension if not exists "pgcrypto";

create table if not exists public.api_keys (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  key text not null unique,
  created_at timestamptz not null default now(),
  last_used_at timestamptz,
  status text not null default 'active' check (status in ('active', 'revoked'))
);

create index if not exists api_keys_created_at_idx
  on public.api_keys (created_at desc);
