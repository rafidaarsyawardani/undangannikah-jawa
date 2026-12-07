-- Jalankan di Supabase: SQL Editor -> New query -> Run
create table if not exists rsvps (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 2 and 60),
  status text not null check (status in ('hadir','tidak','ragu')),
  guests int not null default 1 check (guests between 1 and 10),
  message text check (char_length(message) <= 300),
  created_at timestamptz default now()
);
create table if not exists wishes (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 2 and 60),
  message text not null check (char_length(message) between 3 and 300),
  approved boolean not null default true,   -- ubah default ke false jika ingin moderasi manual
  created_at timestamptz default now()
);
alter table rsvps enable row level security;
alter table wishes enable row level security;
create policy "anon insert rsvps" on rsvps for insert to anon with check (true);
create policy "anon insert wishes" on wishes for insert to anon with check (true);
create policy "anon read approved wishes" on wishes for select to anon using (approved = true);
-- RSVP tidak bisa dibaca publik; lihat datanya lewat dashboard Supabase.
