import { GalleryGrid } from "@/components/GalleryGrid";
import { PageIntro } from "@/components/PageIntro";
import { SiteShell } from "@/components/Shell";
import { getGallery } from "@/lib/data";

export default async function GalleryPage() {
  const images = await getGallery();
  return (
    <SiteShell>
      <PageIntro
        eyebrow="Galeri"
        title="Galeri"
        description="Odalar, ortak alanlar ve otelin sakin atmosferinden seçilmiş görseller."
      />
      <section className="mx-auto max-w-container px-gutter pb-xl">
        <GalleryGrid images={images} />
      </section>
    </SiteShell>
  );
}
