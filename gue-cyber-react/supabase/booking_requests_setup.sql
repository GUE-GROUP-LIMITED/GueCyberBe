create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  company text,
  service text not null,
  message text,
  preferred_datetime_local text not null,
  timezone text not null default 'Europe/Brussels',
  calendar_event_id text,
  calendar_event_link text,
  created_at timestamptz not null default now()
);

alter table public.booking_requests enable row level security;

revoke all on public.booking_requests from public, anon, authenticated;
grant insert on public.booking_requests to service_role;

create index if not exists booking_requests_created_at_idx on public.booking_requests(created_at desc);
