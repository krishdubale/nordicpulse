import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

interface CategoryWithCount {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  _count: {
    articles: number;
  };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[æ]/g, "ae")
    .replace(/[ø]/g, "o")
    .replace(/[å]/g, "a")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export default async function CategoriesPage() {
  const categories: CategoryWithCount[] = await prisma.category.findMany({
    include: {
      _count: { select: { articles: true } },
    },
    orderBy: { name: "asc" },
  });

  async function createCategory(formData: FormData) {
    "use server";
    const session = await getServerSession(authOptions);
    if (!session?.user?.isAdmin) throw new Error("Unauthorized");

    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    let slug = formData.get("slug") as string;

    if (!name) throw new Error("Name is required");
    if (!slug) slug = slugify(name);

    await prisma.category.create({
      data: {
        name,
        slug,
        description: description || null,
      },
    });

    revalidatePath("/admin/categories");
    redirect("/admin/categories");
  }

  async function deleteCategory(formData: FormData) {
    "use server";
    const session = await getServerSession(authOptions);
    if (!session?.user?.isAdmin) throw new Error("Unauthorized");

    const id = formData.get("id") as string;
    if (!id) throw new Error("Missing category ID");

    await prisma.category.delete({ where: { id } });

    revalidatePath("/admin/categories");
    redirect("/admin/categories");
  }

  return (
    <div>
      <h1 className="text-3xl font-headline font-bold text-np-text mb-8">Categories</h1>

      {/* Add Category Form */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <h2 className="text-lg font-headline font-bold text-np-text mb-4">Add Category</h2>
        <form action={createCategory} className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-semibold text-np-muted uppercase mb-1">Name</label>
            <input
              type="text"
              name="name"
              required
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-np-secondary outline-none transition-colors"
              placeholder="Category name"
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-semibold text-np-muted uppercase mb-1">Slug</label>
            <input
              type="text"
              name="slug"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm font-mono focus:border-np-secondary outline-none transition-colors"
              placeholder="auto-generated-from-name"
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-semibold text-np-muted uppercase mb-1">Description</label>
            <input
              type="text"
              name="description"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-np-secondary outline-none transition-colors"
              placeholder="Optional description"
            />
          </div>
          <button
            type="submit"
            className="bg-np-secondary text-white px-6 py-2 rounded font-semibold text-sm hover:bg-red-700 transition-colors"
          >
            Add Category
          </button>
        </form>
      </div>

      {/* Categories Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-6 py-3 text-xs font-semibold text-np-muted uppercase">Name</th>
              <th className="px-6 py-3 text-xs font-semibold text-np-muted uppercase">Slug</th>
              <th className="px-6 py-3 text-xs font-semibold text-np-muted uppercase">Description</th>
              <th className="px-6 py-3 text-xs font-semibold text-np-muted uppercase">Articles</th>
              <th className="px-6 py-3 text-xs font-semibold text-np-muted uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-np-text text-sm">{category.name}</td>
                <td className="px-6 py-4 text-sm text-np-muted font-mono">{category.slug}</td>
                <td className="px-6 py-4 text-sm text-np-muted">{category.description ?? "—"}</td>
                <td className="px-6 py-4 text-sm text-np-muted">{category._count.articles}</td>
                <td className="px-6 py-4">
                  <form action={deleteCategory} className="inline">
                    <input type="hidden" name="id" value={category.id} />
                    <button
                      type="submit"
                      className="text-red-500 hover:underline text-sm font-semibold"
                    >
                      Delete
                    </button>
                  </form>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-np-muted">
                  No categories yet. Add one above!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
