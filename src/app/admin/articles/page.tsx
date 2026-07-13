import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { format } from "date-fns";
import { deleteArticle } from "./actions";

interface ArticlesPageProps {
  searchParams: Promise<{ status?: string }>;
}

interface ArticleWithCategory {
  id: string;
  headline: string;
  status: string;
  createdAt: Date;
  category: {
    name: string;
  };
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const params = await searchParams;
  const statusFilter = params.status;

  const where = statusFilter && statusFilter !== "all"
    ? { status: statusFilter }
    : {};

  const articles: ArticleWithCategory[] = await prisma.article.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: { category: { select: { name: true } } },
  });

  const tabs = [
    { label: "All", value: "all" },
    { label: "Published", value: "published" },
    { label: "Drafts", value: "draft" },
    { label: "Scheduled", value: "scheduled" },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-headline font-bold text-np-text">Articles</h1>
        <Link
          href="/admin/articles/new"
          className="bg-np-secondary text-white px-6 py-2.5 rounded font-semibold text-sm hover:bg-red-700 transition-colors"
        >
          New Article
        </Link>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex gap-1 mb-6 bg-white border border-gray-200 rounded-lg p-1 w-fit">
        {tabs.map((tab) => {
          const isActive = (statusFilter ?? "all") === tab.value;
          return (
            <Link
              key={tab.value}
              href={`/admin/articles?status=${tab.value}`}
              className={`px-4 py-2 rounded text-sm font-semibold transition-colors ${
                isActive
                  ? "bg-np-primary text-white"
                  : "text-np-muted hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {/* Articles Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-6 py-3 text-xs font-semibold text-np-muted uppercase">Headline</th>
              <th className="px-6 py-3 text-xs font-semibold text-np-muted uppercase">Category</th>
              <th className="px-6 py-3 text-xs font-semibold text-np-muted uppercase">Status</th>
              <th className="px-6 py-3 text-xs font-semibold text-np-muted uppercase">Date</th>
              <th className="px-6 py-3 text-xs font-semibold text-np-muted uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article) => (
              <tr key={article.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-np-text text-sm max-w-xs truncate">
                  {article.headline}
                </td>
                <td className="px-6 py-4 text-sm text-np-muted">{article.category.name}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={article.status} />
                </td>
                <td className="px-6 py-4 text-sm text-np-muted">
                  {format(new Date(article.createdAt), "MMM d, yyyy")}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/admin/articles/${article.id}/edit`}
                      className="text-np-secondary hover:underline text-sm font-semibold"
                    >
                      Edit
                    </Link>
                    <form action={deleteArticle}>
                      <input type="hidden" name="id" value={article.id} />
                      <button
                        type="submit"
                        className="text-red-500 hover:underline text-sm font-semibold"
                      >
                        Delete
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {articles.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-np-muted">
                  No articles found. Create one!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    published: "bg-green-100 text-green-800",
    draft: "bg-yellow-100 text-yellow-800",
    scheduled: "bg-blue-100 text-blue-800",
  };

  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${styles[status] ?? "bg-gray-100 text-gray-800"}`}>
      {status}
    </span>
  );
}
