import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { nb } from "date-fns/locale";

interface ArticleWithCategory {
  id: string;
  headline: string;
  slug: string;
  intro: string;
  featuredImage: string | null;
  publishedAt: Date | null;
  createdAt: Date;
  readingTime: number;
  views: number;
  category: {
    id: string;
    name: string;
    slug: string;
  };
}

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  _count: { articles: number };
}

export default async function Homepage() {
  const allPublished = await prisma.article.findMany({
    where: { status: "published" },
    orderBy: { publishedAt: "desc" },
    include: { category: true },
  });

  // Hero: latest featured article
  const heroArticle = allPublished.find((a) => a.featured) ?? allPublished[0] ?? null;
  const heroId = heroArticle?.id;

  // Next 4 articles for the grid (excluding hero)
  const gridArticles = allPublished
    .filter((a) => a.id !== heroId)
    .slice(0, 4) as ArticleWithCategory[];

  // Remaining articles for Siste Nytt
  const gridIds = new Set(gridArticles.map((a) => a.id));
  const latestArticles = allPublished
    .filter((a) => a.id !== heroId && !gridIds.has(a.id))
    .slice(0, 10) as ArticleWithCategory[];

  // Sidebar data
  const categories = (await prisma.category.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, slug: true, _count: { select: { articles: true } } },
  })) as CategoryItem[];

  const popularArticles = await prisma.article.findMany({
    where: { status: "published" },
    orderBy: { views: "desc" },
    take: 5,
    include: { category: true },
  }) as ArticleWithCategory[];

  function formatDate(date: Date | null, fallback: Date): string {
    return format(date ?? fallback, "d. MMMM yyyy", { locale: nb });
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Main content */}
        <div className="lg:col-span-8 flex flex-col gap-12 md:gap-16">
          {/* Hero */}
          {heroArticle && (
            <section className="group">
              <Link href={`/nyheter/${heroArticle.slug}`} className="block">
                <div className="relative w-full h-96 bg-gray-200 mb-4 overflow-hidden">
                  {heroArticle.featuredImage ? (
                    <Image
                      src={heroArticle.featuredImage}
                      alt={heroArticle.headline}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />
                  )}
                </div>
                <span className="text-xs font-bold text-np-secondary uppercase tracking-wider">
                  {heroArticle.category?.name}
                </span>
                <h1 className="font-headline text-4xl font-bold mt-2 mb-3 leading-tight group-hover:text-np-secondary transition-colors">
                  {heroArticle.headline}
                </h1>
              </Link>
              <p className="text-lg text-np-muted leading-relaxed">{heroArticle.intro}</p>
              <span className="text-xs font-semibold text-np-muted uppercase mt-3 block">
                {formatDate(heroArticle.publishedAt, heroArticle.createdAt)}
              </span>
            </section>
          )}

          {/* 2-column grid of next 4 articles */}
          {gridArticles.length > 0 && (
            <section className="border-t border-gray-200 pt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {gridArticles.map((article) => (
                  <article key={article.id} className="group border-b border-gray-100 pb-6">
                    <Link href={`/nyheter/${article.slug}`} className="block">
                      <div className="relative w-full h-48 bg-gray-200 mb-3 overflow-hidden">
                        {article.featuredImage ? (
                          <Image
                            src={article.featuredImage}
                            alt={article.headline}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />
                        )}
                      </div>
                      <span className="text-xs font-bold text-np-secondary uppercase tracking-wider">
                        {article.category.name}
                      </span>
                      <h2 className="font-headline text-xl font-bold mt-1 mb-2 leading-snug group-hover:text-np-secondary transition-colors">
                        {article.headline}
                      </h2>
                    </Link>
                    <p className="text-sm text-np-muted line-clamp-2">{article.intro}</p>
                    <span className="text-xs text-np-muted mt-2 block">
                      {formatDate(article.publishedAt, article.createdAt)}
                    </span>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Siste Nytt list */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="font-headline text-2xl font-bold mb-6 border-l-4 border-np-secondary pl-3">
              Siste Nytt
            </h2>
            <div className="flex flex-col gap-6">
              {latestArticles.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col sm:flex-row gap-5 group border-b border-gray-100 pb-6"
                >
                  <Link
                    href={`/nyheter/${article.slug}`}
                    className="sm:w-1/3 flex-shrink-0 block"
                  >
                    <div className="relative w-full h-40 bg-gray-200 overflow-hidden">
                      {article.featuredImage ? (
                        <Image
                          src={article.featuredImage}
                          alt={article.headline}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />
                      )}
                    </div>
                  </Link>
                  <div className="flex flex-col justify-center">
                    <span className="text-xs font-bold text-np-secondary uppercase tracking-wider mb-1">
                      {article.category.name}
                    </span>
                    <Link href={`/nyheter/${article.slug}`}>
                      <h3 className="font-headline text-lg font-bold mb-2 leading-snug group-hover:text-np-secondary transition-colors">
                        {article.headline}
                      </h3>
                    </Link>
                    <p className="text-sm text-np-muted line-clamp-2 mb-2">{article.intro}</p>
                    <span className="text-xs text-np-muted">
                      {formatDate(article.publishedAt, article.createdAt)}
                    </span>
                  </div>
                </article>
              ))}

              {allPublished.length === 0 && (
                <p className="text-np-muted italic">Ingen artikler publisert ennå.</p>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 flex flex-col gap-8">
          {/* Kategorier */}
          <div className="bg-np-card border border-gray-200 p-6">
            <h3 className="font-headline text-lg font-bold border-b border-gray-200 pb-3 mb-4">
              Kategorier
            </h3>
            <ul className="flex flex-col gap-2">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/kategori/${cat.slug}`}
                    className="flex items-center justify-between text-sm hover:text-np-secondary transition-colors py-1"
                  >
                    <span>{cat.name}</span>
                    <span className="text-xs text-np-muted bg-gray-100 px-2 py-0.5 rounded">
                      {cat._count.articles}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Populære saker */}
          <div className="bg-np-card border border-gray-200 p-6">
            <h3 className="font-headline text-lg font-bold border-b border-gray-200 pb-3 mb-4">
              Populære saker
            </h3>
            <div className="flex flex-col gap-4">
              {popularArticles.map((article, idx) => (
                <Link
                  key={article.id}
                  href={`/nyheter/${article.slug}`}
                  className="flex gap-3 group"
                >
                  <span className="text-2xl font-bold text-np-secondary leading-none mt-0.5">
                    {idx + 1}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold leading-snug group-hover:text-np-secondary transition-colors">
                      {article.headline}
                    </h4>
                    <span className="text-xs text-np-muted">{article.category.name}</span>
                  </div>
                </Link>
              ))}
              {popularArticles.length === 0 && (
                <p className="text-sm text-np-muted italic">Ingen data for øyeblikket.</p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
