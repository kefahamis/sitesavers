"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** "Report a problem with this page": takes the visitor to the barrier form with the page already filled in. */
export function ReportProblemLink({ className, children }: { className?: string; children: ReactNode }) {
  const pathname = usePathname();
  return (
    <Link className={className} href={`/accessibility?page=${encodeURIComponent(pathname)}#report-heading`}>
      {children}
    </Link>
  );
}
