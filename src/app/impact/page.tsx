import type { Metadata } from "next";

import { ImpactReport } from "@/features/impact/impact-report";

export const metadata: Metadata = {
  title: "Impact and learning",
  description:
    "What the network has achieved, what it has learned, and the numbers behind both, with every chart available as a table and a CSV download.",
};

export default function ImpactPage() {
  return <ImpactReport />;
}
