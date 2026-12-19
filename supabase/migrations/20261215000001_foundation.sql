-- =====================================================================
-- InteractUp · Phase 1 · Database foundation
--
-- Run this ONCE in Supabase → SQL Editor (see SETUP.md, step 4).
-- Creates: profiles, user_roles, programs, applications,
--          application_status_history, plus Row Level Security (RLS).
--
-- Security model in one paragraph:
--   * A student can read/edit only their own profile and read only their
--     own applications. They can create an application for themselves, but
--     can never change its status.
--   * An admin is someone listed in public.user_roles with role 'admin'.
--     That table can only be changed from the Supabase dashboard (SQL
--     Editor), never from the website, so nobody can make themselves admin.
--   * Every rule is enforced by Postgres itself, so editing the URL or the
--     browser's state cannot get around it.
-- =====================================================================

-- ---------- Types ----------------------------------------------------
create type public.program_kind as enum ('program', 'event');
create type public.program_availability as enum ('open', 'invite_only', 'closed');
create type public.application_status as enum ('submitted', 'under_review', 'shortlisted', 'accepted', 'rejected');
create type public.app_role as enum ('admin');

-- ---------- Shared helpers -------------------------------------------
create function public.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- ---------- Student profiles -----------------------------------------
-- One row per registered student, keyed by their Supabase Auth user id.
create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text not null
              check (full_name = btrim(full_name)
                     and char_length(full_name) between 2 and 100
                     and full_name !~ '[!-@[-`{-~]'   -- no digits or symbols (letters in any script are fine)
                     and full_name !~ '\s\s'),
  -- Always copied from the verified login email by a trigger (cannot be spoofed).
  email       text not null,
  -- 10-digit Indian mobile, no +91 (the site adds it for display / WhatsApp).
  whatsapp    text not null unique check (whatsapp ~ '^[6-9][0-9]{9}$'),
  college     text not null check (college = btrim(college) and char_length(college) between 2 and 150),
  city        text not null check (city = btrim(city) and char_length(city) between 2 and 80),
  -- "I'm a…" on the Join page (optional there).
  persona     text check (persona in ('Student', 'Postgrad / MBA', 'Professional', 'Founder', 'Creative')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create unique index profiles_email_key on public.profiles (lower(email));
comment on table public.profiles is 'Registered students. Email mirrors the verified auth email.';

create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

-- Copy the verified email from auth.users so a student can't register under someone else's address.
create function public.profiles_sync_email() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  select u.email into new.email from auth.users u where u.id = new.id;
  if new.email is null then
    raise exception 'No login found for this profile' using errcode = '23503';
  end if;
  return new;
end $$;

create trigger profiles_sync_email before insert or update on public.profiles
  for each row execute function public.profiles_sync_email();

-- ---------- Roles ----------------------------------------------------
-- Admins are added by hand in the SQL Editor (see SETUP.md, step 8).
create table public.user_roles (
  user_id    uuid not null references auth.users (id) on delete cascade,
  role       public.app_role not null,
  granted_at timestamptz not null default now(),
  primary key (user_id, role)
);

-- True when the person making the request is an admin.
-- SECURITY DEFINER so it can read user_roles regardless of RLS.
create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.user_roles
    where user_id = (select auth.uid()) and role = 'admin'
  );
$$;

