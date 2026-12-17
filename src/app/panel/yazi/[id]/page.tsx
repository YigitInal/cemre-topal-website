import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { Editor, type EditorArticle } from "./Editor";

export const metadata: Metadata = { title: "Yazı düzenle" };

export function generateStaticParams() {
  return [{ id: "yeni" }];
}

export default function EditPage({ params }: PageProps<"/panel/yazi/[id]">) {
  return (
    <Suspense fallback={<p className="wrap py-20 text-muted">Yükleniyor…</p>}>
      <EditLoader params={params} />
    </Suspense>
  );
}

const empty: EditorArticle = {
  id: null,
  title: "",
  slug: "",
  excerpt: "",
  bodyHtml: "",
  coverPath: null,
  status: "draft",
  publishedAt: null,
};

async function EditLoader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id === "yeni") return <Editor initial={empty} />;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();

  const supabase = await createClient();
  const { data } = await supabase
    .from("articles")
    .select(
      "id, title, slug, excerpt, body_html, cover_path, status, published_at",
    )
    .eq("id", id)
    .maybeSingle();
  if (!data) notFound();

  return (
    <Editor
      initial={{
        id: data.id,
        title: data.title,
        slug: data.slug,
        excerpt: data.excerpt,
        bodyHtml: data.body_html,
        coverPath: data.cover_path,
        status: data.status,
        publishedAt: data.published_at,
      }}
    />
  );
}
