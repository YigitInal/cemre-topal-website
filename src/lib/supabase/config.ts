/**
 * Supabase bağlantı bilgileri. İkisi de herkese açık bilgilerdir (tarayıcıda kullanılır);
 * güvenlik veritabanındaki RLS kurallarıyla sağlanır (supabase/schema.sql).
 * Vercel ortam değişkenleri tanımlıysa onlar kullanılır.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://ouuyixehmfwyjuudxmxx.supabase.co";
export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_gpwZjLt7nLbXovfPRRcSSA_d4YphWUl";

export const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

export const COVERS_BUCKET = "covers";

export function coverUrl(path: string | null | undefined): string | null {
  if (!path || !supabaseConfigured) return null;
  return `${SUPABASE_URL}/storage/v1/object/public/${COVERS_BUCKET}/${path}`;
}
