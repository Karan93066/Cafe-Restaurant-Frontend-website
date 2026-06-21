/**
 * Shared Framer Motion variants and helpers. Components should import
 * from here instead of redefining animation objects inline, so motion
 * across the site stays consistent and easy to tune in one place.
 */

export const easing = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.65, 0, 0.35, 1],
};

export const viewportOnce = { once: true, margin: "-80px" };

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: easing.out } },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easing.out } },
};

export const fadeDown = {
  hidden: { opacity: 0, y: -28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easing.out } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: easing.out } },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -36 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easing.out } },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 36 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easing.out } },
};

/**
 * Returns a container variant that staggers its children's own
 * "hidden"/"visible" variants. Pair with <StaggerGroup> / <StaggerItem>.
 */
export function staggerContainer(staggerDelay = 0.12, initialDelay = 0) {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: staggerDelay, delayChildren: initialDelay },
    },
  };
}

export const variants = {
  fadeIn,
  fadeUp,
  fadeDown,
  scaleIn,
  slideInLeft,
  slideInRight,
};
