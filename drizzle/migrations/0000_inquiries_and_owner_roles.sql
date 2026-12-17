create type public.app_role as enum ('admin', 'moderator', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users can read their own roles" on public.user_roles
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create table public.owner_emails (
  email text primary key,
  created_at timestamptz not null default now()
);
grant all on public.owner_emails to service_role;
alter table public.owner_emails enable row level security;

create or replace function public.grant_owner_role()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  begin
    if exists (select 1 from public.owner_emails where lower(email) = lower(new.email)) then
      insert into public.user_roles (user_id, role) values (new.id, 'admin')
      on conflict (user_id, role) do nothing;
    end if;
  exception when others then
    null;
  end;
  return new;
end;
$$;
revoke execute on function public.grant_owner_role() from public, anon, authenticated;
create trigger on_auth_user_created_grant_owner
  after insert on auth.users
  for each row execute function public.grant_owner_role();

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  type text not null,
  name text not null,
  email text not null,
  consent boolean not null default false,
  fields jsonb not null default '{}'::jsonb,
  files text[] not null default '{}',
  status text not null default 'New',
  created_at timestamptz not null default now()
);
create index inquiries_created_at_idx on public.inquiries (created_at desc);
grant select, update, delete on public.inquiries to authenticated;
grant all on public.inquiries to service_role;
alter table public.inquiries enable row level security;
create policy "Owner can read inquiries" on public.inquiries
  for select to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Owner can update inquiries" on public.inquiries
  for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Owner can delete inquiries" on public.inquiries
  for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));