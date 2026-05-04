import { ArrowRight, Bed, CalendarDays, Lock, Users } from "lucide-react";
import { createReservation } from "@/lib/site-actions";
import type { Room } from "@/lib/types";
import { formatPrice } from "./RoomCard";

export function ReservationForm({ rooms, selectedRoom }: { rooms: Room[]; selectedRoom?: Room }) {
  const room = selectedRoom ?? rooms[0];
  const estimatedTotal = room ? Number(room.price_per_night) * 2 : 0;

  return (
    <form action={createReservation} className="grid gap-lg lg:grid-cols-12">
      <div className="space-y-lg lg:col-span-8">
        <section className="rounded-xl border border-surface-container bg-surface-container-lowest p-lg shadow-sm">
          <h2 className="mb-md border-b border-surface-container-high pb-sm font-heading text-3xl font-semibold text-on-surface">
            Kişisel Bilgiler
          </h2>
          <div className="grid gap-md md:grid-cols-2">
            <label className="grid gap-xs label-caps text-on-surface-variant">
              Ad
              <input name="first_name" className="form-field text-base normal-case" placeholder="Adınız" required />
            </label>
            <label className="grid gap-xs label-caps text-on-surface-variant">
              Soyad
              <input name="last_name" className="form-field text-base normal-case" placeholder="Soyadınız" required />
            </label>
            <label className="grid gap-xs label-caps text-on-surface-variant">
              Telefon Numarası
              <input name="phone" type="tel" className="form-field text-base normal-case" placeholder="+90 (___) ___ __ __" required />
            </label>
            <label className="grid gap-xs label-caps text-on-surface-variant">
              E-posta Adresi
              <input name="email" type="email" className="form-field text-base normal-case" placeholder="ornek@email.com" required />
            </label>
          </div>
        </section>

        <section className="rounded-xl border border-surface-container bg-surface-container-lowest p-lg shadow-sm">
          <h2 className="mb-md border-b border-surface-container-high pb-sm font-heading text-3xl font-semibold text-on-surface">
            Konaklama Detayları
          </h2>
          <div className="mb-md grid gap-md md:grid-cols-2">
            <label className="grid gap-xs label-caps text-on-surface-variant">
              Giriş Tarihi
              <span className="relative">
                <CalendarDays className="pointer-events-none absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
                <input name="check_in" type="date" className="form-field !pl-lg text-base normal-case" required />
              </span>
            </label>
            <label className="grid gap-xs label-caps text-on-surface-variant">
              Çıkış Tarihi
              <span className="relative">
                <CalendarDays className="pointer-events-none absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
                <input name="check_out" type="date" className="form-field !pl-lg text-base normal-case" required />
              </span>
            </label>
          </div>

          <div className="mb-md grid gap-md md:grid-cols-2">
            <label className="grid gap-xs label-caps text-on-surface-variant">
              Kişi Sayısı
              <span className="relative">
                <Users className="pointer-events-none absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
                <select name="guests" className="form-field !pl-lg text-base normal-case" defaultValue="2" required>
                  <option value="1">1 Yetişkin</option>
                  <option value="2">2 Yetişkin</option>
                  <option value="3">2 Yetişkin, 1 Çocuk</option>
                  <option value="4">3 Yetişkin</option>
                </select>
              </span>
            </label>
            <label className="grid gap-xs label-caps text-on-surface-variant">
              Oda Seçimi
              <span className="relative">
                <Bed className="pointer-events-none absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
                <select name="room_id" className="form-field !pl-lg text-base normal-case" defaultValue={room?.id} required>
                  {rooms.map((item) => (
                    <option value={item.id} key={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </span>
            </label>
          </div>

          <label className="grid gap-xs label-caps text-on-surface-variant">
            Özel İstekler (Opsiyonel)
            <textarea
              name="notes"
              rows={4}
              className="form-field resize-none text-base normal-case"
              placeholder="Belirtmek istediğiniz özel bir durum var mı?"
            />
          </label>
        </section>
      </div>

      <aside className="lg:col-span-4">
        <section className="sticky top-md overflow-hidden rounded-xl border border-surface-container bg-surface-container-lowest shadow-ambient">
          {room ? (
            <div className="relative h-32 bg-surface-container-highest">
              <img src={room.hero_image} alt={room.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
              <div className="absolute bottom-sm left-sm text-white">
                <span className="mb-xs block label-caps opacity-90">Seçili Kategori</span>
                <span className="font-heading text-2xl font-semibold">{room.title}</span>
              </div>
            </div>
          ) : null}
          <div className="p-lg">
            <h3 className="mb-md border-b border-surface-container-high pb-sm font-heading text-3xl font-semibold text-on-surface">
              Özet
            </h3>
            <div className="mb-lg space-y-sm">
              <div className="flex justify-between gap-md">
                <span className="text-on-surface-variant">Tarihler</span>
                <span className="text-right font-semibold text-on-surface">
                  Giriş - Çıkış
                  <br />
                  <span className="label-caps font-normal text-secondary">2 Gece</span>
                </span>
              </div>
              <div className="flex justify-between gap-md">
                <span className="text-on-surface-variant">Kişi Sayısı</span>
                <span className="font-semibold text-on-surface">2 Yetişkin</span>
              </div>
            </div>
            <div className="mb-md border-t border-surface-container-high pt-sm">
              <span className="mb-xs block label-caps text-on-surface-variant">Tahmini Toplam Tutar</span>
              <div className="font-heading text-4xl font-semibold text-primary">{formatPrice(estimatedTotal)}</div>
              <span className="text-sm text-on-surface-variant">Vergiler ve ücretler dahildir.</span>
            </div>
            <button className="inline-flex w-full items-center justify-center gap-xs rounded-lg bg-primary-container px-md py-sm label-caps text-white shadow-sm transition hover:bg-primary">
              Bilgileri Onayla
              <ArrowRight size={18} />
            </button>
            <p className="mt-sm flex items-center justify-center gap-xs label-caps text-secondary">
              <Lock size={14} />
              Bu aşamada ödeme alınmaz
            </p>
          </div>
        </section>
      </aside>
    </form>
  );
}
