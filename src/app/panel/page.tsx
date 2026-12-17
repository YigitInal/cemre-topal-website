import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { formatDate } from "@/lib/articles";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "./actions";

export const metadata: Metadata = { title: "Yazılar" };

export default function PanelHome() {
  return (
    <div className="wrap flex flex-col gap-10 py-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <span className="label">Yönetim paneli</span>
          <h1 className="heading text-[36px] md:text-[44px]">Yazılar</h1>
        </div>
        <div className="flex items-center gap-6">
          <form action={signOut}>
            <button type="submit" className="ulink text-sm text-muted">
              Çıkış yap
            </button>
          </form>
          <Link href="/panel/yazi/yeni" className="btn">
            Yeni yazı
          </Link>
        </div>
      </div>
      <Suspense
        fallback={
          <p className="border-t border-navy py-10 text-muted">Yükleniyor…</p>
        }
      >
        <ArticleTable />
      </Suspense>
    </div>
  );
}

function istanbulDay(iso: string) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
  }).format(new Date(iso));
}

async function ArticleTable() {
  const supabase = await createClient();
  const [{ data: admin }, { data: rows, error }] = await Promise.all([
    supabase.from("admins").select("user_id").maybeSingle(),
    supabase
      .from("articles")
      .select("id, title, slug, status, published_at, updated_at")
      .order("updated_at", { ascending: false }),
  ]);

  if (!admin) {
    return (
      <p className="border-l-2 border-champagne pl-5 text-base leading-relaxed text-body">
        Bu hesap yönetici olarak tanımlı değil. Supabase&apos;de{" "}
        <code>admins</code> tablosuna eklenmesi gerekiyor.
      </p>
    );
  }
  if (error)
    return (
      <p className="text-[#9b2c2c]">Yazılar yüklenemedi: {error.message}</p>
    );
  if (!rows?.length) {
    return (
      <div className="flex flex-col items-start gap-5 border-t border-navy py-12">
        <p className="heading text-[24px]">Henüz yazı yok.</p>
        <p className="text-base text-muted">
          İlk yazınızı oluşturmak için “Yeni yazı” düğmesini kullanın.
        </p>
      </div>
    );
  }

  return (
    <div className="border-t border-navy">
      {rows.map((r) => (
        <Link
          key={r.id}
          href={`/panel/yazi/${r.id}`}
          className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 border-b border-line py-6 md:grid-cols-[minmax(0,1fr)_120px_160px]"
        >
          <span className="heading text-[22px] leading-snug group-hover:text-bronze">
            {r.title || "(Başlıksız)"}
          </span>
          <span
            className={`justify-self-end text-[12px] font-semibold uppercase tracking-[0.12em] md:justify-self-start ${
              r.status === "published" ? "text-bronze" : "text-subtle"
            }`}
          >
            {r.status === "published" ? "Yayında" : "Taslak"}
          </span>
          <span className="col-span-2 text-[13px] text-subtle md:col-span-1 md:text-right">
            {r.status === "published" && r.published_at
              ? `Yayın: ${formatDate(istanbulDay(r.published_at))}`
              : `Düzenleme: ${formatDate(istanbulDay(r.updated_at))}`}
          </span>
        </Link>
      ))}
    </div>
  );
}
