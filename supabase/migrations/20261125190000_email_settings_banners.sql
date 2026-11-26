-- Company-wide email signature settings (single row) and a banner library.
create table if not exists public.email_settings (
  id integer primary key default 1 check (id = 1),
  show_logo boolean not null default true,
  tagline text default 'Professionel erhvervsrengøring i hele Midtjylland',
  company_phone text default '+45 50 90 79 07',
  company_email text default 'info@successcleaningaps.dk',
  website text default 'successcleaningaps.dk',
  address text default 'Tingvejen 14N, 8600 Silkeborg',
  cvr text,
  facebook_url text,
  instagram_url text,
  linkedin_url text,
  closing text default 'Med venlig hilsen',
  disclaimer text,
  default_banner_id text default 'standard',
  banner_position text not null default 'bottom' check (banner_position in ('top', 'bottom')),
  updated_at timestamptz not null default now()
);
insert into public.email_settings (id) values (1) on conflict (id) do nothing;
alter table public.email_settings enable row level security;

create table if not exists public.email_banners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  image_url text not null,
  link_url text,
  alt_text text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.email_banners enable row level security;

drop policy if exists admin_all_email_settings on public.email_settings;
create policy admin_all_email_settings on public.email_settings for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
drop policy if exists admin_all_email_banners on public.email_banners;
create policy admin_all_email_banners on public.email_banners for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- Public bucket for banner images used in emails.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('email-assets', 'email-assets', true, 2097152, array['image/png', 'image/jpeg', 'image/gif', 'image/webp'])
on conflict (id) do nothing;
