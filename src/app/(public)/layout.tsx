import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
}

interface SessionUser {
  name?: string | null;
  email?: string | null;
  isAdmin?: boolean;
}

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  const user = session?.user as SessionUser | undefined;
  const isAdmin = user?.isAdmin === true;

  const categories: CategoryItem[] = await prisma.category.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, slug: true },
  });

  return (
    <div className="min-h-screen bg-np-bg font-body text-np-text flex flex-col relative">
      {/* VG.no-style header: clean white with red accent border */}
      <header className="sticky top-0 z-[100] w-full bg-white/95 backdrop-blur-md border-b-4 border-np-secondary shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <Link
            href="/"
            className="font-headline text-3xl font-bold text-np-primary tracking-tight"
          >
            Nordic Pulse
          </Link>

          <nav className="flex flex-wrap items-center gap-6 text-sm font-semibold uppercase tracking-wide">
            <Link href="/" className="hover:text-np-secondary transition-colors">
              Hjem
            </Link>

            {/* Categories dropdown */}
            <div className="group relative">
              <span className="cursor-pointer hover:text-np-secondary transition-colors select-none">
                Kategorier
              </span>
              <div className="absolute hidden group-hover:flex flex-col bg-np-card border border-gray-200 shadow-lg top-full left-0 z-50 w-52 py-1 mt-1">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/kategori/${cat.slug}`}
                    className="px-4 py-2 text-sm normal-case hover:bg-gray-50 hover:text-np-secondary transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
                {categories.length === 0 && (
                  <span className="px-4 py-2 text-sm normal-case text-np-muted">
                    Ingen kategorier
                  </span>
                )}
              </div>
            </div>

            <Link href="/om-oss" className="hover:text-np-secondary transition-colors">
              Om Oss
            </Link>
            <Link href="/kontakt" className="hover:text-np-secondary transition-colors">
              Kontakt
            </Link>

            {/* Auth section */}
            <div className="border-l border-gray-300 pl-6 flex items-center gap-4">
              {session?.user ? (
                <div className="flex items-center gap-4">
                  <span className="text-xs text-np-muted font-normal lowercase hidden sm:inline-block">
                    {session.user.email}
                  </span>
                  {isAdmin && (
                    <Link
                      href="/admin/dashboard"
                      className="bg-np-secondary text-white px-4 py-2 text-xs font-bold uppercase hover:bg-red-700 transition-colors"
                    >
                      Publiser nyhet
                    </Link>
                  )}
                  <Link
                    href="/api/auth/signout"
                    className="text-xs text-np-muted hover:text-np-text transition-colors"
                  >
                    Logg ut
                  </Link>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="bg-np-primary text-white px-4 py-2 text-xs font-bold uppercase hover:bg-np-accent transition-colors"
                >
                  Logg inn
                </Link>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* Page content */}
      <div className="flex-grow">{children}</div>

      {/* 4-column footer */}
      <footer className="bg-np-primary text-white mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <h3 className="font-headline text-lg font-bold mb-4">Om Nordic Pulse</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Nordic Pulse er en uavhengig norsk nyhetskilde som dekker politikk,
              økonomi, teknologi, kultur og sport med grundig og balansert journalistikk.
            </p>
          </div>

          {/* Category links */}
          <div>
            <h3 className="font-headline text-lg font-bold mb-4">Kategorier</h3>
            <ul className="flex flex-col gap-2">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/kategori/${cat.slug}`}
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-headline text-lg font-bold mb-4">Kontakt</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-300">
              <li>redaksjonen@nordicpulse.no</li>
              <li>+47 22 00 00 00</li>
              <li>Akersgata 55, 0180 Oslo</li>
            </ul>
          </div>

          {/* Links & legal */}
          <div>
            <h3 className="font-headline text-lg font-bold mb-4">Lenker</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-300">
              <li>
                <Link href="/om-oss" className="hover:text-white transition-colors">
                  Om Oss
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="hover:text-white transition-colors">
                  Kontakt Oss
                </Link>
              </li>
              <li>
                <Link href="/personvern" className="hover:text-white transition-colors">
                  Personvernpolicy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 py-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Nordic Pulse Media AS. Alle rettigheter reservert.
        </div>
      </footer>
    </div>
  );
}
