import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { nb } from "date-fns/locale";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

interface CategoryPageProps {
  params: { slug: string };
}

interface CategoryWithArticles {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  articles: {
    id: string;
    headline: string;
    slug: string;
    intro: string;
    featuredImage: string | null;
    publishedAt: Date | null;
    createdAt: Date;
    readingTime: number;
  }[];
}

async function getCategory(slug: string): Promise<CategoryWithArticles | null> {
  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      articles: {
        where: { status: "published" },
        orderBy: { publishedAt: "desc" },
        select: {
          id: true,
          headline: true,
          slug: true,
          intro: true,
          featuredImage: true,
          publishedAt: true,
          createdAt: true,
          readingTime: true,
        },
      },
    },
  });
  return category as CategoryWithArticles | null;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = await getCategory(params.slug);
  if (!category) return { title: "Kategori ikke funnet" };

  return {
    title: `${category.name} — Nordic Pulse`,
    description: category.description || `Les de siste nyhetene innen ${category.name} på Nordic Pulse.`,
    openGraph: {
      title: `${category.name} — Nordic Pulse`,
      description: category.description || `Nyheter innen ${category.name}`,
      siteName: "Nordic Pulse",
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const category = await getCategory(params.slug);
  if (!category) notFound();

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      {/* Category header */}
      <div className="mb-10 border-b border-gray-200 pb-6">
        <h1 className="font-headline text-4xl font-bold border-l-4 border-np-secondary pl-4">
          {category.name}
        </h1>
        {category.description && (
          <p className="text-np-muted mt-3 text-lg">{category.description}</p>
        )}
      </div>

      {/* Articles grid */}
      {category.articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {category.articles.map((article) => (
            <article key={article.id} className="group border-b border-gray-100 pb-6">
              <Link href={`/nyheter/${article.slug}`} className="block">
                <div className="relative w-full h-48 bg-gray-200 mb-4 overflow-hidden">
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
                <h2 className="font-headline text-xl font-bold mb-2 leading-snug group-hover:text-np-secondary transition-colors">
                  {article.headline}
                </h2>
              </Link>
              <p className="text-sm text-np-muted line-clamp-2 mb-3">{article.intro}</p>
              <div className="flex items-center gap-3 text-xs text-np-muted">
                <span>{format(article.publishedAt ?? article.createdAt, "d. MMMM yyyy", { locale: nb })}</span>
                <span className="text-gray-300">|</span>
                <span>{article.readingTime} min lesing</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="text-np-muted italic text-lg">
          Ingen publiserte artikler i denne kategorien ennå.
        </p>
      )}
    </main>
  );
}
