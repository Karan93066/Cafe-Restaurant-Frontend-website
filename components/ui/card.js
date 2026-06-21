import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Base card surface. Pass `hoverable` to lift the card and zoom any
 * nested <CardImage> on hover (it adds the `group` class automatically).
 */
export function Card({ children, className = "", hoverable = false, as: Tag = "div", ...props }) {
  return (
    <Tag
      className={cn(
        "rounded-lg border border-border bg-card text-card-foreground shadow-sm transition-all duration-300",
        hoverable && "group hover:-translate-y-1 hover:border-primary/30 hover:shadow-premium",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function CardImage({
  src,
  alt = "",
  className = "",
  aspectClassName = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  priority = false,
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-t-lg", aspectClassName, className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}

export function CardHeader({ children, className = "", ...props }) {
  return (
    <div className={cn("flex items-start justify-between gap-3 p-6 pb-0", className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className = "", as: Tag = "h3", ...props }) {
  return (
    <Tag className={cn("font-display text-xl font-semibold text-foreground", className)} {...props}>
      {children}
    </Tag>
  );
}

export function CardDescription({ children, className = "", ...props }) {
  return (
    <p className={cn("mt-2 text-sm leading-relaxed text-muted-foreground", className)} {...props}>
      {children}
    </p>
  );
}

export function CardContent({ children, className = "", ...props }) {
  return (
    <div className={cn("p-6", className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = "", ...props }) {
  return (
    <div className={cn("flex items-center justify-between gap-3 p-6 pt-0", className)} {...props}>
      {children}
    </div>
  );
}
