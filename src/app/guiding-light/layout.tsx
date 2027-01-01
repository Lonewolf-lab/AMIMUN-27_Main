import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Guiding Light",
  description:
    "Meet the distinguished patrons, advisory committee, and faculty organising committee guiding AMIMUN'27 at Amity University, Noida.",
  keywords: [
    "AMIMUN Guiding Light",
    "AMIMUN patrons",
    "Amity University leadership",
    "AMIMUN organising committee",
    "AMIMUN'27",
  ],
  alternates: {
    canonical: "/guiding-light",
  },
  openGraph: {
    title: "Our Guiding Light | AMIMUN'27",
    description:
      "Patrons, university leaders, and faculty guiding AMIMUN'27 toward global excellence.",
    url: "/guiding-light",
    type: "website",
    images: ["/amimun-logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Guiding Light | AMIMUN'27",
    description:
      "Patrons, university leaders, and faculty guiding AMIMUN'27 toward global excellence.",
    images: ["/amimun-logo.png"],
  },
};

export default function GuidingLightLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
