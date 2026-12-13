create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create table public.students (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 150),
  email text not null unique,
  classroom_id uuid not null,
  registration text not null unique,
  status text not null check (status in ('active', 'inactive', 'transferred')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index students_classroom_id_idx on public.students (classroom_id);

alter table public.students disable row level security;
revoke all on table public.students from public, anon, authenticated;
grant select on table public.students to anon, authenticated;
