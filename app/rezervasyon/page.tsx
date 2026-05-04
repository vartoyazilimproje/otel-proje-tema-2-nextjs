import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { ReservationForm } from "@/components/ReservationForm";
import { getRooms, getSiteSettings } from "@/lib/data";

export default async function ReservationPage({ searchParams }: { searchParams: Promise<{ oda?: string }> }) {
  const [{ oda }, rooms, settings] = await Promise.all([searchParams, getRooms(), getSiteSettings()]);
  const selectedRoom = rooms.find((room) => room.slug === oda) ?? rooms[0];

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <header className="w-full border-b border-surface-container-high bg-surface-container-lowest">
        <div className="mx-auto flex h-20 max-w-container items-center justify-between px-gutter">
          <Link href="/odalar" className="group inline-flex items-center gap-sm">
            <ArrowLeft className="text-secondary transition group-hover:text-primary" size={24} />
            <span className="label-caps text-secondary transition group-hover:text-primary">Geri Dön</span>
          </Link>
          <Link href="/" className="font-heading text-3xl font-semibold text-on-surface">
            {settings.name}
          </Link>
          <span className="w-20" aria-hidden />
        </div>
      </header>

      <main className="mx-auto w-full max-w-container px-gutter py-xl">
        <div className="mb-lg">
          <h1 className="mb-sm font-heading text-5xl font-bold leading-tight text-on-surface md:text-6xl">Rezervasyon Oluştur</h1>
          <p className="flex items-center gap-sm text-lg leading-8 text-primary">
            <CheckCircle2 size={24} />
            Şu an hiçbir ücret ödemeden odanızı ayırtın.
          </p>
        </div>
        <ReservationForm rooms={rooms} selectedRoom={selectedRoom} />
      </main>
    </div>
  );
}
