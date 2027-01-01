import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beyond AMIMUN",
  description:
    "Look beyond the three-day conference into AMIMUN's club ecosystem, delegate preparation journey, and year-round diplomatic initiatives at Amity University, Noida.",
  keywords: [
    "Beyond AMIMUN",
    "AMIMUN Club",
    "AMIMUN'27",
    "Delegate preparation",
    "Amity University MUN society",
  ],
  alternates: {
    canonical: "/beyond-amimun",
  },
  openGraph: {
    title: "Beyond AMIMUN | AMIMUN'27",
    description:
      "Explore AMIMUN's club ecosystem, delegate preparation phases, and initiatives extending beyond the conference.",
    url: "/beyond-amimun",
    type: "website",
    images: ["/amimun-logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beyond AMIMUN | AMIMUN'27",
    description:
      "Explore AMIMUN's club ecosystem, delegate preparation phases, and initiatives extending beyond the conference.",
    images: ["/amimun-logo.png"],
  },
};

export default function BeyondAmimunLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
