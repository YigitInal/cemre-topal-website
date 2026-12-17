import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { sampleArticles } from "@/content/articles";
import { coverUrl, supabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // YYYY-MM-DD (İstanbul saatine göre)
  readingMinutes: number;
  cover: string;
  bodyHtml: string;
};

/** Kapak yüklenmemiş yazılarda kullanılan görsel */
export const DEFAULT_COVER = "/images/makale-kapak.jpg";

export const ARTICLES_TAG = "articles";

type Row = {
  slug: string;
  title: string;
  excerpt: string;
  body_html?: string;
  cover_path: string | null;
  published_at: string;
  reading_minutes: number;
};

function istanbulDate(iso: string): string {
  // en-CA biçimi YYYY-MM-DD verir
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
  }).format(new Date(iso));
}

function toArticle(r: Row): Article {
  return {
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    date: istanbulDate(r.published_at),
    readingMinutes: r.reading_minutes,
    cover: coverUrl(r.cover_path) ?? DEFAULT_COVER,
    bodyHtml: r.body_html ?? "",
  };
}

/** Yayındaki yazılar, en yeniden eskiye (gövde metni olmadan) */
export async function getArticles(): Promise<Article[]> {
  "use cache";
  cacheTag(ARTICLES_TAG);
  cacheLife("hours");

  if (!supabaseConfigured) {
    return [...sampleArticles]
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((a) => ({ ...a, bodyHtml: "" }));
  }

  const { data, error } = await createPublicClient()
    .from("articles")
    .select("slug, title, excerpt, cover_path, published_at, reading_minutes")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Makaleler alınamadı:", error.message);
    return [];
  }
  return (data as Row[]).map(toArticle);
}

/** Tek yazı (gövde metniyle) */
export async function getArticle(slug: string): Promise<Article | null> {
  "use cache";
  cacheTag(ARTICLES_TAG);
  cacheLife("hours");

  if (!supabaseConfigured)
    return sampleArticles.find((a) => a.slug === slug) ?? null;

  const { data, error } = await createPublicClient()
    .from("articles")
    .select(
      "slug, title, excerpt, body_html, cover_path, published_at, reading_minutes",
    )
    .eq("status", "published")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("Makale alınamadı:", error.message);
    return null;
  }
  return data ? toArticle(data as Row) : null;
}

const months = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
];

export function formatDate(ymd: string): string {
  const [y, m, d] = ymd.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}
