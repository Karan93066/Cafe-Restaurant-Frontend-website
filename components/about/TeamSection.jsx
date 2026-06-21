import Image from "next/image";
import { SectionHeader } from "@/components/ui/section-header";
import { Container } from "@/components/ui/container";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

export function TeamSection() {
  return (
    <section id="team" className="section-padding bg-background">
      <Container>
        <SectionHeader
          eyebrow="The People"
          title="Those Who Make It Happen"
          subtitle="Every remarkable meal is the work of many hands. Meet the crew behind every plate and pour."
        />

        <StaggerGroup
          staggerDelay={0.1}
          initialDelay={0.1}
          className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {siteConfig.team.map((member) => (
            <StaggerItem key={member.id} variant="fadeUp">
              <div className="group flex flex-col items-center text-center">
                {/* Portrait */}
                <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-border transition-all duration-300 group-hover:border-primary/60 group-hover:shadow-glow sm:h-36 sm:w-36">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="144px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
