"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";

/**
 * Full-viewport loading state. Used as the App Router's loading.js
 * boundary, and reusable anywhere else a branded loading state is needed.
 */
export function LoadingScreen() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-4"
      >
        <span className="font-display text-3xl italic text-foreground">{siteConfig.shortName}</span>

        <div className="relative h-px w-20 bg-border">
          {!shouldReduceMotion && (
            <motion.span
              className="ember-glow absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-primary"
              animate={{ left: ["0%", "92%", "0%"] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}
