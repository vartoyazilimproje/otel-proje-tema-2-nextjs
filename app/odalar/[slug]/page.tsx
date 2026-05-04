import Link from "next/link";
import { notFound } from "next/navigation";
import { BedDouble, CalendarCheck, Maximize2, Users } from "lucide-react";
import { formatPrice } from "@/components/RoomCard";
import { SiteShell } from "@/components/Shell";
import { getRoomBySlug, getRoomImages } from "@/lib/data";

export default async function RoomDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = await getRoomBySlug(slug);
  if (!room) notFound();
  const images = await getRoomImages(room.id);
  const gallery = images.length ? images : [{ id: 0, room_id: room.id, url: room.hero_image, alt: room.title, sort_order: 1 }];

  return (
    <SiteShell>
      <section className="mx-auto max-w-container px-gutter py-xl">
        <p className="label-caps mb-4 text-primary">{room.type}</p>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h1 className="font-heading text-5xl font-bold leading-tight">{room.title}</h1>
            <p className="mt-5 text-lg leading-8 text-on-surface-variant">{room.long_description}</p>
          </div>
          <div className="ambient-card h-fit p-6">
            <h2 className="font-heading text-2xl font-semibold">Detaylar</h2>
            <div className="mt-5 grid gap-4 text-sm text-on-surface-variant">
              <span className="flex items-center gap-3"><Users size={18} /> {room.capacity} kişi</span>
              <span className="flex items-center gap-3"><Maximize2 size={18} /> {room.size_m2} m²</span>
              <span className="flex items-center gap-3"><BedDouble size={18} /> {room.bed_type}</span>
              <span className="font-heading text-3xl font-semibold text-on-surface">{formatPrice(room.price_per_night)}</span>
            </div>
            <Link
              href={`/rezervasyon?oda=${room.slug}`}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary-container px-6 py-4 font-semibold text-white transition hover:bg-primary"
            >
              <CalendarCheck size={18} />
              Rezervasyon Oluştur
            </Link>
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {gallery.map((image, index) => (
            <figure key={image.id} className={`overflow-hidden rounded-xl bg-surface-container shadow-ambient ${index === 0 ? "md:col-span-2 md:row-span-2" : ""}`}>
              <img src={image.url} alt={image.alt} className="h-full min-h-[280px] w-full object-cover" />
            </figure>
          ))}
        </div>
        <section className="mt-xl grid gap-6 md:grid-cols-3">
          {["Sessiz ve ferah oda planı", "Yüksek hızlı internet", "Günlük temizlik ve hijyen"].map((item) => (
            <div key={item} className="ambient-card p-6">
              <h3 className="font-heading text-xl font-semibold">{item}</h3>
              <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                Konaklama sürecinde konforu artıran sade, işlevsel ve güven veren detaylar.
              </p>
            </div>
          ))}
        </section>
      </section>
    </SiteShell>
  );
}
