"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { shouldSkipRouteFade } from "@/lib/route-fade";

/**
 * Route-level enter transition. App Router re-mounts template.tsx on every
 * navigation, so each page fades and rises into place. Nav and Footer live in
 * layout.tsx and stay put. Respects reduced-motion.
 *
 * No fade for case studies (the sheet has its own motion, and /work/<slug> is just
 * the homepage with the sheet open), or when the sheet asked to skip it.
 */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const [skip] = useState(() => pathname.startsWith("/work/") || shouldSkipRouteFade());
  return (
    <motion.div
      initial={reduce || skip ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
