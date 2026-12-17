import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleView } from "@/components/ArticleView";
import { DEFAULT_COVER } from "@/lib/articles";
import { coverUrl } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Önizleme" };

export function generateStaticParams() {
  return [{ id: "00000000-0000-0000-0000-000000000000" }];
}

export default function PreviewPage({
  params,
}: PageProps<"/panel/onizleme/[id]">) {
  return (
    <Suspense fallback={<p className="wrap py-20 text-muted">Yükleniyor…</p>}>
      <Preview params={params} />
    </Suspense>
  );
}

async function Preview({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const supabase = await createClient();
  const { data } = await supabase
    .from("articles")
    .select(
      "title, slug, excerpt, body_html, cover_path, status, published_at, reading_minutes",
    )
    .eq("id", id)
    .maybeSingle();
  if (!data) notFound();

  const date = istanbulDay(data.published_at);

  return (
    <div className="pb-24">
      <div className="border-b border-champagne/60 bg-sand">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-3 text-sm">
          <span className="text-navy">
            <strong>Önizleme</strong> —{" "}
            {data.status === "published"
              ? "yayındaki yazı"
              : "taslak, sitede görünmüyor"}{" "}
            (son kaydedilen hali)
          </span>
          <Link href={`/panel/yazi/${id}`} className="ulink text-navy">
            Düzenlemeye dön
          </Link>
        </div>
      </div>
      <ArticleView
        article={{
          slug: data.slug,
          title: data.title || "(Başlıksız)",
          excerpt: data.excerpt,
          date,
          readingMinutes: data.reading_minutes,
          cover: coverUrl(data.cover_path) ?? DEFAULT_COVER,
          bodyHtml: data.body_html,
        }}
      />
    </div>
  );
}

/** Taslakta yayın tarihi yoksa bugünün tarihi gösterilir */
function istanbulDay(iso: string | null) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(iso ? new Date(iso) : new Date());
}
