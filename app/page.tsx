import Link from "next/link";
import { AmenityGrid } from "@/components/AmenityGrid";
import { GalleryGrid } from "@/components/GalleryGrid";
import { QuickReservation } from "@/components/QuickReservation";
import { RoomCard } from "@/components/RoomCard";
import { SectionHeader } from "@/components/SectionHeader";
import { SiteShell } from "@/components/Shell";
import { getAmenities, getFeaturedRooms, getGallery, getSiteSettings } from "@/lib/data";

export default async function HomePage() {
  const [settings, rooms, amenities, gallery] = await Promise.all([
    getSiteSettings(),
    getFeaturedRooms(),
    getAmenities(),
    getGallery()
  ]);

  return (
    <SiteShell>
      <section className="relative min-h-[760px] overflow-hidden">
        <img src={settings.hero_image} alt={settings.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/35 to-black/10" />
        <div className="relative mx-auto grid min-h-[760px] max-w-container items-center gap-10 px-gutter py-20 lg:grid-cols-[1fr_460px]">
          <div className="max-w-2xl text-white">
            <p className="label-caps mb-5 text-primary-container">Varto’da Refined Hospitality</p>
            <h1 className="font-heading text-5xl font-bold leading-tight md:text-6xl">{settings.slogan}</h1>
            <p className="mt-6 text-lg leading-8 text-white/85">{settings.short_description}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/odalar" className="rounded-lg bg-primary-container px-7 py-4 font-semibold text-white transition hover:bg-primary">
                Odaları İncele
              </Link>
              <Link href="/iletisim" className="rounded-lg border border-white/70 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-secondary">
                İletişime Geç
              </Link>
            </div>
          </div>
          <QuickReservation rooms={rooms} />
        </div>
      </section>

      <section className="bg-surface-container-low py-xl">
        <div className="mx-auto max-w-container px-gutter">
          <SectionHeader
            eyebrow="Ayrıcalıklarımız"
            title="Sakin, düzenli ve güven veren konaklama deneyimi"
            description="Stitch tasarımındaki geniş boşluk, yumuşak kart ve altın vurgu dilini koruyarak otelin temel hizmetlerini öne çıkarıyoruz."
          />
          <AmenityGrid amenities={amenities} />
        </div>
      </section>

      <section className="py-xl">
        <div className="mx-auto max-w-container px-gutter">
          <SectionHeader eyebrow="Konaklama" title="Odalarımız" href="/odalar" action="Tüm Odalar" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {rooms.map((room) => (
              <RoomCard room={room} key={room.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low py-xl">
        <div className="mx-auto max-w-container px-gutter">
          <SectionHeader eyebrow="Galeri" title="Otelin sessiz premium atmosferi" href="/galeri" action="Galeriyi Aç" />
          <GalleryGrid images={gallery.slice(0, 6)} />
        </div>
      </section>
    </SiteShell>
  );
}
