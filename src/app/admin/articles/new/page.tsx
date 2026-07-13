import { prisma } from "@/lib/prisma";
import EditorForm from "./EditorForm";

export default async function NewArticlePage() {
  const categories = await prisma.category.findMany({
    select: { id: true, name: true },
  });

  return (
    <div>
      <h1 className="text-3xl font-headline font-bold text-np-text mb-8">Create New Article</h1>
      <EditorForm categories={categories} />
    </div>
  );
}
