-- OPTIONAL cloud schema. The app in this ZIP stores content in the browser; see README "Cloud persistence".
create table public.admins (user_id uuid primary key references auth.users on delete cascade);
create table public.settings (id int primary key default 1 check (id = 1), data jsonb not null default '{}');
create table public.projects (id text primary key, position int not null default 0, data jsonb not null);
create table public.services (id text primary key, position int not null default 0, data jsonb not null);
create or replace function public.is_admin() returns boolean language sql security definer stable as
$$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;
alter table public.admins enable row level security;
alter table public.settings enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
create policy "admin reads self" on public.admins for select using (user_id = auth.uid());
create policy "public read" on public.settings for select using (true);
create policy "public read" on public.projects for select using (true);
create policy "public read" on public.services for select using (true);
create policy "admin write" on public.settings for all using (public.is_admin()) with check (public.is_admin());
create policy "admin write" on public.projects for all using (public.is_admin()) with check (public.is_admin());
create policy "admin write" on public.services for all using (public.is_admin()) with check (public.is_admin());
-- Storage: Dashboard > Storage > New bucket "media" (public). Then:
create policy "media public read" on storage.objects for select using (bucket_id = 'media');
create policy "media admin write" on storage.objects for all using (bucket_id = 'media' and public.is_admin()) with check (bucket_id = 'media' and public.is_admin());
-- Make yourself owner AFTER creating your user in Authentication > Users (run in the SQL editor, never from the frontend):
-- insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
