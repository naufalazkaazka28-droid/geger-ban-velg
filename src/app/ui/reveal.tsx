"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  as?: "div" | "section";
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  "aria-labelledby"?: string;
};

export default function Reveal({
  as = "div",
  children,
  className,
  delay = 0,
  id,
  "aria-labelledby": labelledBy,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? false : { opacity: 0, y: 22 };
  const motionProps = {
    className,
    id,
    "aria-labelledby": labelledBy,
    "data-motion-reveal": "",
    initial,
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    animate: reduceMotion ? { opacity: 1 } : undefined,
    viewport: { once: true, amount: 0.16 },
    transition: { duration: 0.62, delay, ease: "easeOut" as const },
  };

  return as === "section" ? (
    <motion.section {...motionProps}>{children}</motion.section>
  ) : (
    <motion.div {...motionProps}>{children}</motion.div>
  );
}
