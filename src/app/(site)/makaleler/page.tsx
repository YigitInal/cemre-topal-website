import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { PageIntro } from "@/components/PageIntro";
import { formatDate, getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Makaleler",
  description: "Güncel hukuki konular üzerine bilgilendirme amaçlı yazılar.",
};

export default async function ArticlesPage() {
  const [latest, ...rest] = await getArticles();
  return (
    <>
      <PageIntro
        label="Yazılar"
        title="Makaleler"
        text="Güncel hukuki konular üzerine bilgilendirme amaçlı yazılar. Yazılar hukuki görüş niteliği taşımaz."
      />

      <section className="wrap">
        {!latest && (
          <p className="border-t border-navy py-16 text-[17px] text-muted">
            Yakında burada yazılar yer alacak.
          </p>
        )}
        {latest && (
          <Link
            href={`/makaleler/${latest.slug}`}
            className="group flex flex-wrap items-center gap-x-14 gap-y-8 pb-16"
          >
            <div className="relative aspect-video min-w-0 flex-[3_1_520px]">
              <Image
                src={latest.cover}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 680px, 100vw"
                className="object-cover"
              />
            </div>
            <span className="flex min-w-0 flex-[2_1_340px] flex-col gap-[18px]">
              <span className="label">Son yazı</span>
              <span className="heading text-[30px] leading-[1.2] group-hover:text-bronze md:text-[38px]">
                {latest.title}
              </span>
              <span className="text-base leading-[1.7] text-muted">
                {latest.excerpt}
              </span>
              <span className="text-[13px] text-subtle">
                {formatDate(latest.date)} · {latest.readingMinutes} dakikalık
                okuma
              </span>
            </span>
          </Link>
        )}

        {rest.length > 0 && (
          <div className="border-t border-navy">
            {rest.map((a) => (
              <Link
                key={a.slug}
                href={`/makaleler/${a.slug}`}
                className="group grid grid-cols-[minmax(0,1fr)_120px] items-center gap-x-6 gap-y-3 border-b border-line py-8 md:grid-cols-[150px_minmax(0,1fr)_200px] md:gap-x-8"
              >
                <span className="col-span-2 text-[13px] text-subtle md:col-span-1">
                  {formatDate(a.date)}
                  <span className="md:hidden"> · </span>
                  <br className="hidden md:block" />
                  {a.readingMinutes} dk okuma
                </span>
                <span className="flex flex-col gap-2.5">
                  <span className="heading text-[22px] leading-[1.25] group-hover:text-bronze md:text-[26px]">
                    {a.title}
                  </span>
                  <span className="text-[15px] leading-relaxed text-muted">
                    {a.excerpt}
                  </span>
                </span>
                <span className="relative aspect-[3/2] w-full">
                  <Image
                    src={a.cover}
                    alt=""
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </span>
              </Link>
            ))}
          </div>
        )}
        {/* Sayfalama: makale sayısı artınca etkinleştirilecek */}
      </section>

      <ContactBand />
    </>
  );
}
