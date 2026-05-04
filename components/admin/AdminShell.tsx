import Link from "next/link";
import { logoutAdmin } from "@/lib/admin-actions";

const adminLinks = [
  { href: "/admin", label: "Özet" },
  { href: "/admin/odalar", label: "Odalar" },
  { href: "/admin/icerik", label: "İçerik" },
  { href: "/admin/rezervasyonlar", label: "Rezervasyonlar" },
  { href: "/admin/mesajlar", label: "Mesajlar" }
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-container-low text-on-surface">
      <header className="border-b border-surface-container-high bg-white">
        <div className="mx-auto flex max-w-container flex-wrap items-center justify-between gap-4 px-gutter py-5">
          <Link href="/admin" className="font-heading text-xl font-bold">Koğ Suit Otel Admin</Link>
          <nav className="flex flex-wrap items-center gap-4 text-sm font-semibold text-on-surface-variant">
            {adminLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-primary">{link.label}</Link>
            ))}
            <Link href="/" className="hover:text-primary">Site</Link>
            <form action={logoutAdmin}>
              <button className="rounded-lg border border-surface-container-high px-3 py-2 hover:border-primary hover:text-primary">
                Çıkış
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-container px-gutter py-10">{children}</main>
    </div>
  );
}
