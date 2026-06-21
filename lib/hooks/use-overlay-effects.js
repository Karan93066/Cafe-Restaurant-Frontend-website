"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether the component has mounted on the client, so portal-based
 * overlays (Modal, Lightbox) never attempt to access `document` during SSR.
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}

/**
 * Locks page scroll while `isActive` is true, restoring the previous
 * inline overflow value on cleanup.
 */
export function useScrollLock(isActive) {
  useEffect(() => {
    if (!isActive) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isActive]);
}

/**
 * Invokes `onEscape` whenever the Escape key is pressed while `isActive`.
 */
export function useEscapeKey(isActive, onEscape) {
  useEffect(() => {
    if (!isActive) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onEscape?.();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isActive, onEscape]);
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Traps keyboard focus within `containerRef` while `isActive` is true,
 * focusing the container on activation and restoring focus to whatever
 * was previously focused once it deactivates.
 */
export function useFocusTrap(containerRef, isActive) {
  const previouslyFocused = useRef(null);

  useEffect(() => {
    if (!isActive) return undefined;

    previouslyFocused.current = document.activeElement;
    const container = containerRef.current;
    container?.focus();

    const handleKeyDown = (event) => {
      if (event.key !== "Tab" || !container) return;

      const focusable = Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused.current?.focus?.();
    };
  }, [isActive, containerRef]);
}
