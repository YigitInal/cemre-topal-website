-- ============================================================
-- Av. Cemre Topal — makale veritabanı
-- Supabase → SQL Editor → New query → bu dosyanın tamamını yapıştır → Run
-- Tekrar çalıştırmak güvenlidir.
-- ============================================================

-- 1) Yöneticiler: panele yalnızca bu tablodaki kullanıcılar yazabilir
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

drop policy if exists "admins read own row" on public.admins;
create policy "admins read own row" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));

-- 2) Makaleler
create table if not exists public.articles (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title           text not null default '',
  excerpt         text not null default '',
  body_html       text not null default '',
  cover_path      text,
  status          text not null default 'draft' check (status in ('draft', 'published')),
  published_at    timestamptz,
  reading_minutes integer not null default 1,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists articles_published_idx
  on public.articles (status, published_at desc);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists articles_touch on public.articles;
create trigger articles_touch before update on public.articles
  for each row execute function public.touch_updated_at();

alter table public.articles enable row level security;

drop policy if exists "public reads published" on public.articles;
create policy "public reads published" on public.articles
  for select to anon, authenticated
  using (status = 'published' and published_at <= now());

drop policy if exists "admins read all" on public.articles;
create policy "admins read all" on public.articles
  for select to authenticated using ((select public.is_admin()));

drop policy if exists "admins insert" on public.articles;
create policy "admins insert" on public.articles
  for insert to authenticated with check ((select public.is_admin()));

drop policy if exists "admins update" on public.articles;
create policy "admins update" on public.articles
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "admins delete" on public.articles;
create policy "admins delete" on public.articles
  for delete to authenticated using ((select public.is_admin()));

-- 3) Kapak görselleri (herkes görebilir, yalnızca yöneticiler yükler)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('covers', 'covers', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = true,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "admins upload covers" on storage.objects;
create policy "admins upload covers" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'covers' and (select public.is_admin()));

drop policy if exists "admins update covers" on storage.objects;
create policy "admins update covers" on storage.objects
  for update to authenticated
  using (bucket_id = 'covers' and (select public.is_admin()));

drop policy if exists "admins delete covers" on storage.objects;
create policy "admins delete covers" on storage.objects
  for delete to authenticated
  using (bucket_id = 'covers' and (select public.is_admin()));

-- 3b) Erişim izinleri (yeni Supabase projelerinde tablolar varsayılan olarak API'ye açık gelmiyor)
grant usage on schema public to anon, authenticated;
grant select on public.articles to anon, authenticated;
grant insert, update, delete on public.articles to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- ============================================================
-- 4) KULLANICILARI EKLEDİKTEN SONRA bu bölümü ayrıca çalıştır:
--    Authentication → Users → Add user → Create new user
--    (e-posta + şifre, "Auto Confirm User" işaretli)
-- ============================================================
-- insert into public.admins (user_id)
-- select id from auth.users
-- where email in ('av.cemrekahya@gmail.com', 'yigitinal23@gmail.com')
-- on conflict do nothing;
