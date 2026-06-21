import Image from "next/image";
import { CalendarDays, Clock, MapPin, Phone } from "lucide-react";
import { ReservationForm } from "@/components/reservation/ReservationForm";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { getTodayHours } from "@/lib/utils";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Reserve a Table",
  description: siteConfig.reservationPage.subtitle,
  path: "/reservations",
  image: siteConfig.reservationPage.bannerImage,
});

function buildReservationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FoodEstablishment",
        "@id": `${siteConfig.url}/#restaurant`,
        name: siteConfig.name,
        url: siteConfig.url,
        telephone: siteConfig.contact.phoneDisplay,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${siteConfig.contact.address.line1}, ${siteConfig.contact.address.line2}`,
          addressLocality: siteConfig.contact.address.city,
          addressRegion: siteConfig.contact.address.state,
          postalCode: siteConfig.contact.address.zip,
          addressCountry: siteConfig.contact.address.country,
        },
        hasMap: siteConfig.contact.address.directionsUrl,
        servesCuisine: siteConfig.cuisines,
        priceRange: siteConfig.priceRange,
        acceptsReservations: true,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Reservations", item: `${siteConfig.url}/reservations` },
        ],
      },
    ],
  };
}

export default function ReservationsPage() {
  const jsonLd = buildReservationJsonLd();
  const todayHours = getTodayHours(siteConfig.hours);
  const { reservationPage, contact, hours } = siteConfig;

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── Banner ── */}
      <section className="relative flex h-[40vh] min-h-[320px] items-center justify-center overflow-hidden sm:h-[48vh]">
        <Image
          src={reservationPage.bannerImage}
          alt={reservationPage.bannerImageAlt}
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(20,35%,5%)] via-[hsl(20,30%,6%)]/70 to-[hsl(20,30%,6%)]/50" />
        <div className="relative z-10 flex flex-col items-center px-5 text-center">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rotate-45 bg-primary" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
              {reservationPage.eyebrow}
            </span>
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {reservationPage.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {reservationPage.subtitle}
          </p>
        </div>
      </section>

      {/* ── Main content ── */}
      <section className="section-padding bg-background">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_380px] lg:gap-16 xl:grid-cols-[1fr_420px]">

            {/* ── Form ── */}
            <div className="rounded-lg border border-border bg-card p-6 sm:p-8 lg:p-10">
              <div className="mb-8">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rotate-45 bg-primary" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                    Online Booking
                  </span>
                </div>
                <h2 className="mt-4 font-display text-3xl font-semibold text-foreground">
                  Book Your Table
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Fields marked <span className="text-primary font-semibold">*</span> are required.
                </p>
              </div>
              <ReservationForm />
            </div>

            {/* ── Sidebar info ── */}
            <aside className="flex flex-col gap-8">
              {/* Side image */}
              <div className="relative hidden aspect-[3/4] w-full overflow-hidden rounded-lg lg:block">
                <Image
                  src={reservationPage.sideImage}
                  alt={reservationPage.sideImageAlt}
                  fill
                  sizes="420px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(20,35%,5%)]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                    Evening service
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-white">
                    The bar is open from 5 PM
                  </p>
                </div>
              </div>

              {/* Contact details */}
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Find Us
                </h3>

                <ul className="mt-5 space-y-4">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div className="text-sm text-muted-foreground">
                      <p className="font-semibold text-foreground">
                        {contact.address.line1}
                      </p>
                      <p>
                        {contact.address.line2}, {contact.address.city},{" "}
                        {contact.address.state} {contact.address.zip}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-primary" />
                    <a
                      href={contact.phoneHref}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </li>

                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div className="text-sm">
                      {todayHours && (
                        <p className="font-semibold text-foreground">
                          Open today · {todayHours.label}
                        </p>
                      )}
                      <ul className="mt-2 space-y-1">
                        {hours.map((h) => (
                          <li
                            key={h.day}
                            className={
                              todayHours?.day === h.day
                                ? "font-semibold text-foreground"
                                : "text-muted-foreground"
                            }
                          >
                            <span className="inline-block w-28">{h.day}</span>
                            {h.label}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                </ul>

                <a
                  href={contact.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary transition-colors hover:underline"
                >
                  <CalendarDays className="h-3.5 w-3.5" />
                  Get Directions
                </a>
              </div>

              {/* WhatsApp nudge */}
              <div className="rounded-lg border border-[#25D366]/30 bg-[#25D366]/5 p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {reservationPage.whatsappNote}
                </p>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-opacity hover:opacity-90"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Message Us on WhatsApp
                </a>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </main>
  );
}
