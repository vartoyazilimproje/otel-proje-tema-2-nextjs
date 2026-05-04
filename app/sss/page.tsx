import { FaqList } from "@/components/FaqList";
import { PageIntro } from "@/components/PageIntro";
import { SiteShell } from "@/components/Shell";
import { getFaqs } from "@/lib/data";

export default async function FaqPage() {
  const faqs = await getFaqs();
  return (
    <SiteShell>
      <PageIntro
        eyebrow="SSS"
        title="Sık Sorulan Sorular"
        description="Rezervasyon, giriş-çıkış ve otel hizmetleri hakkında en sık gelen sorular."
      />
      <section className="mx-auto max-w-container px-gutter pb-xl">
        <FaqList faqs={faqs} />
      </section>
    </SiteShell>
  );
}
