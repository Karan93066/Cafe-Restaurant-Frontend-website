import { z } from "zod";

const today = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export const reservationSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name is too long"),

  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name is too long"),

  email: z
    .string()
    .email("Please enter a valid email address"),

  phone: z
    .string()
    .min(7, "Please enter a valid phone number")
    .max(20, "Phone number is too long"),

  date: z
    .string()
    .min(1, "Please select a date")
    .refine((val) => {
      const selected = new Date(val + "T00:00:00");
      return selected >= today();
    }, "Reservation date must be today or in the future"),

  time: z
    .string()
    .min(1, "Please select a time"),

  guests: z
    .string()
    .min(1, "Please select number of guests"),

  occasion: z
    .string()
    .optional(),

  notes: z
    .string()
    .max(500, "Special requests must be under 500 characters")
    .optional(),
});

/** Format a validated reservation object into a WhatsApp pre-fill message. */
export function buildWhatsAppMessage(data) {
  const lines = [
    `Hi, I'd like to book a table at Ember & Oak.`,
    ``,
    `Name: ${data.firstName} ${data.lastName}`,
    `Date: ${data.date}`,
    `Time: ${data.time}`,
    `Guests: ${data.guests}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
  ];

  if (data.occasion && data.occasion !== "None") {
    lines.push(`Occasion: ${data.occasion}`);
  }

  if (data.notes?.trim()) {
    lines.push(`Notes: ${data.notes.trim()}`);
  }

  return encodeURIComponent(lines.join("\n"));
}
