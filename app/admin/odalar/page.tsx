import { AdminCard, Checkbox, DeleteButton, Field, SaveButton, TextArea } from "@/components/admin/AdminFields";
import { AdminShell } from "@/components/admin/AdminShell";
import { addRoomImage, deleteRoom, deleteRoomImage, saveRoom } from "@/lib/admin-actions";
import { requireAdmin } from "@/lib/auth";
import { getRoomImages, getRooms } from "@/lib/data";

export default async function AdminRoomsPage() {
  await requireAdmin();
  const rooms = await getRooms({ includeInactive: true });
  const imageMap = new Map<number, Awaited<ReturnType<typeof getRoomImages>>>();
  for (const room of rooms) {
    imageMap.set(room.id, await getRoomImages(room.id));
  }

  return (
    <AdminShell>
      <div className="mb-8">
        <p className="label-caps mb-3 text-primary">CRUD</p>
        <h1 className="font-heading text-4xl font-semibold">Odalar</h1>
      </div>

      <AdminCard title="Yeni Oda Ekle">
        <form action={saveRoom} className="grid gap-4 md:grid-cols-2">
          <Field label="Slug" name="slug" required />
          <Field label="Başlık" name="title" required />
          <Field label="Tür" name="type" required />
          <Field label="Fiyat" name="price_per_night" type="number" required />
          <Field label="Kapasite" name="capacity" type="number" defaultValue={2} />
          <Field label="Metrekare" name="size_m2" type="number" defaultValue={24} />
          <Field label="Yatak Tipi" name="bed_type" />
          <Field label="Sıra" name="sort_order" type="number" defaultValue={100} />
          <div className="md:col-span-2"><Field label="Ana Görsel URL" name="hero_image" required /></div>
          <div className="md:col-span-2"><TextArea label="Kısa Açıklama" name="description" rows={3} /></div>
          <div className="md:col-span-2"><TextArea label="Detay Açıklama" name="long_description" rows={5} /></div>
          <Checkbox label="Öne çıkan" name="featured" defaultChecked />
          <Checkbox label="Aktif" name="active" defaultChecked />
          <div className="md:col-span-2"><SaveButton>Oda Oluştur</SaveButton></div>
        </form>
      </AdminCard>

      <div className="mt-8 grid gap-6">
        {rooms.map((room) => (
          <AdminCard key={room.id} title={room.title}>
            <form action={saveRoom} className="grid gap-4 md:grid-cols-2">
              <input type="hidden" name="id" value={room.id} />
              <Field label="Slug" name="slug" defaultValue={room.slug} required />
              <Field label="Başlık" name="title" defaultValue={room.title} required />
              <Field label="Tür" name="type" defaultValue={room.type} required />
              <Field label="Fiyat" name="price_per_night" type="number" defaultValue={room.price_per_night} required />
              <Field label="Kapasite" name="capacity" type="number" defaultValue={room.capacity} />
              <Field label="Metrekare" name="size_m2" type="number" defaultValue={room.size_m2} />
              <Field label="Yatak Tipi" name="bed_type" defaultValue={room.bed_type} />
              <Field label="Sıra" name="sort_order" type="number" defaultValue={room.sort_order} />
              <div className="md:col-span-2"><Field label="Ana Görsel URL" name="hero_image" defaultValue={room.hero_image} required /></div>
              <div className="md:col-span-2"><TextArea label="Kısa Açıklama" name="description" defaultValue={room.description} rows={3} /></div>
              <div className="md:col-span-2"><TextArea label="Detay Açıklama" name="long_description" defaultValue={room.long_description} rows={5} /></div>
              <Checkbox label="Öne çıkan" name="featured" defaultChecked={room.featured} />
              <Checkbox label="Aktif" name="active" defaultChecked={room.active} />
              <div className="flex gap-3 md:col-span-2">
                <SaveButton />
              </div>
            </form>

            <form action={deleteRoom} className="mt-4">
              <input type="hidden" name="id" value={room.id} />
              <DeleteButton>Odayı Sil</DeleteButton>
            </form>

            <div className="mt-8 border-t border-surface-container-high pt-6">
              <h3 className="mb-4 font-heading text-xl font-semibold">Oda Görselleri</h3>
              <div className="grid gap-3">
                {(imageMap.get(room.id) ?? []).map((image) => (
                  <div key={image.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-surface-container-low p-3 text-sm">
                    <span className="min-w-0 truncate">{image.alt} - {image.url}</span>
                    <form action={deleteRoomImage}>
                      <input type="hidden" name="id" value={image.id} />
                      <DeleteButton>Görseli Sil</DeleteButton>
                    </form>
                  </div>
                ))}
              </div>
              <form action={addRoomImage} className="mt-4 grid gap-3 md:grid-cols-[1fr_1fr_120px_auto]">
                <input type="hidden" name="room_id" value={room.id} />
                <Field label="Görsel URL" name="url" required />
                <Field label="Alt Metin" name="alt" required />
                <Field label="Sıra" name="sort_order" type="number" defaultValue={100} />
                <div className="self-end"><SaveButton>Ekle</SaveButton></div>
              </form>
            </div>
          </AdminCard>
        ))}
      </div>
    </AdminShell>
  );
}
