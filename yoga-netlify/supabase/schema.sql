create table if not exists registrations (
  id bigint generated always as identity primary key,
  reg_id text unique not null,
  order_id text unique not null,
  payment_id text,
  status text not null default 'PENDING',
  course_id text, course_name text, amount integer,
  full_name text, dob text, gender text, mobile text, whatsapp text, email text,
  address text, city text, state text, country text, batch text, mode_pref text, language text, experience text, emergency text,
  created_at timestamptz default now(),
  paid_at timestamptz
);
-- Already created the table earlier? Run these two lines instead of re-creating it:
alter table registrations add column if not exists mode_pref text;
alter table registrations add column if not exists language text;
-- RLS on with no policies: the public (anon) key cannot read or write anything.
-- Only the server-side service role key (used by the Netlify functions) can.
alter table registrations enable row level security;
