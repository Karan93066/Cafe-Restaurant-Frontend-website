"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle,
  ChevronDown,
  Clock,
  Mail,
  MessageCircle,
  Phone,
  User,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import {
  buildWhatsAppMessage,
  reservationSchema,
} from "@/lib/schemas/reservation";
import { cn } from "@/lib/utils";

/* ─── tiny sub-components ─────────────────────────────────────────── */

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
  "w-full min-w-0 max-w-full rounded-md border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50";

const inputError =
  "border-destructive/60 focus:border-destructive/60 focus:ring-destructive/20";

/* ─── main component ───────────────────────────────────────────────── */

export function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState(null);

  const { reservation, contact } = siteConfig;

  // min date = today in YYYY-MM-DD
  const minDate = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "",
      occasion: "None",
      notes: "",
    },
  });

  /* Build a WhatsApp URL from the current (valid) form data */
  const handleWhatsApp = async () => {
    // Run validation first so empty required fields are flagged
    const valid = await handleSubmit((data) => {
      const msg = buildWhatsAppMessage(data);
      const url = `${contact.whatsappHref}?text=${msg}`;
      setWhatsappUrl(url);
      setSubmitted(true);
    })();
    return valid;
  };

  /* "Email" submission — in production this hits an API route */
  const onSubmit = async (data) => {
    const msg = buildWhatsAppMessage(data);
    setWhatsappUrl(`${contact.whatsappHref}?text=${msg}`);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-6 py-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle className="h-8 w-8 text-primary" />
        </span>

        <div>
          <h2 className="font-display text-3xl font-semibold text-foreground">
            Request Received
          </h2>
          <p className="mt-3 max-w-sm text-base text-muted-foreground">
            Thank you, {getValues("firstName")}. We&apos;ll confirm your table
            at <strong className="text-foreground">{getValues("time")}</strong>{" "}
            on <strong className="text-foreground">{getValues("date")}</strong>{" "}
            for{" "}
            <strong className="text-foreground">{getValues("guests")}</strong>{" "}
            guest
            {getValues("guests") !== "1" ? "s" : ""} via email shortly.
          </p>
        </div>

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-opacity hover:opacity-90">
            <MessageCircle className="h-4 w-4" />
            Also Send via WhatsApp
          </a>
        )}

        <Button
          variant="outline"
          size="md"
          onClick={() => setSubmitted(false)}
          className="mt-2">
          Make Another Reservation
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      {/* ── Personal details ─────────────────────────────── */}
      <fieldset>
        <legend className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
          <User className="h-4 w-4 text-primary" />
          Your Details
        </legend>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="firstName" required>
              First Name
            </Label>
            <input
              id="firstName"
              type="text"
              autoComplete="given-name"
              placeholder="Adrian"
              {...register("firstName")}
              className={cn(inputBase, errors.firstName && inputError)}
            />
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
            <Label htmlFor="phone" required>
              Phone
            </Label>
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
      </fieldset>

      <div className="border-t border-border" />

      {/* ── Booking details ───────────────────────────────── */}
      <fieldset>
        <legend className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
          <CalendarDays className="h-4 w-4 text-primary" />
          Booking Details
        </legend>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Date */}
          <div>
            <Label htmlFor="date" required>
              Date
            </Label>
            <div className="relative">
              <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="date"
                type="date"
                min={minDate}
                {...register("date")}
                className={cn(
                  inputBase,
                  "pl-10 [color-scheme:dark]",
                  errors.date && inputError,
                )}
              />
            </div>
            <FieldError message={errors.date?.message} />
          </div>

          {/* Time */}
          <div>
            <Label htmlFor="time" required>
              Time
            </Label>
            <div className="relative">
              <Clock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                id="time"
                {...register("time")}
                className={cn(
                  inputBase,
                  "cursor-pointer appearance-none pl-10 pr-10",
                  errors.time && inputError,
                )}>
                <option value="">Select a time</option>
                {reservation.timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.time?.message} />
          </div>

          {/* Guests */}
          <div>
            <Label htmlFor="guests" required>
              Guests
            </Label>
            <div className="relative">
              <Users className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                id="guests"
                {...register("guests")}
                className={cn(
                  inputBase,
                  "cursor-pointer appearance-none pl-10 pr-10",
                  errors.guests && inputError,
                )}>
                <option value="">Number of guests</option>
                {reservation.partySizes.map((size) => (
                  <option key={size} value={size}>
                    {size} {size === "1" ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.guests?.message} />
          </div>

          {/* Occasion */}
          <div className="sm:col-span-2 lg:col-span-3">
            <Label htmlFor="occasion">Occasion (Optional)</Label>
            <div className="relative">
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                id="occasion"
                {...register("occasion")}
                className={cn(
                  inputBase,
                  "cursor-pointer appearance-none pr-10",
                )}>
                {reservation.occasions.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </fieldset>

      <div className="border-t border-border" />

      {/* ── Special requests ──────────────────────────────── */}
      <fieldset>
        <legend className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
          Special Requests
        </legend>
        <div>
          <Label htmlFor="notes">Notes (Optional)</Label>
          <textarea
            id="notes"
            rows={4}
            placeholder="Dietary requirements, seating preferences, anything we should know…"
            {...register("notes")}
            className={cn(inputBase, "resize-none", errors.notes && inputError)}
          />
          <FieldError message={errors.notes?.message} />
        </div>
      </fieldset>

      {/* ── Policy notice ─────────────────────────────────── */}
      <div className="rounded-md border border-border bg-muted/30 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
        <p>
          <span className="font-semibold text-foreground">Policy: </span>
          {reservation.policy}
        </p>
        <p className="mt-1">{reservation.depositNote}</p>
      </div>

      {/* ── Actions ───────────────────────────────────────── */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isSubmitting}
          className="flex-1"
          icon={CalendarDays}
          iconPosition="left">
          Confirm Reservation
        </Button>

        <button
          type="button"
          onClick={handleWhatsApp}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#25D366] px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/60">
          <MessageCircle className="h-4 w-4" />
          Book via WhatsApp
        </button>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Large parties (7+)?{" "}
        <a
          href={contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-primary hover:underline">
          Contact us directly on WhatsApp
        </a>{" "}
        or call{" "}
        <a
          href={contact.phoneHref}
          className="font-semibold text-primary hover:underline">
          {contact.phoneDisplay}
        </a>
        .
      </p>
    </form>
  );
}
