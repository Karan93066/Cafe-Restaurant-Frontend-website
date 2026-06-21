import Image from "next/image";
import { Quote } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

export function AboutPreview() {
  const { eyebrow, title, paragraphs, image, chef } = siteConfig.about;

  return (
    <section id="about" className="section-padding bg-card">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="slideInLeft" className="relative">
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-lg sm:max-w-lg">
              <Image
                src={image}
                alt="Inside the Ember & Oak kitchen"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-8 -right-4 hidden h-40 w-32 overflow-hidden rounded-lg border-4 border-background shadow-premium sm:-right-8 sm:block sm:h-48 sm:w-36">
              <Image
                src={chef.image}
                alt={chef.name}
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal variant="slideInRight" delay={0.1}>
            <div className="flex items-center gap-3">
              <span
                className="h-2 w-2 rotate-45 bg-primary"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                {eyebrow}
              </span>
            </div>

            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              {title}
            </h2>

            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {paragraphs[0]}
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-lg border border-border bg-background p-6">
              <Quote
                className="h-6 w-6 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-base italic leading-relaxed text-foreground">
                  &quot;{chef.quote}&quot;
                </p>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                  {chef.name} · {chef.role}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Button
                href={siteConfig.ctas.about.href}
                variant="primary"
                size="md">
                {siteConfig.ctas.about.label}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
