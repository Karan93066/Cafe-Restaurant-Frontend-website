"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Thin client-side wrapper around next-themes so the rest of the app
 * can import a single, project-owned ThemeProvider component.
 */
export function ThemeProvider({ children, ...props }) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
