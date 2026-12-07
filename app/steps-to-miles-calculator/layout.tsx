import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/site.config";
import { constructSocialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Steps to Miles Calculator – Convert Steps to Miles & KM",
  },
  description:
    "Convert steps to miles & km instantly. Free calculator adjusts for your height and stride. Includes charts for 1,000 to 30,000 steps.",
  keywords: [
    "steps to miles",
    "miles to steps",
    "steps to km",
    "km to steps",
    "steps to miles chart",
  ],
  alternates: {
    canonical: `${siteConfig.CANONICAL_URL}/steps-to-miles-calculator`,
  },
  ...constructSocialMetadata({
    title: "Steps to Miles Calculator – Convert Steps to Miles & KM",
    description:
      "Convert steps to miles & km instantly. Free calculator adjusts for your height and stride. Includes charts for 1,000 to 30,000 steps.",
    url: `${siteConfig.CANONICAL_URL}/steps-to-miles-calculator`,
  }),
};

export default function StepsToMilesLayout({ children }: { children: ReactNode }) {
  return children;
}
