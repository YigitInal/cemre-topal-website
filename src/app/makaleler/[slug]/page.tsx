import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/ContactBand";
import { type Block, articles, formatDate, getArticle, getArticles } from "@/content/articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { type: "article", title: article.title, description: article.excerpt, images: [article.cover] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const others = getArticles()
    .filter((a) => a.slug !== slug)
    .slice(0, 2);

  return (
    <>
      <article>
        <header className="mx-auto flex max-w-[760px] flex-col gap-7 px-5 pt-16 md:px-8 md:pt-[72px]">
          <Link href="/makaleler" className="self-start text-sm text-muted hover:text-bronze">
            ← Makaleler
          </Link>
          <span className="label">
            <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.readingMinutes} dakikalık okuma
          </span>
          <h1 className="heading text-[36px] leading-[1.12] md:text-[52px]">{article.title}</h1>
          <p className="text-[15px] text-muted">
            Yazan: <span className="font-semibold text-navy">Av. Cemre Topal</span>
          </p>
        </header>

        <div className="wrap pt-12">
          <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
            <Image src={article.cover} alt="" fill priority sizes="(min-width: 1200px) 1136px, 100vw" className="object-cover" />
          </div>
        </div>

        <div className="mx-auto flex max-w-[760px] flex-col gap-6 px-5 pt-14 text-lg leading-[1.85] text-[#2E3542] md:px-8">
          {article.body.map((block, i) => (
            <ArticleBlock key={i} block={block} />
          ))}
          <p className="mt-6 border-y border-line py-5 text-[13px] leading-[1.7] text-subtle">
            Bu yazı genel bilgilendirme amacıyla hazırlanmıştır ve hukuki görüş niteliği taşımaz. Somut durumunuz için bir
            avukata danışmanız önerilir.
          </p>
        </div>
      </article>

      {others.length > 0 && (
        <section className="wrap flex flex-wrap gap-x-20 gap-y-8 pt-24">
          <div className="flex-[1_1_260px] md:max-w-[320px]">
            <span className="label">Diğer yazılar</span>
          </div>
          <div className="min-w-0 flex-[999_1_600px] border-t border-navy">
            {others.map((a) => (
              <Link key={a.slug} href={`/makaleler/${a.slug}`} className="group flex justify-between gap-6 border-b border-line py-6">
                <span className="heading text-[22px] group-hover:text-bronze">{a.title}</span>
                <span className="whitespace-nowrap pt-1.5 text-[13px] text-subtle">{formatDate(a.date)}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <ContactBand />
    </>
  );
}

function ArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "lead":
      return <p className="heading text-[21px] leading-[1.6] md:text-[23px]">{block.text}</p>;
    case "p":
      return <p>{block.text}</p>;
    case "h2":
      return <h2 className="heading mt-4 text-[28px] md:text-[30px]">{block.text}</h2>;
    case "ul":
      return (
        <ul className="flex list-disc flex-col gap-2 pl-[22px] marker:text-champagne">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="heading my-4 border-l-2 border-champagne py-1 pl-7 text-[22px] italic leading-[1.55] md:text-2xl">
          {block.text}
        </blockquote>
      );
  }
}
