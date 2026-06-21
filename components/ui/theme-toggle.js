"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Dark/light mode toggle.
 *
 * variant="default" — theme-aware styling, intended for use on top of
 *   regular page backgrounds (e.g. inside a future Header component).
 * variant="ghost" — fixed light styling intended for use directly on top
 *   of dark photography (e.g. the homepage hero), where it must stay
 *   legible regardless of the active site theme.
 */
export function ThemeToggle({ className = "", variant = "default" }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const baseClasses =
    "relative flex h-10 w-10 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  const variantClasses =
    variant === "ghost"
      ? "border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/20 focus-visible:ring-white/60 focus-visible:ring-offset-transparent"
      : "border border-border bg-card text-foreground hover:border-primary/50 hover:text-primary focus-visible:ring-primary/50 focus-visible:ring-offset-background";

  if (!mounted) {
    return (
      <div
        className={cn(baseClasses, variantClasses, "animate-pulse", className)}
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(baseClasses, variantClasses, className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ y: -12, opacity: 0, rotate: -90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 12, opacity: 0, rotate: 90 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="flex"
        >
          {isDark ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
