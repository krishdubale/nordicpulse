import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.isAdmin !== true) {
    redirect("/");
  }

  return (
    <div className="min-h-screen flex">
      {/* Dark Sidebar */}
      <aside className="w-64 bg-np-primary text-white flex flex-col">
        <div className="p-6 border-b border-white/10">
          <h2 className="font-headline text-xl font-bold tracking-wide">Nordic Pulse</h2>
          <p className="text-xs text-white/50 mt-1">Admin Panel</p>
        </div>

        <nav className="flex-1 flex flex-col gap-1 p-4">
          <Link
            href="/admin/dashboard"
            className="px-4 py-2.5 rounded text-sm font-semibold hover:bg-white/10 transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/admin/articles"
            className="px-4 py-2.5 rounded text-sm font-semibold hover:bg-white/10 transition-colors"
          >
            Articles
          </Link>
          <Link
            href="/admin/categories"
            className="px-4 py-2.5 rounded text-sm font-semibold hover:bg-white/10 transition-colors"
          >
            Categories
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <p className="text-xs text-white/40 mb-1">Logged in as</p>
          <p className="text-sm font-semibold truncate">{session.user.email}</p>
          
          <div className="flex flex-col gap-2 mt-4">
            <Link
              href="/"
              className="block text-xs text-np-secondary hover:text-white transition-colors font-semibold"
            >
              &larr; Tilbake til forsiden
            </Link>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white/10 hover:bg-white/20 text-center py-2 rounded text-xs font-semibold text-white transition-colors"
            >
              Vis nettsted ↗
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-50 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
