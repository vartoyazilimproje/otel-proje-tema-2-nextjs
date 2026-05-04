"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { SiteSettings } from "@/lib/types";

const quickLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/odalar", label: "Odalar" },
  { href: "/galeri", label: "Galeri" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" }
];

export function Footer({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <footer className="border-t border-slate-800 bg-slate-950 pt-16 pb-8 text-white">
      <div className="mx-auto grid max-w-container gap-12 px-gutter md:grid-cols-4">
        <div>
          <h2 className="font-heading text-2xl font-bold">{settings.name}</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-gray-400">Refined Hospitality in Varto.</p>
        </div>
        <div>
          <h3 className="label-caps text-white">Hızlı Bağlantılar</h3>
          <div className="mt-4 grid gap-3 text-sm text-gray-400">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-primary-container ${isActive(link.href) ? "text-white" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="label-caps text-white">Yasal</h3>
          <div className="mt-4 grid gap-3 text-sm text-gray-400">
            <Link href="/kvkk" className="transition-colors hover:text-primary-container">
              KVKK
            </Link>
            <Link href="/gizlilik" className="transition-colors hover:text-primary-container">
              Gizlilik Sözleşmesi
            </Link>
          </div>
        </div>
        <div>
          <h3 className="label-caps text-white">İletişim</h3>
          <div className="mt-4 grid gap-2 text-sm leading-6 text-gray-400">
            <span>{settings.address}</span>
            <a href={`tel:${settings.phone}`} className="transition-colors hover:text-primary-container">
              {settings.phone}
            </a>
            <a href={`mailto:${settings.email}`} className="transition-colors hover:text-primary-container">
              {settings.email}
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-container border-t border-slate-800 px-gutter pt-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Koğ Suit Otel. Refined Hospitality in Varto.
      </div>
    </footer>
  );
}
