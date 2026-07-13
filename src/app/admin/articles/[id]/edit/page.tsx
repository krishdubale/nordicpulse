import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import EditForm from "./EditForm";

interface EditPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditArticlePage({ params }: EditPageProps) {
  const { id } = await params;

  const article = await prisma.article.findUnique({
    where: { id },
  });

  if (!article) {
    notFound();
  }

  const categories = await prisma.category.findMany({
    select: { id: true, name: true },
  });

  return (
    <div>
      <h1 className="text-3xl font-headline font-bold text-np-text mb-8">Edit Article</h1>
      <EditForm
        article={{
          id: article.id,
          headline: article.headline,
          slug: article.slug,
          intro: article.intro,
          body: article.body,
          featuredImage: article.featuredImage,
          metaTitle: article.metaTitle,
          metaDescription: article.metaDescription,
          status: article.status,
          categoryId: article.categoryId,
          scheduledAt: article.scheduledAt ? article.scheduledAt.toISOString().slice(0, 16) : "",
        }}
        categories={categories}
      />
    </div>
  );
}
