import { loginAdmin } from "@/lib/admin-actions";

export default async function AdminLoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-gutter">
      <form action={loginAdmin} className="ambient-card grid w-full max-w-md gap-5 p-8">
        <div>
          <p className="label-caps mb-3 text-primary">Admin Panel</p>
          <h1 className="font-heading text-3xl font-semibold">Giriş Yap</h1>
          <p className="mt-2 text-sm text-on-surface-variant">Varsayılan yerel kullanıcı: admin / admin123</p>
        </div>
        {error ? <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">Kullanıcı adı veya şifre hatalı.</p> : null}
        <label className="grid gap-2 text-sm font-semibold text-on-surface-variant">
          Kullanıcı Adı
          <input name="username" className="form-field" required />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-on-surface-variant">
          Şifre
          <input name="password" type="password" className="form-field" required />
        </label>
        <button className="rounded-lg bg-primary-container px-6 py-4 font-semibold text-white hover:bg-primary">Giriş</button>
      </form>
    </main>
  );
}