-- ---------- Programs and events --------------------------------------
-- Both the 13 programs and the open events live here; `kind` tells them apart.
create table public.programs (
  id             text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  kind           public.program_kind not null,
  name           text not null,
  category       text,                      -- e.g. 'speaking' or 'HACKATHON', as shown on the site
  availability   public.program_availability not null default 'open',
  deadline_label text,                      -- exactly as written on the site, e.g. 'Till 30 Jan'
  -- Program-specific application questions. Empty until confirmed (Phase 2).
  form_fields    jsonb not null default '[]'::jsonb check (jsonb_typeof(form_fields) = 'array'),
  sort_order     integer not null default 0,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index programs_kind_idx on public.programs (kind, sort_order);

create trigger programs_updated_at before update on public.programs
  for each row execute function public.set_updated_at();

-- ---------- Applications ---------------------------------------------
create table public.applications (
  id           uuid primary key default gen_random_uuid(),
  student_id   uuid not null references public.profiles (id) on delete cascade,
  program_id   text not null references public.programs (id) on delete restrict,
  status       public.application_status not null default 'submitted',
  -- Answers to that program's own questions: { "<field id>": <answer>, … }
  answers      jsonb not null default '{}'::jsonb check (jsonb_typeof(answers) = 'object'),
  submitted_at timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  -- One application per student per program.
  unique (student_id, program_id)
);
create index applications_program_status_idx on public.applications (program_id, status);
create index applications_status_idx on public.applications (status, submitted_at desc);
create index applications_submitted_idx on public.applications (submitted_at desc);

create trigger applications_updated_at before update on public.applications
  for each row execute function public.set_updated_at();

-- New applications always start as 'submitted' with the server's clock,
-- whatever the browser sends.
create function public.applications_before_insert() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.status := 'submitted';
  new.submitted_at := now();
  new.updated_at := now();
  return new;
end $$;

create trigger applications_before_insert before insert on public.applications
  for each row execute function public.applications_before_insert();

-- ---------- Status history -------------------------------------------
-- Every status change (and the first submission) is recorded here.
-- Phase 5 uses it to send status-update emails.
create table public.application_status_history (
  id             bigint generated always as identity primary key,
  application_id uuid not null references public.applications (id) on delete cascade,
  from_status    public.application_status,
  to_status      public.application_status not null,
  changed_by     uuid references auth.users (id) on delete set null,
  changed_at     timestamptz not null default now()
);
create index status_history_app_idx on public.application_status_history (application_id, changed_at);

create function public.log_application_status() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    insert into public.application_status_history (application_id, from_status, to_status, changed_by)
    values (new.id, null, new.status, (select auth.uid()));
  elsif new.status is distinct from old.status then
    insert into public.application_status_history (application_id, from_status, to_status, changed_by)
    values (new.id, old.status, new.status, (select auth.uid()));
  end if;
  return new;
end $$;

create trigger applications_log_status after insert or update of status on public.applications
  for each row execute function public.log_application_status();

-- ---------- Registration helper --------------------------------------
-- Lets the Join page say "you already have an account" before sending a code.
-- Returns only yes/no flags, never anyone's details.
create function public.check_registration(p_email text, p_whatsapp text)
returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'email_taken',    exists (select 1 from public.profiles where lower(email) = lower(btrim(coalesce(p_email, '')))),
    'whatsapp_taken', exists (select 1 from public.profiles where whatsapp = coalesce(p_whatsapp, ''))
  );
$$;

-- =====================================================================
-- Privileges (what each kind of visitor may even attempt)
--   anon          = not logged in
--   authenticated = logged in (student or admin)
-- RLS below then narrows this down row by row.
-- =====================================================================
revoke all on public.profiles, public.user_roles, public.applications, public.application_status_history from anon;
revoke all on public.profiles, public.user_roles, public.applications, public.application_status_history, public.programs from authenticated;
revoke all on public.programs from anon;

grant select on public.programs to anon, authenticated;
grant insert, update, delete on public.programs to authenticated;          -- admins only, via RLS

grant select on public.profiles to authenticated;
grant insert (id, full_name, whatsapp, college, city, persona) on public.profiles to authenticated;
grant update (full_name, whatsapp, college, city, persona) on public.profiles to authenticated;

grant select on public.user_roles to authenticated;                        -- read-only from the website

grant select on public.applications to authenticated;
grant insert (student_id, program_id, answers) on public.applications to authenticated;
grant update (status) on public.applications to authenticated;             -- admins only, via RLS

grant select on public.application_status_history to authenticated;

revoke execute on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;
revoke execute on function public.check_registration(text, text) from public;
grant execute on function public.check_registration(text, text) to anon, authenticated;
revoke execute on function public.profiles_sync_email(), public.log_application_status() from public, anon, authenticated;

-- =====================================================================
-- Row Level Security
-- =====================================================================
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.programs enable row level security;
alter table public.applications enable row level security;
alter table public.application_status_history enable row level security;

-- Profiles: your own, or any if admin.
create policy "profiles: read own or admin" on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));
create policy "profiles: create own" on public.profiles
  for insert to authenticated
  with check (id = (select auth.uid()));
create policy "profiles: edit own" on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- Roles: you can see your own role (so the site knows to show admin links).
create policy "roles: read own or admin" on public.user_roles
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));

-- Programs: everyone can read; only admins can change.
create policy "programs: anyone can read" on public.programs
  for select to anon, authenticated using (true);
create policy "programs: admins insert" on public.programs
  for insert to authenticated with check ((select public.is_admin()));
create policy "programs: admins update" on public.programs
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "programs: admins delete" on public.programs
  for delete to authenticated using ((select public.is_admin()));

-- Applications: students see and create their own; admins see all and change status.
create policy "applications: read own or admin" on public.applications
  for select to authenticated
  using (student_id = (select auth.uid()) or (select public.is_admin()));
create policy "applications: create own for an open program" on public.applications
  for insert to authenticated
  with check (
    student_id = (select auth.uid())
    and exists (select 1 from public.programs p where p.id = program_id and p.availability <> 'closed')
  );
create policy "applications: admins update" on public.applications
  for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));
-- (No delete policy: nobody can delete applications from the website.)

-- Status history: follows the application it belongs to.
create policy "history: read own or admin" on public.application_status_history
  for select to authenticated
  using (
    (select public.is_admin())
    or exists (select 1 from public.applications a
               where a.id = application_id and a.student_id = (select auth.uid()))
  );
