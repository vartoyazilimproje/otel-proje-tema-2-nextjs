import { AdminCard, DeleteButton, SaveButton } from "@/components/admin/AdminFields";
import { AdminShell } from "@/components/admin/AdminShell";
import { ReservationNotifier } from "@/components/admin/ReservationNotifier";
import { deleteReservation, updateReservationStatus } from "@/lib/admin-actions";
import { requireAdmin } from "@/lib/auth";
import { getReservations } from "@/lib/data";

const statuses = ["Yeni", "Arandı", "Onaylandı", "İptal", "Tamamlandı"];

export default async function AdminReservationsPage() {
  await requireAdmin();
  const reservations = await getReservations();
  const latestReservationId = reservations[0]?.id ?? null;

  return (
    <AdminShell>
      <div className="mb-8">
        <p className="label-caps mb-3 text-primary">Operasyon</p>
        <h1 className="font-heading text-4xl font-semibold">Rezervasyonlar</h1>
      </div>
      <AdminCard title="Rezervasyon Talepleri">
        <ReservationNotifier initialLatestId={latestReservationId} initialCount={reservations.length} />
        <div className="grid gap-4">
          {reservations.length === 0 ? <p className="text-on-surface-variant">Henüz rezervasyon yok.</p> : null}
          {reservations.map((item) => (
            <article key={item.id} className="rounded-xl bg-surface-container-low p-5">
              <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr_220px]">
                <div>
                  <h2 className="font-heading text-xl font-semibold">{item.guest_name}</h2>
                  <p className="mt-2 text-sm text-on-surface-variant">{item.email} · {item.phone}</p>
                  <p className="mt-2 text-sm text-on-surface-variant">{item.notes}</p>
                </div>
                <div className="text-sm leading-7 text-on-surface-variant">
                  <p><strong>Oda:</strong> {item.room_title ?? "Silinmiş oda"}</p>
                  <p><strong>Tarih:</strong> {String(item.check_in)} - {String(item.check_out)}</p>
                  <p><strong>Kişi:</strong> {item.guests}</p>
                  <p><strong>Durum:</strong> {item.status}</p>
                </div>
                <div className="grid gap-3">
                  <form action={updateReservationStatus} className="grid gap-2">
                    <input type="hidden" name="id" value={item.id} />
                    <select name="status" defaultValue={item.status} className="form-field">
                      {statuses.map((status) => <option key={status}>{status}</option>)}
                    </select>
                    <SaveButton>Durumu Güncelle</SaveButton>
                  </form>
                  <form action={deleteReservation}>
                    <input type="hidden" name="id" value={item.id} />
                    <DeleteButton>Rezervasyonu Sil</DeleteButton>
                  </form>
                </div>
              </div>
            </article>
          ))}
        </div>
      </AdminCard>
    </AdminShell>
  );
}
