"use client";

import { LazyMotion, MotionConfig } from "motion/react";

const loadFeatures = () => import("./features").then((mod) => mod.default);

/**
 * Framer Motion setup for the whole site: features load after hydration
 * (`m` components only; `strict` rejects the heavier `motion` components) and
 * transform animations switch off for visitors who prefer reduced motion.
 */
export function MotionProviders({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
