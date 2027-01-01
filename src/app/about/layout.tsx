import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why AMIMUN",
  description:
    "Discover the 16-year legacy of AMIMUN, core diplomatic pillars, conference highlights, and frequently asked questions for AMIMUN'27 at Amity University, Noida.",
  keywords: [
    "Why AMIMUN",
    "AMIMUN'27",
    "Amity International Model United Nations",
    "MUN conference Noida",
    "AMIMUN legacy",
    "AMIMUN FAQ",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "Why AMIMUN | AMIMUN'27",
    description:
      "Explore AMIMUN's legacy, pillars of diplomacy, conference experience, and delegate FAQs for the 16th Edition.",
    url: "/about",
    type: "website",
    images: ["/amimun-logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why AMIMUN | AMIMUN'27",
    description:
      "Explore AMIMUN's legacy, pillars of diplomacy, conference experience, and delegate FAQs for the 16th Edition.",
    images: ["/amimun-logo.png"],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
