"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Expand } from "lucide-react";
import { Lightbox } from "@/components/ui/lightbox";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

/**
 * Category-filtered photo grid laid out with native CSS columns (a
 * dependency-free masonry technique: `columns-*` + `break-inside-avoid`
 * lets each tile keep its own intrinsic aspect ratio instead of being
 * forced into a uniform grid cell). Clicking a tile opens the shared
 * <Lightbox> from components/ui/lightbox.js, passed only the
 * currently-filtered images so prev/next stays within the active category.
 */
export function GalleryGrid() {
  const images = siteConfig.gallery;
  const shouldReduceMotion = useReducedMotion();

  const categories = useMemo(() => ["All", ...new Set(images.map((image) => image.category))], [images]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);

  const filteredImages = useMemo(
    () => (activeCategory === "All" ? images : images.filter((image) => image.category === activeCategory)),
    [images, activeCategory]
  );

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setActiveIndex(null);
  };

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {categories.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              aria-pressed={isActive}
              className={cn(
                "relative rounded-md px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors",
                isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="gallery-category-tab"
                  className="absolute inset-0 rounded-md bg-primary"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={activeCategory}
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4"
      >
        {filteredImages.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open image: ${image.alt}`}
            className="group relative mb-4 block w-full overflow-hidden rounded-lg break-inside-avoid"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 23vw, (min-width: 640px) 31vw, 48vw"
              className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-sm">
              {image.category}
            </span>
            <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/30">
              <Expand
                className="h-6 w-6 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
            </span>
          </button>
        ))}
      </motion.div>

      <Lightbox
        images={filteredImages}
        initialIndex={activeIndex ?? 0}
        isOpen={activeIndex !== null}
        onClose={() => setActiveIndex(null)}
      />
    </div>
  );
}
