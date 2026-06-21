import { SectionHeader } from "@/components/ui/section-header";
import { Container } from "@/components/ui/container";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";
import { getIcon } from "@/lib/icon-map";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding bg-background">
      <Container>
        <SectionHeader
          eyebrow={siteConfig.whyChooseUs.eyebrow}
          title={siteConfig.whyChooseUs.title}
          subtitle={siteConfig.whyChooseUs.subtitle}
        />

        <StaggerGroup
          staggerDelay={0.12}
          initialDelay={0.1}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {siteConfig.features.map((feature) => {
            const Icon = getIcon(feature.icon);
            return (
              <StaggerItem key={feature.title} variant="fadeUp">
                <div className="h-full rounded-lg border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-premium">
                  <span className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
