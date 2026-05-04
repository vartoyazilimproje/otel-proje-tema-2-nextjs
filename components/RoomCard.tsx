import Link from "next/link";
import { Users } from "lucide-react";
import type { Room } from "@/lib/types";

export function formatPrice(value: string | number) {
  return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(
    Number(value)
  );
}

function getRoomFeatures(room: Room) {
  if (room.slug.includes("aile")) return ["Bağlantılı Odalar", "Geniş Alan", "Çift Banyo"];
  if (room.slug.includes("premium")) return ["Panoramik Manzara", "Jakuzi", "Özel Servis"];
  if (room.slug.includes("suit")) return ["Wi-Fi", "Oturma Alanı", "Minibar"];
  return ["Wi-Fi", "Klima", "TV"];
}

export function RoomCard({ room, horizontal = false }: { room: Room; horizontal?: boolean }) {
  const features = getRoomFeatures(room);

  if (!horizontal) {
    return (
      <article className="overflow-hidden rounded-xl bg-surface-container-lowest shadow-ambient">
        <Link href={`/odalar/${room.slug}`} className="block h-40 overflow-hidden bg-surface-container">
          <img src={room.hero_image} alt={room.title} className="h-full w-full object-cover transition duration-700 hover:scale-105" />
        </Link>
        <div className="p-5">
          <h3 className="font-heading text-xl font-semibold text-on-surface">{room.title}</h3>
          <p className="mt-2 min-h-10 text-sm leading-6 text-on-surface-variant">{room.description}</p>
          <Link
            href={`/odalar/${room.slug}`}
            className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-secondary px-4 py-2 label-caps text-secondary transition hover:bg-surface-container"
          >
            Detaylar
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-surface-container-lowest shadow-ambient">
      <Link href={`/odalar/${room.slug}`} className="block h-64 overflow-hidden bg-surface-container">
        <img src={room.hero_image} alt={room.title} className="h-full w-full object-cover transition duration-700 hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col gap-md p-lg">
        <div>
          <h2 className="font-heading text-3xl font-semibold leading-tight text-on-surface">{room.title}</h2>
          <p className="mt-2 flex items-center gap-xs text-on-surface-variant">
            <Users size={18} />
            Kapasite: {room.capacity} kişi
          </p>
        </div>
        <div className="flex flex-wrap gap-sm">
          {features.map((feature) => (
            <span key={feature} className="rounded-full bg-surface-container px-sm py-xs label-caps text-on-surface-variant">
              {feature}
            </span>
          ))}
        </div>
        <div className="mt-auto grid gap-md border-t border-surface-container-highest pt-sm sm:grid-cols-2">
          <Link
            href={`/odalar/${room.slug}`}
            className="inline-flex items-center justify-center rounded-lg border-[1.5px] border-secondary px-5 py-3 label-caps text-secondary transition hover:bg-surface-container"
          >
            Detayları Gör
          </Link>
          <Link
            href={`/rezervasyon?oda=${room.slug}`}
            className="inline-flex items-center justify-center rounded-lg bg-primary-container px-5 py-3 label-caps text-white transition hover:bg-primary"
          >
            Rezervasyon Yap
          </Link>
        </div>
      </div>
    </article>
  );
}
