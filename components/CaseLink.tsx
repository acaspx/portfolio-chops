"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useSheet } from "@/components/CaseSheet";

/**
 * A link to another case study.
 *  - Inside the sheet, it hands the swap to the sheet: the current case fades out,
 *    the route is replaced, the next case settles in, all in the same container.
 *  - On a full case page (reached by a direct link), it's a plain page load, so the
 *    next case is a full page too instead of a sheet over this one. (A client-side
 *    link would be caught by the sheet's intercepting route.)
 */
export default function CaseLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const sheet = useSheet();
  if (!sheet)
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  return (
    <Link
      href={href}
      replace
      scroll={false}
      className={className}
      onClick={(e) => {
        // Let modified clicks (new tab, etc.) behave like a normal link.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        sheet.goTo(href);
      }}
    >
      {children}
    </Link>
  );
}
