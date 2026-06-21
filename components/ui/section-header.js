import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

/**
 * Consistent eyebrow + title + subtitle block used at the top of every
 * major section. Reuses the same diamond-bullet eyebrow motif as the
 * homepage hero so the brand's signature detail recurs site-wide.
 *
 * tone="default" assumes a bg-background/bg-card surface.
 * tone="inverted" assumes a bg-secondary (or other dark) surface and
 * swaps text colors to stay legible.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "default",
  className = "",
  titleClassName = "",
}) {
  const isLeft = align === "left";
  const isInverted = tone === "inverted";
  const titleColor = isInverted ? "text-secondary-foreground" : "text-foreground";
  const mutedColor = isInverted ? "text-secondary-foreground/70" : "text-muted-foreground";

  return (
    <div className={cn("flex flex-col", isLeft ? "items-start text-left" : "items-center text-center", className)}>
      {eyebrow && (
        <Reveal variant="fadeUp" className={cn("mb-4 flex items-center gap-3", isLeft ? "" : "justify-center")}>
          <span className="h-2 w-2 rotate-45 bg-primary" aria-hidden="true" />
          <span className={cn("text-xs font-semibold uppercase tracking-[0.3em]", mutedColor)}>{eyebrow}</span>
        </Reveal>
      )}

      <Reveal variant="fadeUp" delay={0.1}>
        <h2 className={cn("font-display text-4xl font-semibold leading-tight sm:text-5xl", titleColor, titleClassName)}>
          {title}
        </h2>
      </Reveal>

      {subtitle && (
        <Reveal variant="fadeUp" delay={0.2}>
          <p className={cn("mt-4 max-w-2xl text-base leading-relaxed sm:text-lg", mutedColor, isLeft ? "" : "mx-auto")}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
