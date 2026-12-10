-- Cavity Avengers Dental Clinic: appointment enquiries
-- Run in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- Safe to re-run.

create extension if not exists "pgcrypto";

create table if not exists public.appointments (
  id              uuid primary key default gen_random_uuid(),
  patient_name    text        not null check (char_length(patient_name) between 2 and 80),
  phone           text        not null check (phone ~ '^\+91[6-9][0-9]{9}$'),
  email           text        check (email is null or char_length(email) <= 120),
  treatment       text        not null check (char_length(treatment) <= 60),
  preferred_date  date        not null,
  preferred_time  text        not null check (preferred_time in ('morning', 'afternoon', 'evening')),
  message         text        check (message is null or char_length(message) <= 500),
  consent         boolean     not null check (consent = true),
  status          text        not null default 'new'
                              check (status in ('new', 'contacted', 'confirmed', 'cancelled', 'spam')),
  created_at      timestamptz not null default now()
);

create index if not exists appointments_created_at_idx on public.appointments (created_at desc);
create index if not exists appointments_status_idx on public.appointments (status);

-- Row Level Security: ON, with NO policies for anon/authenticated.
-- Result: the public API keys can neither read nor write this table.
-- Only the server (service-role key, which bypasses RLS) inserts rows,
-- and only clinic staff in the Supabase dashboard can view them.
alter table public.appointments enable row level security;
alter table public.appointments force row level security;

revoke all on table public.appointments from anon, authenticated;
grant all on table public.appointments to service_role;

comment on table public.appointments is
  'Website appointment ENQUIRIES. Not confirmed bookings: the clinic confirms each by phone.';
