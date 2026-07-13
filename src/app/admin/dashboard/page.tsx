import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { format } from "date-fns";

interface RecentArticle {
  id: string;
  headline: string;
  status: string;
  createdAt: Date;
  category: {
    name: string;
  };
}

export default async function AdminDashboard() {
  const [totalCount, publishedCount, draftCount, scheduledCount] = await Promise.all([
    prisma.article.count(),
    prisma.article.count({ where: { status: "published" } }),
    prisma.article.count({ where: { status: "draft" } }),
    prisma.article.count({ where: { status: "scheduled" } }),
  ]);

  const recentArticles: RecentArticle[] = await prisma.article.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      headline: true,
      status: true,
      createdAt: true,
      category: { select: { name: true } },
    },
  });

  const stats = [
    { label: "Total Articles", value: totalCount, color: "text-np-primary" },
    { label: "Published", value: publishedCount, color: "text-green-600" },
    { label: "Drafts", value: draftCount, color: "text-yellow-600" },
    { label: "Scheduled", value: scheduledCount, color: "text-blue-600" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-headline font-bold text-np-text mb-8">Dashboard</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white border border-gray-200 rounded-lg p-6">
            <p className="text-sm font-semibold text-np-muted uppercase tracking-wide">{stat.label}</p>
            <p className={`text-4xl font-bold mt-2 ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex gap-4 mb-8">
        <Link
          href="/admin/articles/new"
          className="bg-np-secondary text-white px-6 py-2.5 rounded font-semibold text-sm hover:bg-red-700 transition-colors"
        >
          Create New Article
        </Link>
        <Link
          href="/admin/categories"
          className="bg-np-primary text-white px-6 py-2.5 rounded font-semibold text-sm hover:bg-np-accent transition-colors"
        >
          Manage Categories
        </Link>
      </div>

      {/* Recent Articles */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-headline font-bold text-np-text">Recent Articles</h2>
        </div>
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
            {recentArticles.map((article) => (
              <tr key={article.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-np-text text-sm">{article.headline}</td>
                <td className="px-6 py-4 text-sm text-np-muted">{article.category.name}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={article.status} />
                </td>
                <td className="px-6 py-4 text-sm text-np-muted">
                  {format(new Date(article.createdAt), "MMM d, yyyy")}
                </td>
                <td className="px-6 py-4">
                  <Link
                    href={`/admin/articles/${article.id}/edit`}
                    className="text-np-secondary hover:underline text-sm font-semibold"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {recentArticles.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-np-muted">
                  No articles yet. Create your first one!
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
