"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/odalar", label: "Odalar" },
  { href: "/galeri", label: "Galeri" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" }
];

export function Header() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/90 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-container items-center justify-between px-gutter">
        <Link href="/" className="font-heading text-xl font-bold text-slate-900">
          Koğ Suit Otel
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`label-caps pb-1 transition-colors ${
                isActive(link.href)
                  ? "border-b-2 border-primary text-primary"
                  : "text-slate-700 hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/rezervasyon"
          className="hidden rounded-lg bg-primary-container px-6 py-3 label-caps text-white transition hover:bg-primary md:inline-flex"
        >
          Rezervasyon Yap
        </Link>
        <button className="text-slate-900 md:hidden" aria-label="Menüyü aç">
          <Menu size={26} />
        </button>
      </div>
    </header>
  );
}
