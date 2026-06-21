import { Award } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Container } from "@/components/ui/container";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

export function AwardsSection() {
  return (
    <section id="awards" className="section-padding bg-secondary">
      <Container>
        <SectionHeader
          eyebrow="Recognition"
          title="Honoured, Not Distracted"
          subtitle="Awards mean guests who trust us enough to return. That's the only part that actually matters."
          tone="inverted"
        />

        <StaggerGroup
          staggerDelay={0.09}
          initialDelay={0.1}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {siteConfig.awards.map((award) => (
            <StaggerItem key={award.id} variant="fadeUp">
              <div className="flex h-full flex-col gap-4 rounded-lg border border-secondary-foreground/15 bg-secondary-foreground/5 p-6 transition-colors duration-300 hover:border-primary/40 hover:bg-secondary-foreground/10">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-2xl font-semibold text-primary">
                    {award.year}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-secondary-foreground">
                    {award.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-secondary-foreground/60">
                    {award.body}
                  </p>
                </div>

                <p className="mt-auto text-sm leading-relaxed text-secondary-foreground/70">
                  {award.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
