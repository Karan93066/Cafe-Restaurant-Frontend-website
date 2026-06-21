import Image from "next/image";
import { CheckCircle, Quote } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

export function ChefSection() {
  const { chef } = siteConfig.about;

  return (
    <section id="chef" className="section-padding bg-card">
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Portrait */}
          <Reveal variant="slideInLeft" className="order-2 lg:order-1">
            <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden rounded-lg sm:max-w-md">
              <Image
                src={chef.image}
                alt={chef.name}
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover object-top"
              />
            </div>
          </Reveal>

          {/* Bio */}
          <Reveal
            variant="slideInRight"
            delay={0.1}
            className="order-1 lg:order-2">
            <div className="flex items-center gap-3">
              <span
                className="h-2 w-2 rotate-45 bg-primary"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                Meet the Chef
              </span>
            </div>

            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              {chef.name}
            </h2>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              {chef.role}
            </p>

            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {chef.bio}
            </p>

            {/* Pull-quote */}
            <div className="mt-8 flex items-start gap-4 rounded-lg border border-border bg-background p-6">
              <Quote
                className="h-6 w-6 shrink-0 text-primary"
                aria-hidden="true"
              />
              <p className="font-display text-base italic leading-relaxed text-foreground">
                &quot;{chef.quote}&quot;
              </p>
            </div>

            {/* Credentials */}
            <ul className="mt-8 space-y-3">
              {chef.credentials.map((credential, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {credential}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
