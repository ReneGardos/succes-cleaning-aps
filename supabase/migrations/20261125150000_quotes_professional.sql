-- Fields for professional quotes sent to customers.
create sequence if not exists public.quote_number_seq start 1001;
alter table public.quotes add column if not exists quote_number integer unique default nextval('public.quote_number_seq');
alter table public.quotes add column if not exists title text;
alter table public.quotes add column if not exists recipient_name text;
alter table public.quotes add column if not exists recipient_company text;
alter table public.quotes add column if not exists recipient_email text;
alter table public.quotes add column if not exists recipient_phone text;
alter table public.quotes add column if not exists recipient_address text;
alter table public.quotes add column if not exists recipient_cvr text;
alter table public.quotes add column if not exists intro text;
alter table public.quotes add column if not exists terms text;
alter table public.quotes add column if not exists billing text not null default 'monthly';
alter table public.quotes add column if not exists vat_rate numeric not null default 25;
alter table public.quotes add column if not exists public_token text unique default encode(gen_random_bytes(18), 'hex');
alter table public.quotes add column if not exists contact_request_id uuid;
alter table public.quotes add column if not exists sent_at timestamptz;
alter table public.quotes add column if not exists viewed_at timestamptz;
alter table public.quotes add column if not exists accepted_at timestamptz;
alter table public.quotes add column if not exists accepted_name text;
alter table public.quotes add column if not exists declined_at timestamptz;
alter table public.quote_line_items add column if not exists position integer not null default 0;
alter table public.quote_line_items add column if not exists unit text not null default 'stk';
alter table public.quote_line_items add column if not exists created_at timestamptz not null default now();

-- Email signature details per person.
alter table public.profiles add column if not exists job_title text;
