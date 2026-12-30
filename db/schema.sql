-- GhostWire Terminal v2 - Database Schema (Neon Serverless PostgreSQL)
-- Auth & otorisasi ditangani oleh backend Express (JWT + bcrypt).

-- 1) players: operator profiles + auth credentials
create table if not exists players (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  email text not null unique,
  password_hash text not null,
  is_online boolean not null default false,
  last_active timestamptz not null default now()
);

-- 2) sessions: saved game state per player (server-side persistence)
create table if not exists sessions (
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null unique references players(id) on delete cascade,
  username text not null,
  last_state jsonb not null default '{}'::jsonb,
  last_active timestamptz not null default now()
);

-- Indexes
create index if not exists idx_players_is_online on players(is_online) where is_online = true;
create index if not exists idx_sessions_player_id on sessions(player_id);