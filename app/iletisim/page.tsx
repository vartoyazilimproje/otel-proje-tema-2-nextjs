import { Mail, Map, MapPin, MessageSquare, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SiteShell } from "@/components/Shell";
import { getSiteSettings } from "@/lib/data";

const mapImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBjzVFhUc5jynI1WpjpKoau7SX7VEbwE8SxDF4IQafOUweTxNROEtDYYE-fRpk2ZSTTazdSLM2N3WGPva-0eGrKniA9dfgzKNfzCV8dEKLcHkeptTtC_VPMUrmK53MHk8VWPNXzHYCn7xv7EHPsG5x7UA4Tr-0sjevkKLqNDsNsoV6gfRFaY9mzpSTKL5iUx3BBUP78VI1w2eowmmRSTVUY3G2cSY2ZTDMFLvqdlC13epy-VNEqcIS8UG13f6o3_K_jOF1JB-B_whKb";
const googleMapsPlaceUrl = "https://maps.app.goo.gl/L2bmU3z7fQQY2TFA8";

function mapEmbedSrc(mapEmbed: string) {
  const iframeSrc = mapEmbed.match(/src=["']([^"']+)["']/i)?.[1];
  const candidate = (iframeSrc ?? mapEmbed).trim();

  try {
    const url = new URL(candidate);
    return url.hostname.includes("google.com") && url.pathname.includes("/maps/embed") ? url.toString() : null;
  } catch {
    return null;
  }
}

function whatsappHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}`;
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ durum?: string }> }) {
  const [{ durum }, settings] = await Promise.all([searchParams, getSiteSettings()]);
  const embedSrc = mapEmbedSrc(settings.map_embed);
  const mapsHref = googleMapsPlaceUrl;

  return (
    <SiteShell>
      <header className="mx-auto max-w-container px-gutter pt-xl pb-lg text-center">
        <h1 className="mb-sm font-heading text-5xl font-bold leading-tight text-on-surface">İletişim</h1>
        <p className="mx-auto max-w-3xl text-lg leading-8 text-on-surface-variant">
          Varto'nun kalbindeki konforlu evinizle bağlantıya geçin. Size yardımcı olmaktan memnuniyet duyarız.
        </p>
      </header>

      <main className="mx-auto grid max-w-container gap-xl px-gutter pb-xl lg:grid-cols-2">
        <div className="flex flex-col gap-lg">
          {durum === "gonderildi" ? (
            <div className="rounded-xl border border-primary-container bg-primary-container/15 p-5 text-primary">
              Mesajınız alındı. Ekibimiz en kısa sürede dönüş yapacaktır.
            </div>
          ) : null}

          <div className="grid gap-md sm:grid-cols-2">
            <article className="rounded-xl bg-surface-container-lowest p-md shadow-ambient">
              <span className="mb-sm flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-low text-primary-container">
                <MapPin size={24} />
              </span>
              <h3 className="mb-xs font-heading text-2xl font-semibold text-on-surface">Adres</h3>
              <p className="leading-7 text-on-surface-variant">{settings.address}</p>
            </article>

            <div className="flex flex-col gap-md">
              <article className="flex items-center gap-sm rounded-xl bg-surface-container-lowest p-md shadow-ambient">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container-low text-primary-container">
                  <Phone size={20} />
                </span>
                <div>
                  <p className="mb-xs label-caps text-on-surface-variant">Telefon</p>
                  <a href={`tel:${settings.phone}`} className="font-semibold text-on-surface">
                    {settings.phone}
                  </a>
                </div>
              </article>
              <article className="flex items-center gap-sm rounded-xl bg-surface-container-lowest p-md shadow-ambient">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container-low text-primary-container">
                  <Mail size={20} />
                </span>
                <div>
                  <p className="mb-xs label-caps text-on-surface-variant">E-posta</p>
                  <a href={`mailto:${settings.email}`} className="font-semibold text-on-surface">
                    {settings.email}
                  </a>
                </div>
              </article>
            </div>
          </div>

          <div className="grid gap-sm sm:grid-cols-2">
            <a
              href={whatsappHref(settings.whatsapp)}
              className="inline-flex min-h-20 items-center justify-center gap-sm rounded-lg bg-primary-container px-8 py-4 text-center text-base font-semibold text-white transition hover:bg-primary"
            >
              <MessageSquare size={24} />
              WhatsApp'tan İletişime Geç
            </a>
            <a
              href={mapsHref}
              className="inline-flex min-h-20 items-center justify-center gap-sm rounded-lg border-[1.5px] border-secondary px-8 py-4 text-center text-base font-semibold text-secondary transition hover:bg-surface-container-low"
            >
              <Map size={24} />
              Google Maps'te Aç
            </a>
          </div>

          <figure className="h-[300px] overflow-hidden rounded-xl bg-surface-container-low shadow-ambient">
            {embedSrc ? (
              <iframe
                src={embedSrc}
                title={`${settings.name} Google Maps konumu`}
                className="h-full w-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <img src={mapImage} alt="Varto konum haritası" className="h-full w-full object-cover" />
            )}
          </figure>
        </div>

        <ContactForm />
      </main>
    </SiteShell>
  );
}
