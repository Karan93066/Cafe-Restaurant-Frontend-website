"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { CheckCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { cn, getTodayHours } from "@/lib/utils";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

function NewsletterForm() {
  const { newsletter } = siteConfig.footer;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (_data) => {
    // In production: POST to a newsletter API/service (Mailchimp, Resend, etc.)
    await new Promise((r) => setTimeout(r, 500));
    reset();
  };

  return (
    <div>
      <h3 className="font-display text-lg font-semibold text-secondary-foreground">
        {newsletter.title}
      </h3>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-secondary-foreground/65">
        {newsletter.subtitle}
      </p>

      {isSubmitSuccessful ? (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex items-center gap-2 text-sm font-medium text-primary">
          <CheckCircle className="h-4 w-4" />
          You&apos;re subscribed — welcome to the list.
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4">
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-foreground/40" />
              <input
                type="email"
                placeholder={newsletter.placeholder}
                aria-label="Email address"
                {...register("email")}
                className={cn(
                  "w-full rounded-md border bg-secondary-foreground/5 py-2.5 pl-10 pr-3 text-sm text-secondary-foreground placeholder:text-secondary-foreground/40 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50",
                  errors.email
                    ? "border-destructive/60"
                    : "border-secondary-foreground/15",
                )}
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50">
              {isSubmitting ? "..." : newsletter.cta}
              {!isSubmitting && <Send className="h-3.5 w-3.5" />}
            </button>
          </div>
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-destructive">
              {errors.email.message}
            </p>
          )}
        </form>
      )}
    </div>
  );
}

export function Footer() {
  const {
    nav,
    social,
    contact,
    hours,
    footer,
    name,
    tagline,
    legalName,
    establishedYear,
  } = siteConfig;
  const todayHours = getTodayHours(hours);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-secondary-foreground/10 bg-secondary">
      <Container>
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-display text-2xl font-semibold italic text-secondary-foreground">
              {name}
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-secondary-foreground/65">
              {tagline}
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.15em] text-secondary-foreground/40">
              Est. {establishedYear} · San Francisco
            </p>

            {/* Social */}
            <ul className="mt-6 flex flex-wrap gap-2">
              {social.map((platform) => (
                <li key={platform.name}>
                  <a
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} on ${platform.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-secondary-foreground/15 text-secondary-foreground/70 transition-colors hover:border-primary/50 hover:text-primary">
                    {platform.icon && (
                      <platform.icon className="h-4 w-4" aria-hidden="true" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Nav */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-foreground/50">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {nav
                .filter((item) => item.href !== "/")
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-secondary-foreground/75 transition-colors hover:text-primary">
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Contact + hours */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-foreground/50">
              Visit
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-secondary-foreground/75">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  {contact.address.line1}
                  <br />
                  {contact.address.city}, {contact.address.state}{" "}
                  {contact.address.zip}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <a
                  href={contact.phoneHref}
                  className="transition-colors hover:text-primary">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-primary">
                  {contact.email}
                </a>
              </li>
            </ul>
            {todayHours && (
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                Open today · {todayHours.label}
              </p>
            )}
          </div>

          {/* Newsletter */}
          <NewsletterForm />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-4 border-t border-secondary-foreground/10 py-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs text-secondary-foreground/50">
            © {currentYear} {legalName}. All rights reserved.
          </p>
          <ul className="flex items-center gap-6">
            {footer.legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs text-secondary-foreground/50 transition-colors hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
