import { Clock, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";
import { getTodayHours } from "@/lib/utils";

export function MapPreview() {
  const { eyebrow, title, subtitle } = siteConfig.mapPreview;
  const { address } = siteConfig.contact;
  const todayHours = getTodayHours(siteConfig.hours);

  return (
    <section id="visit-us" className="section-padding bg-background">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="slideInLeft">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rotate-45 bg-primary" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">{eyebrow}</span>
            </div>

            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              {title}
            </h2>

            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">{subtitle}</p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {address.line1}, {address.line2}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {address.city}, {address.state} {address.zip}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {todayHours ? `Open today · ${todayHours.label}` : "See full hours"}
                  </p>
                  <p className="text-sm text-muted-foreground">Open {siteConfig.hours.length} days a week</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={address.directionsUrl} target="_blank" rel="noopener noreferrer" variant="primary" size="md">
                Get Directions
              </Button>
              <Button href="/contact" variant="outline" size="md">
                Full Contact Info
              </Button>
            </div>
          </Reveal>

          <Reveal variant="slideInRight" delay={0.1}>
            <div className="h-[360px] w-full overflow-hidden rounded-lg border border-border shadow-premium sm:h-[440px]">
              <iframe
                src={address.embedUrl}
                title={`Map showing ${siteConfig.name} location`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
