-- Run once in Supabase > SQL Editor
create table public.partnership_enquiries (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  organization text not null check (char_length(organization) <= 150),
  contact_person text not null check (char_length(contact_person) <= 100),
  email text not null check (char_length(email) <= 200),
  partnership_type text not null check (partnership_type in ('Sponsor', 'Community Partner')),
  message text check (char_length(message) <= 2000)
);
alter table public.partnership_enquiries enable row level security;
-- Visitors can only add rows. They cannot read, edit or delete them.
create policy "anyone can enquire" on public.partnership_enquiries for insert to anon with check (true);
grant insert on public.partnership_enquiries to anon;
