-- Veloce accounts: tutors, their students, synced progress, homework and private tutor notes.
-- Run once in the Supabase SQL editor (safe to re-run).
--
-- Who can see what (enforced by row-level security):
--   * A tutor sees and edits only their own students.
--   * A student sees and edits only their own progress, and sees homework set for them.
--   * Tutor notes are visible to the tutor only, never to the student.

create extension if not exists pgcrypto with schema extensions;

-- ---------- profiles ----------
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  role         text not null default 'pending' check (role in ('tutor','student','pending')),
  display_name text not null default '',
  username     text unique,
  tutor_id     uuid references public.profiles(id) on delete cascade,
  created_at   timestamptz not null default now()
);
create index if not exists profiles_tutor_idx on public.profiles(tutor_id);

-- New sign-ups: tutors say so in their sign-up data; everyone else starts as 'pending'
-- until a tutor claims them (see claim_student). Nobody can make themselves a student of a tutor.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, role, display_name)
  values (new.id,
          case when new.raw_user_meta_data->>'role' = 'tutor' then 'tutor' else 'pending' end,
          left(coalesce(new.raw_user_meta_data->>'name', ''), 80));
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_tutor() returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'tutor');
$$;

create or replace function public.is_tutor_of(sid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.profiles where id = sid and tutor_id = auth.uid() and role = 'student');
$$;

alter table public.profiles enable row level security;
drop policy if exists "read own or my students" on public.profiles;
create policy "read own or my students" on public.profiles for select
  using (id = auth.uid() or tutor_id = auth.uid());
-- No direct insert/update/delete: changes go through the functions below.

-- A tutor claims a just-created login as their student.
create or replace function public.claim_student(sid uuid, sname text, uname text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_tutor() then raise exception 'Only tutors can add students'; end if;
  update public.profiles
     set role = 'student', tutor_id = auth.uid(), display_name = left(sname, 80), username = lower(uname)
   where id = sid and role = 'pending' and created_at > now() - interval '15 minutes';
  if not found then raise exception 'That login could not be claimed'; end if;
end $$;

create or replace function public.rename_student(sid uuid, sname text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_tutor_of(sid) then raise exception 'Not your student'; end if;
  update public.profiles set display_name = left(sname, 80) where id = sid;
end $$;

-- Tutor sets a new password for their own student (students have no email to reset with).
create or replace function public.set_student_password(sid uuid, pw text) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public.is_tutor_of(sid) then raise exception 'Not your student'; end if;
  if length(pw) < 6 then raise exception 'Password must be at least 6 characters'; end if;
  update auth.users set encrypted_password = extensions.crypt(pw, extensions.gen_salt('bf')), updated_at = now()
   where id = sid;
end $$;

-- Tutor removes a student: deletes the login and everything stored for them.
create or replace function public.delete_student(sid uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_tutor_of(sid) then raise exception 'Not your student'; end if;
  delete from auth.users where id = sid;
end $$;

-- Is a username free? (Usernames are shared across all tutors.)
create or replace function public.username_free(uname text) returns boolean
language sql stable security definer set search_path = public as $$
  select not exists(select 1 from public.profiles where username = lower(uname));
$$;

-- Student's view of their tutor's name.
create or replace function public.my_tutor_name() returns text
language sql stable security definer set search_path = public as $$
  select t.display_name from public.profiles s join public.profiles t on t.id = s.tutor_id where s.id = auth.uid();
$$;

-- ---------- progress (the site's per-student store, one row per key) ----------
create table if not exists public.kv (
  student_id uuid not null references public.profiles(id) on delete cascade,
  k          text not null,
  v          jsonb,
  updated_at timestamptz not null default now(),
  primary key (student_id, k)
);
alter table public.kv enable row level security;
drop policy if exists "own or my students" on public.kv;
create policy "own or my students" on public.kv for all
  using (student_id = auth.uid() or public.is_tutor_of(student_id))
  with check (student_id = auth.uid() or public.is_tutor_of(student_id));

-- ---------- homework ----------
create table if not exists public.homework (
  id         uuid primary key default gen_random_uuid(),
  tutor_id   uuid not null references public.profiles(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  title      text not null default '',
  note       text not null default '',
  items      jsonb not null default '[]',
  due        date,
  status     text not null default 'set' check (status in ('set','done')),
  done_at    timestamptz,
  result     jsonb,
  created_at timestamptz not null default now()
);
create index if not exists homework_student_idx on public.homework(student_id, created_at desc);
alter table public.homework enable row level security;
drop policy if exists "student reads own" on public.homework;
create policy "student reads own" on public.homework for select using (student_id = auth.uid() or tutor_id = auth.uid());
drop policy if exists "tutor inserts" on public.homework;
create policy "tutor inserts" on public.homework for insert with check (tutor_id = auth.uid() and public.is_tutor_of(student_id));
drop policy if exists "tutor updates" on public.homework;
create policy "tutor updates" on public.homework for update using (tutor_id = auth.uid()) with check (tutor_id = auth.uid() and public.is_tutor_of(student_id));
drop policy if exists "tutor deletes" on public.homework;
create policy "tutor deletes" on public.homework for delete using (tutor_id = auth.uid());

-- Student hands homework in (they can't edit anything else on it).
create or replace function public.hand_in(hid uuid, res jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  update public.homework set status = 'done', done_at = now(), result = res
   where id = hid and student_id = auth.uid();
  if not found then raise exception 'Homework not found'; end if;
end $$;

-- ---------- private tutor notes (one running note per student) ----------
create table if not exists public.tutor_notes (
  tutor_id   uuid not null references public.profiles(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  body       text not null default '',
  answers    jsonb not null default '{}',   -- private answers to the "About this student" questions
  updated_at timestamptz not null default now(),
  primary key (tutor_id, student_id)
);
alter table public.tutor_notes add column if not exists answers jsonb not null default '{}';
alter table public.tutor_notes enable row level security;
drop policy if exists "tutor only" on public.tutor_notes;
create policy "tutor only" on public.tutor_notes for all
  using (tutor_id = auth.uid())
  with check (tutor_id = auth.uid() and public.is_tutor_of(student_id));

-- ---------- permissions ----------
revoke all on function public.claim_student(uuid,text,text), public.rename_student(uuid,text),
  public.set_student_password(uuid,text), public.delete_student(uuid), public.hand_in(uuid,jsonb),
  public.my_tutor_name(), public.username_free(text), public.is_tutor(), public.is_tutor_of(uuid) from public, anon;
grant execute on function public.claim_student(uuid,text,text), public.rename_student(uuid,text),
  public.set_student_password(uuid,text), public.delete_student(uuid), public.hand_in(uuid,jsonb),
  public.my_tutor_name(), public.username_free(text), public.is_tutor(), public.is_tutor_of(uuid) to authenticated;
grant select on public.profiles to authenticated;
grant select, insert, update, delete on public.kv, public.homework, public.tutor_notes to authenticated;
revoke all on public.profiles, public.kv, public.homework, public.tutor_notes from anon;
