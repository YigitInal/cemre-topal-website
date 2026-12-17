import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { supabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: { default: "Yönetim paneli", template: "%s — Yönetim paneli" },
  robots: { index: false, follow: false },
};

export default function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="border-b border-line bg-white">
        <div className="wrap flex items-center justify-between gap-6 py-4">
          <Link href="/panel" className="flex items-center gap-5">
            <Logo size="sm" />
            <span className="hidden border-l border-line pl-5 text-sm text-muted sm:inline">
              Yönetim paneli
            </span>
          </Link>
          <Link href="/" target="_blank" className="ulink text-sm text-navy">
            Siteyi görüntüle ↗
          </Link>
        </div>
      </header>
      <main className="flex-1">
        {supabaseConfigured ? (
          children
        ) : (
          <div className="wrap py-20">
            <p className="max-w-[560px] border-l-2 border-champagne pl-5 text-base leading-relaxed text-body">
              Panel henüz veritabanına bağlanmadı. Supabase bağlantı bilgileri
              eklendiğinde burada giriş ekranı görünecek.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
