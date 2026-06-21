import { cn } from "@/lib/utils";

const sizeClasses = {
  sm: "max-w-3xl",
  default: "max-w-7xl",
  lg: "max-w-[1400px]",
  full: "max-w-none",
};

/**
 * Horizontal layout wrapper. Use `size` to cap content width:
 * "sm" for narrow prose, "default" for most sections, "lg" for wide
 * grids/galleries, "full" for edge-to-edge content.
 */
export function Container({ children, size = "default", className = "", as: Tag = "div", ...props }) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-5 sm:px-6 lg:px-8 xl:px-10",
        sizeClasses[size] || sizeClasses.default,
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
