create extension if not exists pgcrypto;
create table if not exists public.portfolio_items (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 type text not null check (type in ('profile','service','project','skill','process','certificate','experience','education','resume')),
 title text not null,
 data jsonb not null default '{}'::jsonb,
 published boolean not null default false,
 sort_order integer not null default 0,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists portfolio_items_public_idx on public.portfolio_items(type, published, sort_order);
alter table public.portfolio_items enable row level security;
create policy "Public can read published portfolio items" on public.portfolio_items for select using (published = true);
create policy "Owners can read their portfolio items" on public.portfolio_items for select to authenticated using (owner_id = auth.uid());
create policy "Owners can insert portfolio items" on public.portfolio_items for insert to authenticated with check (owner_id = auth.uid());
create policy "Owners can update portfolio items" on public.portfolio_items for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "Owners can delete portfolio items" on public.portfolio_items for delete to authenticated using (owner_id = auth.uid());

create table if not exists public.contact_messages (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 email text not null,
 subject text not null default '',
 message text not null,
 created_at timestamptz not null default now(),
 read_at timestamptz
);
alter table public.contact_messages enable row level security;
create policy "Public can submit contact messages" on public.contact_messages for insert to anon, authenticated with check (length(name) between 1 and 120 and length(email) between 3 and 254 and length(message) between 10 and 5000);
create policy "Owners can read contact messages" on public.contact_messages for select to authenticated using (exists(select 1 from public.portfolio_items p where p.owner_id=auth.uid() and p.type='profile'));
create policy "Owners can update contact messages" on public.contact_messages for update to authenticated using (exists(select 1 from public.portfolio_items p where p.owner_id=auth.uid() and p.type='profile')) with check (exists(select 1 from public.portfolio_items p where p.owner_id=auth.uid() and p.type='profile'));

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('portfolio-media','portfolio-media',true,15728640,array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do update set public=true,file_size_limit=15728640,allowed_mime_types=array['image/jpeg','image/png','image/webp','application/pdf'];
create policy "Public can view portfolio media" on storage.objects for select using (bucket_id='portfolio-media');
create policy "Owners can upload portfolio media to own folder" on storage.objects for insert to authenticated with check (bucket_id='portfolio-media' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "Owners can update own portfolio media" on storage.objects for update to authenticated using (bucket_id='portfolio-media' and (storage.foldername(name))[1]=auth.uid()::text) with check (bucket_id='portfolio-media' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "Owners can delete own portfolio media" on storage.objects for delete to authenticated using (bucket_id='portfolio-media' and (storage.foldername(name))[1]=auth.uid()::text);
