import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advisory Board & Team",
  description:
    "Read messages from the AMIMUN'27 Advisory Board and meet the leadership mentoring delegates toward diplomacy and dialogue.",
  keywords: [
    "AMIMUN Advisory Board",
    "AMIMUN team",
    "AMIMUN'27",
    "AMIMUN leadership",
    "Amity MUN Secretariat",
  ],
  alternates: {
    canonical: "/team",
  },
  openGraph: {
    title: "Advisory Board & Team | AMIMUN'27",
    description:
      "Messages and profiles from the Advisory Board guiding AMIMUN'27.",
    url: "/team",
    type: "website",
    images: ["/amimun-logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Advisory Board & Team | AMIMUN'27",
    description:
      "Messages and profiles from the Advisory Board guiding AMIMUN'27.",
    images: ["/amimun-logo.png"],
  },
};

export default function TeamLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
