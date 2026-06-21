"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function TimelineSection() {
  const events = siteConfig.timeline;

  return (
    <section id="timeline" className="section-padding bg-background">
      <Container size="sm">
        <SectionHeader
          eyebrow="Our Journey"
          title="Ten Years at the Fire"
          subtitle="A decade told one year at a time — from a single oven to a Michelin-starred kitchen."
        />

        <div className="relative mt-16">
          {/* Vertical connector line — visible on sm+ */}
          <div
            className="absolute left-1/2 hidden h-full w-px -translate-x-1/2 bg-border sm:block"
            aria-hidden="true"
          />

          <ol className="flex flex-col gap-0">
            {events.map((event, index) => {
              const isLeft = index % 2 === 0;
              return (
                <li key={event.id} className="relative flex flex-col sm:flex-row sm:gap-0">
                  {/* Content block */}
                  <Reveal
                    variant={isLeft ? "slideInLeft" : "slideInRight"}
                    delay={0.05}
                    className={cn(
                      "relative mb-8 sm:mb-0 sm:w-1/2 sm:pb-14",
                      isLeft ? "sm:pr-12 sm:text-right" : "sm:order-last sm:pl-12 sm:text-left"
                    )}
                  >
                    <div
                      className={cn(
                        "rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-premium",
                        isLeft ? "sm:ml-auto" : ""
                      )}
                    >
                      <span className="inline-block font-display text-3xl font-semibold text-primary">
                        {event.year}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                        {event.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {event.description}
                      </p>
                    </div>
                  </Reveal>

                  {/* Centre dot — hidden on mobile, visible sm+ */}
                  <div className="absolute left-1/2 top-6 z-10 hidden -translate-x-1/2 sm:block">
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.15 }}
                      className="flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-background"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    </motion.span>
                  </div>

                  {/* Spacer to push alternating items to the correct half */}
                  {isLeft && <div className="hidden sm:block sm:w-1/2" />}
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
