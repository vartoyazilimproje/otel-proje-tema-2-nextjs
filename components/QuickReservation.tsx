import type { Room } from "@/lib/types";

export function QuickReservation({ rooms }: { rooms: Room[] }) {
  return (
    <form action="/rezervasyon" className="rounded-xl bg-surface-container-lowest p-6 shadow-ambient">
      <h3 className="mb-md font-heading text-2xl font-semibold text-on-surface">Hızlı Rezervasyon</h3>
      <div className="grid gap-sm md:grid-cols-2">
        <label className="grid gap-xs label-caps text-on-surface-variant">
          Giriş Tarihi
          <input name="giris" type="date" className="form-field text-sm normal-case" />
        </label>
        <label className="grid gap-xs label-caps text-on-surface-variant">
          Çıkış Tarihi
          <input name="cikis" type="date" className="form-field text-sm normal-case" />
        </label>
      </div>
      <label className="mt-sm grid gap-xs label-caps text-on-surface-variant">
        Kişi Sayısı
        <select name="kisi" className="form-field text-sm normal-case" defaultValue="1">
          <option value="1">1 Yetişkin</option>
          <option value="2">2 Yetişkin</option>
          <option value="3">2 Yetişkin, 1 Çocuk</option>
          <option value="4">3 Yetişkin</option>
        </select>
      </label>
      <label className="mt-sm grid gap-xs label-caps text-on-surface-variant">
        Oda Türü
        <select name="oda" className="form-field text-sm normal-case">
          {rooms.map((room) => (
            <option value={room.slug} key={room.id}>
              {room.title}
            </option>
          ))}
        </select>
      </label>
      <button className="mt-md w-full rounded-lg bg-primary-container px-6 py-3 label-caps text-white transition hover:bg-primary">
        Müsaitlik Kontrol Et
      </button>
    </form>
  );
}
