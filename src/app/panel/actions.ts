"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { ARTICLES_TAG } from "@/lib/articles";
import { readingMinutes, sanitizeArticleHtml } from "@/lib/sanitize";
import { SLUG_PATTERN } from "@/lib/slug";
import { COVERS_BUCKET } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

/* ---------- Giriş / çıkış ---------- */

export type LoginState = { error?: string };

export async function signIn(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "E-posta ve şifre gerekli." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "E-posta veya şifre hatalı." };
  redirect("/panel");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/panel/giris");
}

/* ---------- Yazılar ---------- */

export type ArticleInput = {
  id: string | null;
  title: string;
  slug: string;
  excerpt: string;
  bodyHtml: string;
  coverPath: string | null;
  status: "draft" | "published";
};

export type SaveResult =
  | { ok: true; id: string; publishedAt: string | null }
  | { ok: false; error: string };

export async function saveArticle(input: ArticleInput): Promise<SaveResult> {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user)
    return {
      ok: false,
      error: "Oturum süresi dolmuş. Lütfen yeniden giriş yapın.",
    };

  const title = input.title.trim();
  const slug = input.slug.trim();
  const excerpt = input.excerpt.trim();
  const bodyHtml = sanitizeArticleHtml(input.bodyHtml);
  const plain = bodyHtml.replace(/<[^>]+>/g, "").trim();

  if (!title) return { ok: false, error: "Başlık boş olamaz." };
  if (!SLUG_PATTERN.test(slug))
    return {
      ok: false,
      error: "Bağlantı adresi yalnızca küçük harf, rakam ve tire içerebilir.",
    };
  if (input.status === "published") {
    if (!excerpt)
      return { ok: false, error: "Yayınlamak için kısa özet gerekli." };
    if (!plain)
      return { ok: false, error: "Yayınlamak için yazı metni gerekli." };
  }

  // Mevcut kayıt (yayın tarihi ve eski kapak için)
  let previous: {
    published_at: string | null;
    cover_path: string | null;
  } | null = null;
  if (input.id) {
    const { data } = await supabase
      .from("articles")
      .select("published_at, cover_path")
      .eq("id", input.id)
      .maybeSingle();
    previous = data;
    if (!previous) return { ok: false, error: "Yazı bulunamadı." };
  }

  const publishedAt =
    input.status === "published"
      ? (previous?.published_at ?? new Date().toISOString())
      : (previous?.published_at ?? null);

  const row = {
    title,
    slug,
    excerpt,
    body_html: bodyHtml,
    cover_path: input.coverPath,
    status: input.status,
    published_at: publishedAt,
    reading_minutes: readingMinutes(bodyHtml),
  };

  const query = input.id
    ? supabase
        .from("articles")
        .update(row)
        .eq("id", input.id)
        .select("id")
        .single()
    : supabase.from("articles").insert(row).select("id").single();
  const { data, error } = await query;

  if (error) {
    if (error.code === "23505")
      return {
        ok: false,
        error: "Bu bağlantı adresi başka bir yazıda kullanılıyor.",
      };
    if (error.code === "42501" || error.code === "PGRST116")
      return { ok: false, error: "Bu hesabın yazı kaydetme yetkisi yok." };
    console.error("saveArticle:", error);
    return { ok: false, error: "Kaydedilemedi. Lütfen tekrar deneyin." };
  }

  // Kapak değiştiyse eskisini depodan sil
  if (previous?.cover_path && previous.cover_path !== input.coverPath) {
    await supabase.storage.from(COVERS_BUCKET).remove([previous.cover_path]);
  }

  updateTag(ARTICLES_TAG);
  return { ok: true, id: data.id, publishedAt };
}

export async function deleteArticle(id: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("articles")
    .select("cover_path")
    .eq("id", id)
    .maybeSingle();
  const { error } = await supabase.from("articles").delete().eq("id", id);
  if (error)
    return { ok: false as const, error: "Silinemedi. Lütfen tekrar deneyin." };
  if (data?.cover_path)
    await supabase.storage.from(COVERS_BUCKET).remove([data.cover_path]);
  updateTag(ARTICLES_TAG);
  redirect("/panel");
}
