"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  CheckCircle,
  ChevronDown,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { contactSchema } from "@/lib/schemas/contact";
import { cn } from "@/lib/utils";

/* ─── micro helpers ───────────────────────────────────────────────── */

function FieldError({ message }) {
  if (!message) return null;
  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-1.5 text-xs font-medium text-destructive"
      role="alert">
      {message}
    </motion.p>
  );
}

function Label({ htmlFor, children, required }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
      {children}
      {required && (
        <span className="ml-1 text-primary" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

const inputBase =
  "w-full rounded-md border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50";

const inputError =
  "border-destructive/60 focus:border-destructive/60 focus:ring-destructive/20";

const MESSAGE_MAX = 1000;

/* ─── main component ───────────────────────────────────────────────── */

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const { contactPage, contact } = siteConfig;

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const messageValue = watch("message") ?? "";
  const charCount = messageValue.length;

  const onSubmit = async (_data) => {
    // In production: POST to /api/contact
    await new Promise((r) => setTimeout(r, 600)); // simulate network
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-6 py-12 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle className="h-8 w-8 text-primary" />
        </span>
        <div>
          <h2 className="font-display text-3xl font-semibold text-foreground">
            Message Sent
          </h2>
          <p className="mt-3 max-w-sm text-base text-muted-foreground">
            Thanks, {getValues("firstName")}. We&apos;ve received your message
            about{" "}
            <strong className="text-foreground">
              &quot;{getValues("subject")}&quot;
            </strong>{" "}
            and will reply to{" "}
            <strong className="text-foreground">{getValues("email")}</strong>{" "}
            within one business day.
          </p>
        </div>
        <Button
          variant="outline"
          size="md"
          onClick={() => setSubmitted(false)}
          className="mt-2">
          Send Another Message
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
      {/* ── Name ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="firstName" required>
            First Name
          </Label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="firstName"
              type="text"
              autoComplete="given-name"
              placeholder="Adrian"
              {...register("firstName")}
              className={cn(inputBase, "pl-10", errors.firstName && inputError)}
            />
          </div>
          <FieldError message={errors.firstName?.message} />
        </div>

        <div>
          <Label htmlFor="lastName" required>
            Last Name
          </Label>
          <input
            id="lastName"
            type="text"
            autoComplete="family-name"
            placeholder="Moreau"
            {...register("lastName")}
            className={cn(inputBase, errors.lastName && inputError)}
          />
          <FieldError message={errors.lastName?.message} />
        </div>
      </div>

      {/* ── Contact details ───────────────────────────────── */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="email" required>
            Email
          </Label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              {...register("email")}
              className={cn(inputBase, "pl-10", errors.email && inputError)}
            />
          </div>
          <FieldError message={errors.email?.message} />
        </div>

        <div>
          <Label htmlFor="phone">Phone (Optional)</Label>
          <div className="relative">
            <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 (415) 000-0000"
              {...register("phone")}
              className={cn(inputBase, "pl-10", errors.phone && inputError)}
            />
          </div>
          <FieldError message={errors.phone?.message} />
        </div>
      </div>

      {/* ── Subject ───────────────────────────────────────── */}
      <div>
        <Label htmlFor="subject" required>
          Subject
        </Label>
        <div className="relative">
          <MessageSquare className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <select
            id="subject"
            {...register("subject")}
            className={cn(
              inputBase,
              "cursor-pointer appearance-none pl-10 pr-10",
              errors.subject && inputError,
            )}>
            <option value="">Select a subject…</option>
            {contactPage.subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.subject?.message} />
      </div>

      {/* ── Message ───────────────────────────────────────── */}
      <div>
        <div className="mb-1.5 flex items-end justify-between">
          <Label htmlFor="message" required>
            Message
          </Label>
          <span
            className={cn(
              "text-xs tabular-nums",
              charCount > MESSAGE_MAX * 0.9
                ? "font-semibold text-destructive"
                : "text-muted-foreground",
            )}>
            {charCount}/{MESSAGE_MAX}
          </span>
        </div>
        <textarea
          id="message"
          rows={6}
          placeholder="Tell us how we can help…"
          {...register("message")}
          className={cn(inputBase, "resize-none", errors.message && inputError)}
        />
        <FieldError message={errors.message?.message} />
      </div>

      {/* ── Privacy note ──────────────────────────────────── */}
      <p className="text-xs leading-relaxed text-muted-foreground">
        By submitting this form you agree that we may use your details to
        respond to your enquiry. We never share your information with third
        parties. See our{" "}
        <a href="/privacy" className="underline hover:text-foreground">
          privacy policy
        </a>
        .
      </p>

      {/* ── Submit ────────────────────────────────────────── */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={isSubmitting}
        icon={Send}
        iconPosition="right"
        className="w-full sm:w-auto">
        Send Message
      </Button>
    </form>
  );
}
