"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useSheet } from "@/components/CaseSheet";

/**
 * A link to another case study. Case studies only render inside the sheet, so this
 * hands the swap to it: the current case fades out, the route is replaced, and the
 * next case settles in, all in the same container. Modified clicks (new tab) stay
 * normal links; a new tab opens the homepage with that case's sheet open.
 */
export default function CaseLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const sheet = useSheet();
  return (
    <Link
      href={href}
      replace
      scroll={false}
      className={className}
      onClick={(e) => {
        if (!sheet || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        sheet.goTo(href);
      }}
    >
      {children}
    </Link>
  );
}
