-- Places we clean (customer sites), with coordinates for check-in.
create table if not exists public.locations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text not null,
  lat double precision,
  lng double precision,
  radius_m integer not null default 200,
  contact_name text,
  contact_phone text,
  access_notes text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.locations enable row level security;

-- Shifts are jobs: link to a location, can be open for employees to take.
alter table public.jobs add column if not exists location_id uuid references public.locations (id) on delete set null;
alter table public.jobs add column if not exists is_open boolean not null default false;
alter table public.jobs add column if not exists max_staff integer not null default 1;
alter table public.jobs add column if not exists series_id uuid;
create index if not exists jobs_start_idx on public.jobs (scheduled_start);
create index if not exists jobs_open_idx on public.jobs (is_open) where is_open;

-- Check-in / check-out on site.
create table if not exists public.time_entries (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.jobs (id) on delete set null,
  employee_id uuid not null references public.profiles (id) on delete cascade,
  check_in_at timestamptz not null default now(),
  check_in_lat double precision,
  check_in_lng double precision,
  check_in_accuracy_m double precision,
  check_in_distance_m double precision,
  check_out_at timestamptz,
  check_out_lat double precision,
  check_out_lng double precision,
  check_out_distance_m double precision,
  note text,
  created_at timestamptz not null default now()
);
create index if not exists time_entries_employee_idx on public.time_entries (employee_id, check_in_at desc);
create index if not exists time_entries_job_idx on public.time_entries (job_id);
create unique index if not exists time_entries_one_open_per_employee on public.time_entries (employee_id) where check_out_at is null;
alter table public.time_entries enable row level security;

drop policy if exists employee_time_entries on public.time_entries;
create policy employee_time_entries on public.time_entries for select to authenticated using (employee_id = (select auth.uid()));
drop policy if exists admin_all_time_entries on public.time_entries;
create policy admin_all_time_entries on public.time_entries for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
drop policy if exists admin_all_locations on public.locations;
create policy admin_all_locations on public.locations for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
