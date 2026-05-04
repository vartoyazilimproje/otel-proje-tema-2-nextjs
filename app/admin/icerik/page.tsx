import { AdminCard, Checkbox, DeleteButton, Field, SaveButton, TextArea } from "@/components/admin/AdminFields";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  deleteAmenity,
  deleteFaq,
  deleteGalleryImage,
  saveAmenity,
  saveFaq,
  saveGalleryImage,
  saveSiteSettings
} from "@/lib/admin-actions";
import { requireAdmin } from "@/lib/auth";
import { getAmenities, getFaqs, getGallery, getSiteSettings } from "@/lib/data";

export default async function AdminContentPage() {
  await requireAdmin();
  const [settings, amenities, gallery, faqs] = await Promise.all([
    getSiteSettings(),
    getAmenities({ includeInactive: true }),
    getGallery({ includeInactive: true }),
    getFaqs({ includeInactive: true })
  ]);

  return (
    <AdminShell>
      <div className="mb-8">
        <p className="label-caps mb-3 text-primary">CRUD</p>
        <h1 className="font-heading text-4xl font-semibold">İçerik Yönetimi</h1>
      </div>

      <div className="grid gap-8">
        <AdminCard title="Site Ayarları">
          <form action={saveSiteSettings} className="grid gap-4 md:grid-cols-2">
            <Field label="Otel Adı" name="name" defaultValue={settings.name} required />
            <Field label="Slogan" name="slogan" defaultValue={settings.slogan} required />
            <Field label="Telefon" name="phone" defaultValue={settings.phone} />
            <Field label="WhatsApp" name="whatsapp" defaultValue={settings.whatsapp} />
            <Field label="E-posta" name="email" defaultValue={settings.email} />
            <Field label="Adres" name="address" defaultValue={settings.address} />
            <Field label="Harita Metni / Embed" name="map_embed" defaultValue={settings.map_embed} />
            <Field label="Hero Görsel URL" name="hero_image" defaultValue={settings.hero_image} />
            <div className="md:col-span-2"><TextArea label="Kısa Açıklama" name="short_description" defaultValue={settings.short_description} /></div>
            <Field label="Hakkımızda Başlığı" name="about_title" defaultValue={settings.about_title} />
            <div className="md:col-span-2"><TextArea label="Hakkımızda Metni" name="about_body" defaultValue={settings.about_body} rows={5} /></div>
            <div className="md:col-span-2"><SaveButton /></div>
          </form>
        </AdminCard>

        <AdminCard title="Ayrıcalıklar">
          <form action={saveAmenity} className="mb-6 grid gap-3 md:grid-cols-[1fr_1fr_150px_100px_auto]">
            <Field label="Başlık" name="title" required />
            <Field label="Açıklama" name="description" required />
            <Field label="Icon" name="icon" defaultValue="Sparkles" />
            <Field label="Sıra" name="sort_order" type="number" defaultValue={100} />
            <div className="self-end"><SaveButton>Ekle</SaveButton></div>
            <Checkbox label="Aktif" name="active" defaultChecked />
          </form>
          <div className="grid gap-3">
            {amenities.map((item) => (
              <div key={item.id} className="rounded-lg bg-surface-container-low p-4">
                <form action={saveAmenity} className="grid gap-3 md:grid-cols-[1fr_1fr_130px_90px_auto]">
                  <input type="hidden" name="id" value={item.id} />
                  <Field label="Başlık" name="title" defaultValue={item.title} />
                  <Field label="Açıklama" name="description" defaultValue={item.description} />
                  <Field label="Icon" name="icon" defaultValue={item.icon} />
                  <Field label="Sıra" name="sort_order" type="number" defaultValue={item.sort_order} />
                  <div className="self-end"><SaveButton /></div>
                  <Checkbox label="Aktif" name="active" defaultChecked={item.active} />
                </form>
                <form action={deleteAmenity} className="mt-3">
                  <input type="hidden" name="id" value={item.id} />
                  <DeleteButton />
                </form>
              </div>
            ))}
          </div>
        </AdminCard>

        <AdminCard title="Galeri">
          <form action={saveGalleryImage} className="mb-6 grid gap-3 md:grid-cols-2">
            <Field label="Başlık" name="title" required />
            <Field label="Kategori" name="category" required />
            <Field label="URL" name="url" required />
            <Field label="Alt Metin" name="alt" required />
            <Field label="Sıra" name="sort_order" type="number" defaultValue={100} />
            <Checkbox label="Öne çıkan" name="featured" />
            <Checkbox label="Aktif" name="active" defaultChecked />
            <div className="md:col-span-2"><SaveButton>Ekle</SaveButton></div>
          </form>
          <div className="grid gap-3">
            {gallery.map((image) => (
              <div key={image.id} className="rounded-lg bg-surface-container-low p-4">
                <form action={saveGalleryImage} className="grid gap-3 md:grid-cols-2">
                  <input type="hidden" name="id" value={image.id} />
                  <Field label="Başlık" name="title" defaultValue={image.title} />
                  <Field label="Kategori" name="category" defaultValue={image.category} />
                  <Field label="URL" name="url" defaultValue={image.url} />
                  <Field label="Alt Metin" name="alt" defaultValue={image.alt} />
                  <Field label="Sıra" name="sort_order" type="number" defaultValue={image.sort_order} />
                  <Checkbox label="Öne çıkan" name="featured" defaultChecked={image.featured} />
                  <Checkbox label="Aktif" name="active" defaultChecked={image.active} />
                  <div><SaveButton /></div>
                </form>
                <form action={deleteGalleryImage} className="mt-3">
                  <input type="hidden" name="id" value={image.id} />
                  <DeleteButton />
                </form>
              </div>
            ))}
          </div>
        </AdminCard>

        <AdminCard title="Sık Sorulan Sorular">
          <form action={saveFaq} className="mb-6 grid gap-3">
            <Field label="Soru" name="question" required />
            <TextArea label="Cevap" name="answer" required />
            <Field label="Sıra" name="sort_order" type="number" defaultValue={100} />
            <Checkbox label="Aktif" name="active" defaultChecked />
            <SaveButton>Ekle</SaveButton>
          </form>
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <div key={faq.id} className="rounded-lg bg-surface-container-low p-4">
                <form action={saveFaq} className="grid gap-3">
                  <input type="hidden" name="id" value={faq.id} />
                  <Field label="Soru" name="question" defaultValue={faq.question} />
                  <TextArea label="Cevap" name="answer" defaultValue={faq.answer} />
                  <Field label="Sıra" name="sort_order" type="number" defaultValue={faq.sort_order} />
                  <Checkbox label="Aktif" name="active" defaultChecked={faq.active} />
                  <SaveButton />
                </form>
                <form action={deleteFaq} className="mt-3">
                  <input type="hidden" name="id" value={faq.id} />
                  <DeleteButton />
                </form>
              </div>
            ))}
          </div>
        </AdminCard>
      </div>
    </AdminShell>
  );
}
