import type { ReactNode } from "react";
import CaseSheet from "@/components/CaseSheet";

/**
 * The sheet lives in this layout, not in the [slug] page, so it stays mounted while
 * the case inside it changes: "Next" swaps the content, not the container.
 */
export default function CaseSheetLayout({ children }: { children: ReactNode }) {
  return <CaseSheet>{children}</CaseSheet>;
}
