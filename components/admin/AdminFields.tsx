export function Field({
  label,
  name,
  defaultValue,
  type = "text",
  required = false
}: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-on-surface-variant">
      {label}
      <input name={name} type={type} defaultValue={defaultValue ?? ""} required={required} className="form-field" />
    </label>
  );
}

export function TextArea({
  label,
  name,
  defaultValue,
  rows = 4,
  required = false
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  rows?: number;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-on-surface-variant">
      {label}
      <textarea name={name} rows={rows} defaultValue={defaultValue ?? ""} required={required} className="form-field" />
    </label>
  );
}

export function Checkbox({ label, name, defaultChecked }: { label: string; name: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-center gap-3 text-sm font-semibold text-on-surface-variant">
      <input name={name} type="checkbox" defaultChecked={defaultChecked} className="rounded border-outline text-primary focus:ring-primary" />
      {label}
    </label>
  );
}

export function AdminCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="ambient-card p-6">
      <h2 className="mb-5 font-heading text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export function SaveButton({ children = "Kaydet" }: { children?: React.ReactNode }) {
  return (
    <button className="rounded-lg bg-primary-container px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary">
      {children}
    </button>
  );
}

export function DeleteButton({ children = "Sil" }: { children?: React.ReactNode }) {
  return (
    <button className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50">
      {children}
    </button>
  );
}
