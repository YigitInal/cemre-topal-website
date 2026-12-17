import Image from "next/image";
import Link from "next/link";
import { type Article, formatDate } from "@/lib/articles";

/** Makale görünümü — sitedeki makale sayfası ve paneldeki önizleme ortak kullanır */
export function ArticleView({ article }: { article: Article }) {
  return (
    <article>
      <header className="mx-auto flex max-w-[760px] flex-col gap-7 px-5 pt-16 md:px-8 md:pt-[72px]">
        <Link
          href="/makaleler"
          className="self-start text-sm text-muted hover:text-bronze"
        >
          ← Makaleler
        </Link>
        <span className="label">
          <time dateTime={article.date}>{formatDate(article.date)}</time> ·{" "}
          {article.readingMinutes} dakikalık okuma
        </span>
        <h1 className="heading text-[36px] leading-[1.12] md:text-[52px]">
          {article.title}
        </h1>
        <p className="text-[15px] text-muted">
          Yazan:{" "}
          <span className="font-semibold text-navy">Av. Cemre Topal</span>
        </p>
      </header>

      <div className="wrap pt-12">
        <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
          <Image
            src={article.cover}
            alt=""
            fill
            priority
            sizes="(min-width: 1200px) 1136px, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mx-auto flex max-w-[760px] flex-col gap-6 px-5 pt-14 text-lg leading-[1.85] text-[#2E3542] md:px-8">
        {article.excerpt && (
          <p className="heading text-[21px] leading-[1.6] md:text-[23px]">
            {article.excerpt}
          </p>
        )}
        {/* Panelden gelen metin kaydederken temizlenir (src/lib/sanitize.ts) */}
        <div
          className="article-body"
          dangerouslySetInnerHTML={{ __html: article.bodyHtml }}
        />
        <p className="mt-6 border-y border-line py-5 text-[13px] leading-[1.7] text-subtle">
          Bu yazı genel bilgilendirme amacıyla hazırlanmıştır ve hukuki görüş
          niteliği taşımaz. Somut durumunuz için bir avukata danışmanız
          önerilir.
        </p>
      </div>
    </article>
  );
}
