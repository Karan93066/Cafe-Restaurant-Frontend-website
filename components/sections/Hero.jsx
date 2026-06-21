"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

function StatCounter({ value, suffix = "", label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;

    if (shouldReduceMotion) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.floor(latest)),
    });

    return () => controls.stop();
  }, [isInView, value, shouldReduceMotion]);

  return (
    <div ref={ref} className="flex flex-1 flex-col items-center px-4 py-2 text-center sm:px-6">
      <p className="font-display text-4xl font-semibold text-foreground sm:text-5xl">
        {display.toLocaleString()}
        {suffix}
      </p>
      <span className="mt-3 h-[2px] w-6 bg-accent" aria-hidden="true" />
      <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground sm:text-sm">
        {label}
      </p>
    </div>
  );
}

function renderHeadingLine(line, emphasisWord) {
  if (!emphasisWord || !line.includes(emphasisWord)) return line;

  const segments = line.split(emphasisWord);

  return (
    <>
      {segments[0]}
      <em className="italic text-primary">{emphasisWord}</em>
      {segments.slice(1).join(emphasisWord)}
    </>
  );
}

export function Hero() {
  const { eyebrow, lines, emphasisWord, subtitle, images } = siteConfig.hero;
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [images.length, shouldReduceMotion]);

  return (
    <>
      <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-secondary">
        {/* Crossfading background photography */}
        <div className="absolute inset-0">
          {images.map((image, index) => (
            <motion.div
              key={image.src}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: index === activeIndex ? 1 : 0 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(20,35%,5%)] via-[hsl(20,30%,6%)]/70 to-[hsl(20,30%,6%)]/30" />
        </div>

        {/* Bottom-anchored hero content */}
        <div className="container-custom relative z-10 mt-auto flex flex-col pb-20 pt-16 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-2 w-2 rotate-45 bg-primary" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-white/80">
              {eyebrow}
            </span>
          </motion.div>

          {/* Signature motif: a smoldering "fuse line" beneath the eyebrow */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mb-8 h-px w-24 origin-left bg-white/20"
          >
            {!shouldReduceMotion && (
              <motion.span
                className="ember-glow absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-primary"
                animate={{ left: ["0%", "92%", "0%"] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
          </motion.div>

          <h1 className="max-w-2xl font-display text-5xl font-medium leading-[1.05] text-white sm:text-6xl md:text-7xl">
            {lines.map((line, index) => (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 + index * 0.12 }}
                className="block"
              >
                {renderHeadingLine(line, emphasisWord)}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-6 max-w-md text-base leading-relaxed text-white/75 sm:text-lg"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <Link
              href={siteConfig.ctas.reservation.href}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground shadow-premium transition-transform duration-300 hover:scale-[1.02]"
            >
              <CalendarCheck className="h-4 w-4" />
              {siteConfig.ctas.reservation.label}
            </Link>

            <Link
              href={siteConfig.ctas.menu.href}
              className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white"
            >
              <span className="relative">
                {siteConfig.ctas.menu.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* Signature motif: an ember trail used as the scroll cue */}
        <a
          href="#highlights"
          aria-label="Scroll to highlights"
          className="absolute bottom-10 right-6 z-10 hidden flex-col items-center gap-3 sm:right-10 sm:flex"
        >
          <span className="relative h-14 w-px bg-white/25">
            {!shouldReduceMotion && (
              <motion.span
                className="ember-glow absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-primary"
                animate={{ top: ["0%", "85%", "0%"] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
          </span>
          <span className="-rotate-90 whitespace-nowrap text-[10px] uppercase tracking-[0.3em] text-white/60">
            Scroll
          </span>
        </a>
      </section>

      {/* Stats strip */}
      <section id="highlights" className="border-b border-border bg-card">
        <div className="container-custom flex flex-wrap items-center justify-center divide-x divide-border py-12 sm:flex-nowrap sm:justify-between">
          {siteConfig.stats.map((stat) => (
            <StatCounter key={stat.id} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </section>
    </>
  );
}
