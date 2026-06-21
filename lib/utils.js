import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind class names safely, resolving conflicting utility
 * classes (e.g. two different padding values) in the order they're passed.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Formats a numeric price as a USD currency string.
 * Whole numbers render without decimals (e.g. $16), fractional
 * prices keep two decimal places (e.g. $4.50).
 */
export function formatCurrency(value, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

/**
 * Converts a string into a URL-safe, lowercase, hyphenated slug.
 */
export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Returns the `hours` entry (from config/site.js) matching today's day
 * of the week, or null if no match is found.
 */
export function getTodayHours(hours) {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const todayName = days[new Date().getDay()];
  return hours.find((entry) => entry.day === todayName) || null;
}
