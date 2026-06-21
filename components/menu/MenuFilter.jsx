"use client";

import { Search, X } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { getIcon } from "@/lib/icon-map";

/**
 * Fully controlled filter bar: search input, category pills (with a
 * shared sliding active-pill background), and multi-select dietary tag
 * chips. All state lives in the parent (MenuGrid) — this component only
 * renders props and calls the provided handlers.
 */
export function MenuFilter({
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  availableTags,
  activeTags,
  onTagToggle,
  resultCount,
  hasActiveFilters,
  onClearFilters,
}) {
  return (
    <div className="flex flex-col gap-6">
      <div className="relative mx-auto w-full max-w-md">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <input
          type="text"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search the menu..."
          aria-label="Search the menu"
          className="w-full rounded-md border border-border bg-card py-3 pl-11 pr-10 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-ring"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {categories.map((category) => {
          const isActive = category.id === activeCategory;
          const Icon = category.icon ? getIcon(category.icon) : null;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onCategoryChange(category.id)}
              aria-pressed={isActive}
              className={cn(
                "relative flex items-center gap-2 rounded-md px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors",
                isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="menu-page-category-tab"
                  className="absolute inset-0 rounded-md bg-primary"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              {Icon && <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />}
              <span className="relative z-10">{category.name}</span>
            </button>
          );
        })}
      </div>

      {availableTags.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2">
          {availableTags.map((tag) => {
            const isActive = activeTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onTagToggle(tag)}
                aria-pressed={isActive}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors",
                  isActive
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                )}
              >
                {tag}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground">
        <span>
          {resultCount} {resultCount === 1 ? "dish" : "dishes"}
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="font-semibold uppercase tracking-[0.1em] text-primary transition-colors hover:underline"
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}
