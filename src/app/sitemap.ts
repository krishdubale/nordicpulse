import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await prisma.article.findMany({
    where: { status: "published" },
    select: { slug: true, updatedAt: true },
  });

  const categories = await prisma.category.findMany({
    select: { slug: true },
  });

  const articleUrls = articles.map((article) => ({
    url: `${process.env.NEXTAUTH_URL || "https://nordicpulse.no"}/nyheter/${article.slug}`,
    lastModified: article.updatedAt,
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  const categoryUrls = categories.map((cat) => ({
    url: `${process.env.NEXTAUTH_URL || "https://nordicpulse.no"}/kategori/${cat.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [
    {
      url: process.env.NEXTAUTH_URL || "https://nordicpulse.no",
      changeFrequency: "daily",
      priority: 1,
    },
    ...articleUrls,
    ...categoryUrls,
    {
      url: `${process.env.NEXTAUTH_URL || "https://nordicpulse.no"}/om-oss`,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${process.env.NEXTAUTH_URL || "https://nordicpulse.no"}/kontakt`,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];
}
