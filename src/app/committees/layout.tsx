import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Committees",
  description:
    "Explore all 14 online and offline committees at AMIMUN'27 — including UNCTC, UNOOSA, UNGA-SOCHUM, UNICEF, UNHRC, Lok Sabha, UNGA-ECOFIN, UNGA-DISEC, UNCSW, AIPPM, IP, ECOSOC, WHO, and UNODC.",
  keywords: [
    "AMIMUN'27 committees",
    "MUN committees",
    "UNCTC",
    "UNOOSA",
    "UNGA-SOCHUM",
    "UNICEF",
    "UNHRC",
    "Lok Sabha",
    "UNGA-ECOFIN",
    "UNGA-DISEC",
    "UNCSW",
    "AIPPM",
    "International Press",
    "ECOSOC",
    "WHO",
    "UNODC",
  ],
  alternates: {
    canonical: "/committees",
  },
  openGraph: {
    title: "Committees | AMIMUN'27",
    description:
      "Browse all 14 online and offline committees and their agendas for AMIMUN'27.",
    url: "/committees",
    type: "website",
    images: ["/amimun-logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Committees | AMIMUN'27",
    description:
      "Browse all 14 online and offline committees and their agendas for AMIMUN'27.",
    images: ["/amimun-logo.png"],
  },
};

export default function CommitteesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
