import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { SiteShell } from "@/components/Shell";
import { getReservation } from "@/lib/data";

export default async function ReservationConfirmPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  const reservation = id ? await getReservation(Number(id)) : null;

  return (
    <SiteShell>
      <section className="mx-auto max-w-2xl px-gutter py-xl text-center">
        <div className="ambient-card p-8 md:p-12">
          <CheckCircle2 className="mx-auto text-primary" size={56} />
          <h1 className="mt-6 font-heading text-3xl font-semibold">Ön Rezervasyonunuz Oluşturuldu</h1>
          <p className="mt-4 leading-7 text-on-surface-variant">
            {reservation
              ? `${reservation.guest_name}, ${reservation.room_title ?? "seçili oda"} için talebiniz alındı.`
              : "Rezervasyon talebiniz alındı."}{" "}
            Ekibimiz ödeme ve onay bilgisi için sizinle iletişime geçecektir.
          </p>
          <Link href="/" className="mt-8 inline-flex rounded-lg bg-primary-container px-6 py-4 font-semibold text-white hover:bg-primary">
            Ana Sayfaya Dön
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
