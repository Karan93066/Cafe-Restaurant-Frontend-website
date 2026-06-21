"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useFocusTrap, useMounted, useScrollLock } from "@/lib/hooks/use-overlay-effects";

const slideVariants = {
  enter: (direction) => ({ opacity: 0, x: direction > 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0 },
  exit: (direction) => ({ opacity: 0, x: direction > 0 ? -60 : 60 }),
};

/**
 * Full-screen image viewer for an array of `{ src, alt }` images.
 * Supports click-through navigation, ArrowLeft/ArrowRight/Escape keys,
 * and a thumbnail strip for direct selection on larger screens.
 */
export function Lightbox({ images = [], initialIndex = 0, isOpen, onClose }) {
  const mounted = useMounted();
  const panelRef = useRef(null);
  const [index, setIndex] = useState(initialIndex);
  const [direction, setDirection] = useState(0);

  useScrollLock(isOpen);
  useFocusTrap(panelRef, isOpen);

  useEffect(() => {
    if (isOpen) setIndex(initialIndex);
  }, [isOpen, initialIndex]);

  const goTo = (nextIndex, dir) => {
    setDirection(dir);
    setIndex(() => {
      const total = images.length;
      return (nextIndex + total) % total;
    });
  };

  const goNext = () => goTo(index + 1, 1);
  const goPrev = () => goTo(index - 1, -1);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, index, images.length]);

  if (!mounted || images.length === 0) return null;

  const current = images[index];

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          tabIndex={-1}
          className="fixed inset-0 z-[95] flex flex-col bg-black/95 outline-none"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0"
            onClick={onClose}
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-center justify-between px-5 py-5 text-white/80 sm:px-8">
            <span className="text-xs uppercase tracking-[0.2em]">
              {index + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-white/40 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="relative z-10 flex flex-1 items-center justify-center px-4 sm:px-16">
            {images.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-white/40 hover:bg-white/15 sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <div className="relative h-[65vh] w-full max-w-4xl overflow-hidden">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={current.src}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image src={current.src} alt={current.alt || ""} fill sizes="90vw" className="object-contain" priority />
                </motion.div>
              </AnimatePresence>
            </div>

            {images.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-white/40 hover:bg-white/15 sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {current.alt && (
            <p className="relative z-10 mx-auto mb-4 max-w-2xl px-6 text-center text-sm text-white/70">{current.alt}</p>
          )}

          {images.length > 1 && (
            <div className="relative z-10 mb-6 hidden justify-center gap-2 overflow-x-auto px-6 sm:flex">
              {images.map((image, i) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => goTo(i, i > index ? 1 : -1)}
                  aria-label={`Go to image ${i + 1}`}
                  className={cn(
                    "relative h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all",
                    i === index ? "border-primary opacity-100" : "border-transparent opacity-50 hover:opacity-80"
                  )}
                >
                  <Image src={image.src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
