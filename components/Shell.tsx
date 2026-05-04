import { Footer } from "./Footer";
import { Header } from "./Header";
import { getSiteSettings } from "@/lib/data";

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header />
      <main>{children}</main>
      <Footer settings={settings} />
    </div>
  );
}
