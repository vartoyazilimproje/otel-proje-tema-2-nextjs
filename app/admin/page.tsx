import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { getAdminStats } from "@/lib/data";

export default async function AdminPage() {
  await requireAdmin();
  const stats = await getAdminStats();
  const cards = [
    ["Oda", stats.rooms],
    ["Rezervasyon", stats.reservations],
    ["Mesaj", stats.messages],
    ["SSS", stats.faqs]
  ];
  return (
    <AdminShell>
      <div className="mb-8">
        <p className="label-caps mb-3 text-primary">Yönetim</p>
        <h1 className="font-heading text-4xl font-semibold">Admin Özeti</h1>
      </div>
      <div className="grid gap-5 md:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="ambient-card p-6">
            <p className="label-caps text-on-surface-variant">{label}</p>
            <p className="mt-4 font-heading text-4xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
