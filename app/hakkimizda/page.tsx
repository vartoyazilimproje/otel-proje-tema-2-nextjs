import { CheckCircle2, MapPin } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { SiteShell } from "@/components/Shell";
import { getSiteSettings } from "@/lib/data";

export default async function AboutPage() {
  const settings = await getSiteSettings();
  return (
    <SiteShell>
      <section className="relative min-h-[420px] overflow-hidden">
        <img src={settings.hero_image} alt="Varto manzarası" className="absolute inset-0 h-full w-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative mx-auto flex min-h-[420px] max-w-container items-center px-gutter">
          <div className="max-w-2xl text-white">
            <p className="label-caps mb-4 text-primary-container">Hakkımızda</p>
            <h1 className="font-heading text-5xl font-bold">Refined Hospitality in Varto</h1>
          </div>
        </div>
      </section>
      <PageIntro title="Vizyonumuz" description={settings.about_body} />
      <section className="mx-auto grid max-w-container gap-8 px-gutter pb-xl lg:grid-cols-[0.9fr_1.1fr]">
        <div className="ambient-card overflow-hidden">
          <div className="flex h-full min-h-[360px] items-center justify-center bg-surface-container p-10 text-center">
            <div>
              <MapPin className="mx-auto text-primary" size={42} />
              <h2 className="mt-5 font-heading text-3xl font-semibold">Konumumuz</h2>
              <p className="mt-3 text-on-surface-variant">{settings.address}</p>
            </div>
          </div>
        </div>
        <div className="grid gap-5">
          {["Temizlik ve Hijyen", "Güvenilirlik", "Konfor"].map((title) => (
            <article key={title} className="ambient-card flex gap-4 p-6">
              <CheckCircle2 className="mt-1 shrink-0 text-primary" size={24} />
              <div>
                <h3 className="font-heading text-2xl font-semibold">{title}</h3>
                <p className="mt-2 leading-7 text-on-surface-variant">
                  Misafir deneyimini sade, net ve sürdürülebilir standartlarla iyileştiren hizmet yaklaşımı.
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
