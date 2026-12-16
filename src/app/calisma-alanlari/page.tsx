import type { Metadata } from "next";
import Image from "next/image";
import { ContactBand } from "@/components/ContactBand";
import { PageIntro } from "@/components/PageIntro";
import { areas } from "@/content/areas";

export const metadata: Metadata = {
  title: "Çalışma Alanları",
  description: "Av. Cemre Topal'ın faaliyet gösterdiği hukuk alanları ve başlıca konular.",
};

export default function AreasPage() {
  const total = String(areas.length).padStart(2, "0");
  return (
    <>
      <PageIntro
        label="Faaliyet gösterilen alanlar"
        title="Çalışma alanları"
        text="Bu bilgiler, hangi konularda hukuki destek verildiğini açıklamak amacıyla paylaşılmıştır ve uzmanlık anlamı taşımaz."
      />

      <nav aria-label="Alanlar" className="wrap grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-x-8 pb-8">
        {areas.map((a, i) => (
          <a key={a.slug} href={`#${a.slug}`} className="border-b border-line py-1.5 text-sm font-medium text-navy hover:text-bronze">
            {String(i + 1).padStart(2, "0")} — {a.title}
          </a>
        ))}
      </nav>

      <div className="wrap">
        {areas.map((a, i) => (
          <article
            key={a.slug}
            id={a.slug}
            className={`flex scroll-mt-6 flex-wrap gap-x-16 gap-y-8 border-t py-16 ${i === 0 ? "border-navy" : "border-line"}`}
          >
            <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
              <span className="text-[13px] tabular-nums text-bronze">
                {String(i + 1).padStart(2, "0")} / {total}
              </span>
              <h2 className="heading text-[34px] leading-[1.1] md:text-[40px]">{a.title}</h2>
              <div className="relative aspect-[3/2] w-full">
                <Image
                  src={a.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover"
                  style={{ objectPosition: a.imagePosition }}
                />
              </div>
            </div>
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-7 md:pt-11">
              <p className="text-lg leading-[1.75] text-body">{a.intro}</p>
              <div className="flex flex-col gap-2.5">
                <span className="label text-[11px]">Başlıca konular</span>
                <ul className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-8 border-t border-navy">
                  {a.topics.map((t) => (
                    <li key={t} className="border-b border-line py-3.5 text-[15px] leading-normal">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ContactBand />
    </>
  );
}
