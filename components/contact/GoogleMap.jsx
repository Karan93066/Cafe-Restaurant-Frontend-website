"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

/**
 * Renders the restaurant's Google Maps embed (no API key required —
 * uses the static q= embed URL stored in config/site.js).
 *
 * Shows a subtle branded skeleton while the iframe loads, then fades
 * it in. The "Open in Maps" link underneath the iframe lets users jump
 * straight into turn-by-turn directions without clicking into the embed.
 */
export function GoogleMap({ className = "", height = "h-[420px]" }) {
  const [loaded, setLoaded] = useState(false);
  const { address } = siteConfig.contact;

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className={cn("relative w-full overflow-hidden rounded-xl border border-border", height)}>
        {/* Loading skeleton */}
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-card">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <MapPin className="h-6 w-6 text-primary" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Loading map…
            </p>
          </div>
        )}

        <iframe
          src={address.embedUrl}
          title={`Map showing ${siteConfig.name} at ${address.full}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          onLoad={() => setLoaded(true)}
          className={cn(
            "h-full w-full border-0 transition-opacity duration-500",
            loaded ? "opacity-100" : "opacity-0"
          )}
        />
      </div>

      {/* Directions footer */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{address.line1}</span>
          {" · "}{address.line2}, {address.city}, {address.state} {address.zip}
        </p>
        <a
          href={address.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary transition-colors hover:underline"
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          Get Directions
        </a>
      </div>
    </div>
  );
}
