import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/ContactBand";
import { ArticleView } from "@/components/ArticleView";
import { formatDate, getArticle, getArticles } from "@/lib/articles";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const list = await getArticles();
  // Cache Components en az bir parametre ister; yazı yoksa yer tutucu (sayfada 404 olur)
  return list.length
    ? list.map((a) => ({ slug: a.slug }))
    : [{ slug: "__yok__" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      images: [article.cover],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const others = (await getArticles())
    .filter((a) => a.slug !== slug)
    .slice(0, 2);

  return (
    <>
      <ArticleView article={article} />

      {others.length > 0 && (
        <section className="wrap flex flex-wrap gap-x-20 gap-y-8 pt-24">
          <div className="flex-[1_1_260px] md:max-w-[320px]">
            <span className="label">Diğer yazılar</span>
          </div>
          <div className="min-w-0 flex-[999_1_600px] border-t border-navy">
            {others.map((a) => (
              <Link
                key={a.slug}
                href={`/makaleler/${a.slug}`}
                className="group flex justify-between gap-6 border-b border-line py-6"
              >
                <span className="heading text-[22px] group-hover:text-bronze">
                  {a.title}
                </span>
                <span className="whitespace-nowrap pt-1.5 text-[13px] text-subtle">
                  {formatDate(a.date)}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <ContactBand />
    </>
  );
}
