import Link from "next/link";
import { Logo } from "./Logo";
import { disclaimer, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-navy text-mist">
      <div className="wrap flex flex-col gap-12 pb-10 pt-[72px]">
        <div className="flex flex-wrap justify-between gap-10">
          <Link href="/" aria-label="Ana sayfa" className="self-start">
            <Logo tone="light" />
          </Link>
          <div className="flex flex-wrap gap-x-[72px] gap-y-10 text-sm">
            <FooterCol title="SAYFALAR">
              <Link href="/hakkimda" className="text-white hover:text-champagne">Hakkımda</Link>
              <Link href="/calisma-alanlari" className="text-white hover:text-champagne">Çalışma Alanları</Link>
              <Link href="/makaleler" className="text-white hover:text-champagne">Makaleler</Link>
            </FooterCol>
            <FooterCol title="İLETİŞİM">
              <a href={site.phoneHref} className="text-white hover:text-champagne">{site.phoneDisplay}</a>
              <a href={`mailto:${site.email}`} className="text-white hover:text-champagne">{site.email}</a>
              <span>{site.district}</span>
            </FooterCol>
            <FooterCol title="YASAL">
              <Link href="/kvkk" className="text-white hover:text-champagne">KVKK Aydınlatma Metni</Link>
              <Link href="/cerez-politikasi" className="text-white hover:text-champagne">Çerez Politikası</Link>
            </FooterCol>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-xs leading-relaxed text-fog">
          <span className="max-w-[640px]">{disclaimer}</span>
          <span>© 2026 Av. Cemre Topal</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs tracking-[0.16em] text-fog">{title}</span>
      {children}
    </div>
  );
}
