import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { aboutParagraphs, profileFacts } from "@/content/about";
import { areas } from "@/content/areas";

export const metadata: Metadata = {
  title: "Hakkımda",
  description: "Av. Cemre Topal — İstanbul Barosu'na kayıtlı avukat. Mesleki bilgiler ve faaliyet alanları.",
};

export default function AboutPage() {
  const [lead, ...paragraphs] = aboutParagraphs;
  return (
    <>
      <section className="wrap flex flex-wrap items-start gap-x-20 gap-y-14 pt-16 md:pt-[88px]">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-7">
          <span className="label">Hakkımda</span>
          <h1 className="heading text-[44px] leading-[1.05] md:text-[64px]">Av. Cemre Topal</h1>
          <p className="heading text-[22px] leading-normal md:text-2xl">{lead}</p>
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="text-[17px] leading-[1.8] text-body">
              {p}
            </p>
          ))}
        </div>
        <div className="relative aspect-[4/5] w-full min-w-0 flex-[1_1_400px] md:sticky md:top-8">
          <Image
            src="/images/hakkimda-masa.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 440px, 100vw"
            className="object-cover"
            style={{ objectPosition: "40% center" }}
          />
        </div>
      </section>

      <section className="wrap flex flex-wrap gap-x-20 gap-y-10 pt-28">
        <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-3.5 md:max-w-[320px]">
          <span className="label">Mesleki bilgiler</span>
          <h2 className="heading text-[36px]">Özgeçmiş</h2>
        </div>
        <dl className="min-w-0 flex-[999_1_600px] border-t border-navy">
          {profileFacts.map((f) => (
            <div key={f.label} className="grid grid-cols-[minmax(0,140px)_minmax(0,1fr)] gap-4 border-b border-line py-5 md:grid-cols-[200px_minmax(0,1fr)]">
              <dt className="text-[13px] text-subtle">{f.label}</dt>
              <dd className="heading text-[20px]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap flex flex-wrap gap-x-20 gap-y-10 pt-28">
        <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-3.5 md:max-w-[320px]">
          <span className="label">Çalışma alanları</span>
          <p className="text-[13px] leading-relaxed text-subtle">Bilgilendirme amaçlıdır; uzmanlık anlamı taşımaz.</p>
        </div>
        <p className="heading min-w-0 flex-[999_1_600px] text-[24px] leading-[1.55] md:text-[30px]">
          {areas.map((a, i) => (
            <span key={a.slug}>
              <Link href={`/calisma-alanlari#${a.slug}`} className="border-b border-champagne hover:text-bronze">
                {a.title}
              </Link>
              {i < areas.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </section>

      <ContactBand />
    </>
  );
}
