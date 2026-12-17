-- Supabase → SQL Editor → New query → yapıştır → Run
-- 3b) Erişim izinleri (yeni Supabase projelerinde tablolar varsayılan olarak API'ye açık gelmiyor)
grant usage on schema public to anon, authenticated;
grant select on public.articles to anon, authenticated;
grant insert, update, delete on public.articles to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

