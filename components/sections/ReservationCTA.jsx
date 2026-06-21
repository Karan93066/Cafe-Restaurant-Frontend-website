"use client";

import Image from "next/image";
import { CalendarCheck, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";
import { getTodayHours } from "@/lib/utils";

export function ReservationCTA() {
  const { eyebrow, title, subtitle, image, imageAlt } =
    siteConfig.reservationCta;
  const todayHours = getTodayHours(siteConfig.hours);

  return (
    <section
      id="reservation"
      className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(20,35%,5%)] via-[hsl(20,30%,6%)]/80 to-[hsl(20,30%,6%)]/60" />
      </div>

      <Container size="sm" className="relative z-10">
        <Reveal
          variant="fadeUp"
          className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rotate-45 bg-primary" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
              {eyebrow}
            </span>
          </div>

          <h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
            {title}
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            {subtitle}
          </p>

          {todayHours && (
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-white/60">
              Open Today · {todayHours.label}
            </p>
          )}

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button
              href={siteConfig.ctas.reservation.href}
              variant="primary"
              size="lg"
              icon={CalendarCheck}
              iconPosition="left">
              {siteConfig.ctas.reservation.label}
            </Button>
            <Button
              href={siteConfig.contact.phoneHref}
              variant="ghost"
              size="lg"
              icon={Phone}
              iconPosition="left">
              {siteConfig.contact.phoneDisplay}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
