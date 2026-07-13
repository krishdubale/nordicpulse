import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { nb } from "date-fns/locale";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

interface ArticlePageProps {
  params: { slug: string };
}

interface ArticleFull {
  id: string;
  headline: string;
  slug: string;
  intro: string;
  body: string;
  featuredImage: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  status: string;
  readingTime: number;
  views: number;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  categoryId: string;
  category: {
    id: string;
    name: string;
    slug: string;
  };
}

interface RelatedArticle {
  id: string;
  headline: string;
  slug: string;
  intro: string;
  featuredImage: string | null;
  publishedAt: Date | null;
  createdAt: Date;
  category: {
    name: string;
    slug: string;
  };
}

async function getArticle(slug: string): Promise<ArticleFull | null> {
  const article = await prisma.article.findUnique({
    where: { slug },
    include: { category: true },
  });
  return article as ArticleFull | null;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = await getArticle(params.slug);
  if (!article) return { title: "Artikkel ikke funnet" };

  const title = article.metaTitle || article.headline;
  const description = article.metaDescription || article.intro;
  const publishDate = (article.publishedAt ?? article.createdAt).toISOString();

  return {
    title: `${title} — Nordic Pulse`,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: publishDate,
      images: article.featuredImage ? [{ url: article.featuredImage }] : [],
      siteName: "Nordic Pulse",
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticle(params.slug);
  if (!article || article.status !== "published") notFound();

  // Increment views
  await prisma.article.update({
    where: { id: article.id },
    data: { views: { increment: 1 } },
  });

  // Related articles from same category
  const relatedArticles = (await prisma.article.findMany({
    where: {
      categoryId: article.categoryId,
      status: "published",
      id: { not: article.id },
    },
    orderBy: { publishedAt: "desc" },
    take: 3,
    include: { category: true },
  })) as RelatedArticle[];

  const publishDate = article.publishedAt ?? article.createdAt;
  const formattedDate = format(publishDate, "d. MMMM yyyy", { locale: nb });

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.headline,
    description: article.intro,
    image: article.featuredImage ?? undefined,
    datePublished: publishDate.toISOString(),
    dateModified: article.updatedAt.toISOString(),
    author: {
      "@type": "Organization",
      name: "Nordic Pulse",
    },
    publisher: {
      "@type": "Organization",
      name: "Nordic Pulse",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://nordicpulse.no/nyheter/${article.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 pb-24">
        {/* Article header */}
        <div className="mb-10">
          <Link
            href={`/kategori/${article.category.slug}`}
            className="text-sm font-bold text-np-secondary uppercase tracking-wider mb-4 block hover:underline"
          >
            {article.category.name}
          </Link>

          <h1 className="font-headline text-4xl md:text-5xl font-bold mb-6 leading-tight">
            {article.headline}
          </h1>

          <p className="text-xl text-np-muted font-medium mb-6 leading-relaxed">
            {article.intro}
          </p>

          <div className="flex items-center gap-4 text-sm font-semibold text-np-muted uppercase border-y border-gray-200 py-3">
            <span>Redaksjonen</span>
            <span className="text-gray-300">|</span>
            <span>{formattedDate}</span>
            <span className="text-gray-300">|</span>
            <span>{article.readingTime} min lesing</span>
          </div>
        </div>

        {/* Featured image */}
        <div className="relative w-full h-96 bg-gray-200 mb-10 overflow-hidden">
          {article.featuredImage ? (
            <Image
              src={article.featuredImage}
              alt={article.headline}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />
          )}
        </div>

        {/* Article body (TipTap HTML) */}
        <article
          className="prose prose-lg max-w-none prose-headings:font-headline prose-a:text-np-secondary hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: article.body }}
        />

        {/* Related articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-16 border-t border-gray-200 pt-10">
            <h2 className="font-headline text-2xl font-bold mb-8 border-l-4 border-np-secondary pl-3">
              Relaterte saker
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((related) => (
                <Link
                  key={related.id}
                  href={`/nyheter/${related.slug}`}
                  className="group block"
                >
                  <div className="relative w-full h-40 bg-gray-200 mb-3 overflow-hidden">
                    {related.featuredImage ? (
                      <Image
                        src={related.featuredImage}
                        alt={related.headline}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />
                    )}
                  </div>
                  <span className="text-xs font-bold text-np-secondary uppercase">
                    {related.category.name}
                  </span>
                  <h3 className="font-headline text-base font-bold mt-1 leading-snug group-hover:text-np-secondary transition-colors">
                    {related.headline}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
