"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ChevronDown,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ContactForm } from "@/components/contact/ContactForm";
import { GoogleMap } from "@/components/contact/GoogleMap";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";
import { cn, getTodayHours } from "@/lib/utils";

/* ─── FAQ accordion item ──────────────────────────────────────────── */
function FaqItem({ faq, index }) {
  const [open, setOpen] = useState(false);
  const id = `faq-${index}`;

  return (
    <div className="border-b border-border last:border-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left">
        <span className="text-sm font-semibold text-foreground">{faq.q}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden">
            <p className="pb-5 text-sm leading-relaxed text-muted-foreground">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── client page content (everything below the server-rendered metadata) ── */
export function ContactPageContent() {
  const { contactPage, contact, social, hours } = siteConfig;
  const todayHours = getTodayHours(hours);

  return (
    <main>
      {/* ── Banner ── */}
      <section className="relative flex h-[40vh] min-h-[320px] items-center justify-center overflow-hidden sm:h-[48vh]">
        <Image
          src={contactPage.bannerImage}
          alt={contactPage.bannerImageAlt}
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
              {contactPage.eyebrow}
            </span>
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {contactPage.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {contactPage.subtitle}
          </p>
        </div>
      </section>

      {/* ── Quick contact strip ── */}
      <section className="border-b border-border bg-card">
        <Container>
          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              {
                icon: Phone,
                label: "Call Us",
                value: contact.phoneDisplay,
                href: contact.phoneHref,
              },
              {
                icon: Mail,
                label: "Email",
                value: contact.email,
                href: `mailto:${contact.email}`,
              },
              {
                icon: MessageCircle,
                label: "WhatsApp",
                value: "Message us directly",
                href: contact.whatsappHref,
                external: true,
              },
            ].map(({ icon: Icon, label, value, href, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-4 px-6 py-6 transition-colors hover:bg-background">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                    {label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-foreground">
                    {value}
                  </p>
                </div>
                {external && (
                  <ExternalLink className="ml-auto h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                )}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Form + sidebar ── */}
      <section className="section-padding bg-background">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_360px] lg:gap-16">
            {/* Form panel */}
            <Reveal variant="slideInLeft">
              <div className="rounded-lg border border-border bg-card p-6 sm:p-8 lg:p-10">
                <div className="mb-8">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-2 w-2 rotate-45 bg-primary"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                      Send a Message
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-semibold text-foreground">
                    Write To Us
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    We reply to every message within one business day.
                  </p>
                </div>
                <ContactForm />
              </div>
            </Reveal>

            {/* Sidebar */}
            <aside className="flex flex-col gap-8">
              {/* Hours card */}
              <Reveal variant="slideInRight">
                <div className="rounded-lg border border-border bg-card p-6">
                  <div className="flex items-center gap-2">
                    <Clock
                      className="h-5 w-5 text-primary"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      Opening Hours
                    </h3>
                  </div>
                  {todayHours && (
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                      Open today · {todayHours.label}
                    </p>
                  )}
                  <ul className="mt-4 space-y-2">
                    {hours.map((h) => (
                      <li
                        key={h.day}
                        className={cn(
                          "flex items-center justify-between gap-2 text-sm",
                          todayHours?.day === h.day
                            ? "font-semibold text-foreground"
                            : "text-muted-foreground",
                        )}>
                        <span>{h.day}</span>
                        <span>{h.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Address card */}
              <Reveal variant="slideInRight" delay={0.05}>
                <div className="rounded-lg border border-border bg-card p-6">
                  <div className="flex items-center gap-2">
                    <MapPin
                      className="h-5 w-5 text-primary"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      Location
                    </h3>
                  </div>
                  <address className="mt-4 not-italic">
                    <p className="text-sm font-semibold text-foreground">
                      {contact.address.line1}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {contact.address.line2}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {contact.address.city}, {contact.address.state}{" "}
                      {contact.address.zip}
                    </p>
                  </address>
                  <a
                    href={contact.address.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary transition-colors hover:underline">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Get Directions
                  </a>
                </div>
              </Reveal>

              {/* Social links */}
              <Reveal variant="slideInRight" delay={0.1}>
                <div className="rounded-lg border border-border bg-card p-6">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Follow Along
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-3">
                    {social.map((platform) => (
                      <li key={platform.name}>
                        <a
                          href={platform.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${siteConfig.name} on ${platform.name}`}
                          className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary">
                          {platform.icon && (
                            <platform.icon
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          )}
                          {platform.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </aside>
          </div>
        </Container>
      </section>

      {/* ── FAQ section ── */}
      <section className="section-padding bg-card">
        <Container size="sm">
          <Reveal variant="fadeUp" className="mb-10 text-center">
            <div className="flex items-center justify-center gap-3">
              <span
                className="h-2 w-2 rotate-45 bg-primary"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                FAQs
              </span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-semibold text-foreground sm:text-5xl">
              Common Questions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Can&apos;t find what you need? Send us a message above.
            </p>
          </Reveal>

          <div className="rounded-lg border border-border bg-background px-6 sm:px-8">
            {contactPage.faqs.map((faq, index) => (
              <FaqItem key={index} faq={faq} index={index} />
            ))}
          </div>
        </Container>
      </section>

      {/* ── Map section ── */}
      <section className="section-padding bg-background">
        <Container>
          <Reveal variant="fadeUp" className="mb-10 text-center">
            <div className="flex items-center justify-center gap-3">
              <span
                className="h-2 w-2 rotate-45 bg-primary"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                Find Us
              </span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-semibold text-foreground sm:text-5xl">
              Pacific Heights, San Francisco
            </h2>
          </Reveal>
          <GoogleMap height="h-[480px]" />
        </Container>
      </section>
    </main>
  );
}
