import Link from "next/link";
import { site } from "@/content/site";

/** Alt sayfaların sonundaki kum renkli iletişim bandı */
export function ContactBand() {
  return (
    <section className="mt-28 bg-sand" aria-labelledby="iletisim-band">
      <div className="wrap flex flex-wrap items-end gap-x-20 gap-y-10 py-[88px]">
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-3.5">
          <span className="label">İletişim</span>
          <h2 id="iletisim-band" className="heading text-[28px] leading-[1.25] md:text-[36px]">
            Görüşme zamanı belirlemek için telefon veya WhatsApp üzerinden ulaşabilirsiniz.
          </h2>
        </div>
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-5">
          <div className="flex flex-col border-t border-navy">
            <a href={site.phoneHref} className="flex justify-between border-b border-sand-line py-4 text-base font-semibold text-navy">
              <span className="text-[13px] font-normal text-subtle">Telefon</span>
              {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="flex justify-between gap-4 border-b border-sand-line py-4 text-[15px] text-navy">
              <span className="text-[13px] text-subtle">E-posta</span>
              <span className="truncate">{site.email}</span>
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={site.whatsappHref} className="btn">
              WhatsApp ile yazın
            </a>
            <Link href="/#mesaj" className="ulink text-sm">Mesaj formu</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
