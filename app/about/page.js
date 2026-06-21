import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { StorySection } from "@/components/about/StorySection";
import { ChefSection } from "@/components/about/ChefSection";
import { TeamSection } from "@/components/about/TeamSection";
import { AwardsSection } from "@/components/about/AwardsSection";
import { TimelineSection } from "@/components/about/TimelineSection";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Our Story",
  description: siteConfig.about.subtitle,
  path: "/about",
  image: siteConfig.about.bannerImage,
});

function buildAboutJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${siteConfig.url}/about/#page`,
        name: `Our Story | ${siteConfig.name}`,
        description: siteConfig.about.subtitle,
        url: `${siteConfig.url}/about`,
        mainEntity: { "@id": `${siteConfig.url}/#restaurant` },
      },
      {
        "@type": "Person",
        name: siteConfig.about.chef.name,
        jobTitle: siteConfig.about.chef.role,
        description: siteConfig.about.chef.bio,
        image: siteConfig.about.chef.image,
        worksFor: { "@id": `${siteConfig.url}/#restaurant` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "About", item: `${siteConfig.url}/about` },
        ],
      },
    ],
  };
}

export default function AboutPage() {
  const aboutJsonLd = buildAboutJsonLd();

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      {/* ── Banner ── */}
      <section className="relative flex h-[40vh] min-h-[320px] items-center justify-center overflow-hidden sm:h-[48vh]">
        <Image
          src={siteConfig.about.bannerImage}
          alt={siteConfig.about.bannerImageAlt}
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
              {siteConfig.about.eyebrow}
            </span>
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {siteConfig.about.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {siteConfig.about.subtitle}
          </p>
        </div>
      </section>

      {/* ── Sections ── */}
      <StorySection />
      <ChefSection />
      <TeamSection />
      <AwardsSection />
      <TimelineSection />

      {/* ── Closing CTA ── */}
      <section className="section-padding bg-card">
        <Container size="sm">
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rotate-45 bg-primary" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                Ready?
              </span>
            </div>
            <h2 className="font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              Come See It For Yourself
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              The oven lights at five. The best table in the room is still yours.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href={siteConfig.ctas.reservation.href} variant="primary" size="lg">
                {siteConfig.ctas.reservation.label}
              </Button>
              <Button href={siteConfig.ctas.menu.href} variant="outline" size="lg">
                {siteConfig.ctas.menu.label}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
