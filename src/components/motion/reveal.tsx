"use client";

import { useInView, type Variants } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import { useSplashDone } from "@/hooks/use-splash-done";

const EASE = [0.22, 1, 0.36, 1] as const;

const variants = {
  /** Text blocks, cards, rows: rise and fade. */
  rise: {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  },
  /** Image frames: settle in from slightly larger. */
  image: {
    hidden: { opacity: 0, scale: 1.03 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: EASE } },
  },
} satisfies Record<string, Variants>;

/**
 * Starts once any part of the element is 8% above the viewport's bottom edge
 * and the splash has handed off, so content already on screen animates as the
 * splash leaves rather than behind it. A pixel trigger (not a share of the
 * element) matters for tall groups: an 8-card grid is never 20% visible on a
 * first screen, which would leave it blank. Only opacity and transform animate;
 * each element animates once.
 */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const ready = useSplashDone();
  return { ref, animate: inView && ready ? "show" : "hidden" };
}

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds. */
  delay?: number;
  variant?: keyof typeof variants;
};

/** Scroll-triggered entrance for one block. Children stay server-rendered. */
export function Reveal({ children, className, delay = 0, variant = "rise" }: RevealProps) {
  const { ref, animate } = useReveal();
  const v = variants[variant];
  return (
    <m.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={animate}
      variants={{ hidden: v.hidden, show: { ...v.show, transition: { ...v.show.transition, delay } } }}
    >
      {children}
    </m.div>
  );
}

/** Staggers its <RevealItem> children (grids, lists, accordions). */
export function RevealGroup({ children, className, stagger = 0.08 }: { children: React.ReactNode; className?: string; stagger?: number }) {
  const { ref, animate } = useReveal();
  return (
    <m.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={animate}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </m.div>
  );
}

/** `as="li"` keeps list markup valid inside a <ul> (the group's variants pass through it). */
export function RevealItem({ children, className, variant = "rise", as = "div" }: Omit<RevealProps, "delay"> & { as?: "div" | "li" }) {
  const Item = as === "li" ? m.li : m.div;
  return (
    <Item className={className} variants={variants[variant]}>
      {children}
    </Item>
  );
}
