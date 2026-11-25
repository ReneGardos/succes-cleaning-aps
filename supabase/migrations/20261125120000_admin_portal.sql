-- Success Cleaning: admin mail, visitor statistics, jobs and employee assignments.
-- Safe to run more than once. All tables are accessed server-side with the service role,
-- so RLS is enabled without public policies (except employees reading their own jobs).

create extension if not exists pgcrypto;

-- Contact requests get a status so the inbox can be worked through.
alter table if exists public.contact_requests add column if not exists status text not null default 'new';

-- Mail thread: replies sent from admin and replies received from customers.
create table if not exists public.email_messages (
  id uuid primary key default gen_random_uuid(),
  contact_request_id text,
  direction text not null check (direction in ('inbound', 'outbound')),
  from_email text not null,
  to_email text not null,
  subject text,
  body_text text,
  body_html text,
  provider_id text unique,
  sent_by uuid,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists email_messages_request_idx on public.email_messages (contact_request_id, created_at);
create index if not exists email_messages_created_idx on public.email_messages (created_at desc);
alter table public.email_messages enable row level security;

-- Cookieless page views. visitor_hash rotates daily and cannot be traced back to a person.
create table if not exists public.page_views (
  id bigint generated always as identity primary key,
  path text not null,
  referrer_host text,
  utm_source text,
  device text,
  country text,
  city text,
  visitor_hash text,
  created_at timestamptz not null default now()
);
create index if not exists page_views_created_idx on public.page_views (created_at desc);
alter table public.page_views enable row level security;

-- Jobs (cleaning tasks) and which employees are assigned.
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now()
);
alter table public.jobs add column if not exists title text;
alter table public.jobs add column if not exists customer_name text;
alter table public.jobs add column if not exists address text;
alter table public.jobs add column if not exists scheduled_start timestamptz;
alter table public.jobs add column if not exists scheduled_end timestamptz;
alter table public.jobs add column if not exists notes text;
alter table public.jobs add column if not exists status text not null default 'scheduled';
alter table public.jobs add column if not exists employee_note text;
alter table public.jobs add column if not exists completed_at timestamptz;
alter table public.jobs add column if not exists updated_at timestamptz not null default now();
alter table public.jobs enable row level security;

create table if not exists public.job_assignments (
  job_id uuid not null references public.jobs (id) on delete cascade,
  employee_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (job_id, employee_id)
);
alter table public.job_assignments enable row level security;

-- Leads status columns used by the admin status dropdown.
alter table if exists public.leads add column if not exists status text not null default 'new';
alter table if exists public.leads add column if not exists updated_at timestamptz not null default now();

-- Employees may read their own assignments and the jobs they are assigned to.
do $$ begin
  if not exists (select 1 from pg_policies where tablename = 'job_assignments' and policyname = 'employees read own assignments') then
    create policy "employees read own assignments" on public.job_assignments for select to authenticated using (employee_id = auth.uid());
  end if;
  if not exists (select 1 from pg_policies where tablename = 'jobs' and policyname = 'employees read assigned jobs') then
    create policy "employees read assigned jobs" on public.jobs for select to authenticated
      using (exists (select 1 from public.job_assignments a where a.job_id = jobs.id and a.employee_id = auth.uid()));
  end if;
end $$;
