import { AdminCard, DeleteButton, SaveButton } from "@/components/admin/AdminFields";
import { AdminShell } from "@/components/admin/AdminShell";
import { deleteMessage, updateMessageStatus } from "@/lib/admin-actions";
import { requireAdmin } from "@/lib/auth";
import { getMessages } from "@/lib/data";

const statuses = ["Yeni", "Okundu", "Yanıtlandı", "Arşiv"];

export default async function AdminMessagesPage() {
  await requireAdmin();
  const messages = await getMessages();

  return (
    <AdminShell>
      <div className="mb-8">
        <p className="label-caps mb-3 text-primary">Operasyon</p>
        <h1 className="font-heading text-4xl font-semibold">Mesajlar</h1>
      </div>
      <AdminCard title="İletişim Formu Mesajları">
        <div className="grid gap-4">
          {messages.length === 0 ? <p className="text-on-surface-variant">Henüz mesaj yok.</p> : null}
          {messages.map((message) => (
            <article key={message.id} className="rounded-xl bg-surface-container-low p-5">
              <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr_220px]">
                <div>
                  <h2 className="font-heading text-xl font-semibold">{message.subject}</h2>
                  <p className="mt-2 text-sm text-on-surface-variant">{message.message}</p>
                </div>
                <div className="text-sm leading-7 text-on-surface-variant">
                  <p><strong>Gönderen:</strong> {message.name}</p>
                  <p><strong>E-posta:</strong> {message.email}</p>
                  <p><strong>Telefon:</strong> {message.phone ?? "-"}</p>
                  <p><strong>Durum:</strong> {message.status}</p>
                </div>
                <div className="grid gap-3">
                  <form action={updateMessageStatus} className="grid gap-2">
                    <input type="hidden" name="id" value={message.id} />
                    <select name="status" defaultValue={message.status} className="form-field">
                      {statuses.map((status) => <option key={status}>{status}</option>)}
                    </select>
                    <SaveButton>Durumu Güncelle</SaveButton>
                  </form>
                  <form action={deleteMessage}>
                    <input type="hidden" name="id" value={message.id} />
                    <DeleteButton>Mesajı Sil</DeleteButton>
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
