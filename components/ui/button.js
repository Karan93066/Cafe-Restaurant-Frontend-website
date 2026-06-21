"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const baseClasses =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

const variantClasses = {
  primary: "rounded-md bg-primary text-primary-foreground shadow-premium hover:scale-[1.02]",
  secondary: "rounded-md bg-secondary text-secondary-foreground hover:scale-[1.02]",
  outline:
    "rounded-md border border-border bg-transparent text-foreground hover:border-primary/60 hover:text-primary",
  ghost:
    "rounded-md border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/20",
  link: "group bg-transparent p-0 text-foreground",
};

const sizeClasses = {
  sm: "px-5 py-2.5 text-[11px]",
  md: "px-7 py-3.5",
  lg: "px-9 py-4 text-sm",
};

/**
 * Renders an <a> (via next/link) when `href` is provided, otherwise a
 * native <button>. Both share the same visual variants/sizes so callers
 * never need to think about the underlying element.
 */
export const Button = forwardRef(function Button(
  {
    children,
    href,
    variant = "primary",
    size = "md",
    icon: Icon,
    iconPosition = "right",
    isLoading = false,
    disabled = false,
    className = "",
    type = "button",
    ...props
  },
  ref
) {
  const isLinkVariant = variant === "link";

  const classes = cn(
    baseClasses,
    variantClasses[variant] || variantClasses.primary,
    !isLinkVariant && (sizeClasses[size] || sizeClasses.md),
    className
  );

  const label = isLinkVariant ? (
    <span className="relative">
      {children}
      <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
    </span>
  ) : (
    children
  );

  const content = (
    <>
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {!isLoading && Icon && iconPosition === "left" && <Icon className="h-4 w-4" aria-hidden="true" />}
      {label}
      {!isLoading && Icon && iconPosition === "right" && <Icon className="h-4 w-4" aria-hidden="true" />}
    </>
  );

  if (href && !disabled && !isLoading) {
    return (
      <Link href={href} ref={ref} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button ref={ref} type={type} disabled={disabled || isLoading} className={classes} {...props}>
      {content}
    </button>
  );
});
