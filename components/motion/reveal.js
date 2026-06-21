"use client";

import { motion, useReducedMotion } from "framer-motion";
import { staggerContainer, variants } from "@/lib/animations";

const reducedVariant = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
};

/**
 * Wraps content in a scroll-triggered reveal animation.
 *
 *   <Reveal variant="fadeUp" delay={0.1}>...</Reveal>
 *
 * Automatically renders content fully visible (no motion) when the user
 * has requested reduced motion.
 */
export function Reveal({
  children,
  as = "div",
  variant = "fadeUp",
  delay = 0,
  className = "",
  once = true,
  margin = "-80px",
}) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;
  const chosenVariant = shouldReduceMotion ? reducedVariant : variants[variant] || variants.fadeUp;

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin }}
      variants={chosenVariant}
      transition={{ delay }}
      className={className}
    >
      {children}
    </Component>
  );
}

/**
 * Orchestrates a staggered reveal across its <StaggerItem> children.
 *
 *   <StaggerGroup staggerDelay={0.1}>
 *     <StaggerItem>...</StaggerItem>
 *     <StaggerItem>...</StaggerItem>
 *   </StaggerGroup>
 */
export function StaggerGroup({
  children,
  as = "div",
  staggerDelay = 0.12,
  initialDelay = 0,
  className = "",
  once = true,
  margin = "-80px",
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin }}
      variants={staggerContainer(staggerDelay, initialDelay)}
      className={className}
    >
      {children}
    </Component>
  );
}

/**
 * A single animated child of <StaggerGroup>. Must be rendered inside a
 * StaggerGroup to inherit its "hidden"/"visible" orchestration.
 */
export function StaggerItem({ children, as = "div", variant = "fadeUp", className = "" }) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;
  const chosenVariant = shouldReduceMotion ? reducedVariant : variants[variant] || variants.fadeUp;

  return (
    <Component variants={chosenVariant} className={className}>
      {children}
    </Component>
  );
}
