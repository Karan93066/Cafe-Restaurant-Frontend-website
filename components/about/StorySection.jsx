import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

export function StorySection() {
  const { eyebrow, title, paragraphs, image } = siteConfig.about;

  return (
    <section id="story" className="section-padding bg-background">
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Copy column */}
          <Reveal variant="slideInLeft">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rotate-45 bg-primary" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                {eyebrow}
              </span>
            </div>

            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              {title}
            </h2>

            <div className="mt-8 space-y-5">
              {paragraphs.map((para, i) => (
                <p key={i} className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {para}
                </p>
              ))}
            </div>

            {/* Stat strip */}
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-10">
              {siteConfig.stats.slice(0, 3).map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-semibold text-primary">{stat.value}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Image column */}
          <Reveal variant="slideInRight" delay={0.1}>
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg">
              <Image
                src={image}
                alt="Inside the Ember & Oak kitchen"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 rounded-lg border border-white/20 bg-black/60 px-5 py-4 backdrop-blur-sm">
                <p className="font-display text-2xl font-semibold text-white">
                  {siteConfig.establishedYear}
                </p>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                  Est. San Francisco
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
