import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ALL_COMMITTEES,
  OFFLINE_COMMITTEES,
  ONLINE_COMMITTEES,
  getCommitteeBySlug,
} from "@/content/committees";
import styles from "./page.module.css";

interface CommitteePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ALL_COMMITTEES.map((committee) => ({ slug: committee.slug }));
}

export async function generateMetadata({
  params,
}: CommitteePageProps): Promise<Metadata> {
  const { slug } = await params;
  const committee = getCommitteeBySlug(slug);

  if (!committee) {
    return { title: "Committee Not Found" };
  }

  const description = `${committee.fullName} (${committee.mode}) — ${committee.agenda}`;
  const path = `/committees/${committee.slug}`;

  return {
    title: committee.name,
    description,
    keywords: [
      committee.name,
      committee.fullName,
      "AMIMUN'27",
      "AMIMUN committees",
      `${committee.mode} MUN committee`,
      "Amity International Model United Nations",
    ],
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: `${committee.name} — ${committee.fullName} | AMIMUN'27`,
      description,
      url: path,
      type: "website",
      images: [
        {
          url: committee.logo,
          alt: `${committee.name} emblem`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${committee.name} | AMIMUN'27`,
      description,
      images: [committee.logo],
    },
  };
}

export default async function CommitteePage({ params }: CommitteePageProps) {
  const { slug } = await params;
  const committee = getCommitteeBySlug(slug);

  if (!committee) {
    notFound();
  }

  const group =
    committee.mode === "Online" ? ONLINE_COMMITTEES : OFFLINE_COMMITTEES;
  const index = group.findIndex((c) => c.slug === committee.slug);
  const prevCommittee = index > 0 ? group[index - 1] : null;
  const nextCommittee = index < group.length - 1 ? group[index + 1] : null;
  const agendaHeading = committee.agendaLabel ?? "Agenda";
  const currentNum = String(index + 1).padStart(2, "0");
  const totalNum = String(group.length).padStart(2, "0");

  return (
    <div className={styles.pageContainer}>
      <section className={styles.heroSection}>
        <div className={styles.heroAccent} aria-hidden="true" />
        <div className={styles.heroInner}>
          <Link href="/committees" className={styles.backLink}>
            <span className={styles.backArrow} aria-hidden="true">
              &larr;
            </span>
            <span>All Committees</span>
          </Link>

          <div className={styles.heroGrid}>
            <div className={styles.logoWrap}>
              <Image
                src={committee.logo}
                alt={`${committee.name} emblem`}
                fill
                sizes="(max-width: 720px) 104px, 156px"
                className={styles.logoImg}
                priority
              />
            </div>

            <div className={styles.heroCopy}>
              <h1 className={styles.title}>{committee.name}</h1>
              <p className={styles.fullName}>{committee.fullName}</p>
            </div>
          </div>

          <nav className={styles.heroPager} aria-label="Browse committees">
            {prevCommittee ? (
              <Link
                href={`/committees/${prevCommittee.slug}`}
                className={`${styles.pagerLink} ${styles.pagerPrev}`}
              >
                <span className={styles.pagerArrow} aria-hidden="true">
                  &larr;
                </span>
                <span className={styles.pagerMeta}>
                  <span className={styles.pagerDir}>Previous</span>
                  <span className={styles.pagerName}>{prevCommittee.name}</span>
                </span>
              </Link>
            ) : (
              <span className={styles.pagerSpacer} aria-hidden="true" />
            )}

            <span className={styles.pagerCounter} aria-hidden="true">
              {currentNum} / {totalNum}
            </span>

            {nextCommittee ? (
              <Link
                href={`/committees/${nextCommittee.slug}`}
                className={`${styles.pagerLink} ${styles.pagerNext}`}
              >
                <span className={styles.pagerMeta}>
                  <span className={styles.pagerDir}>Next</span>
                  <span className={styles.pagerName}>{nextCommittee.name}</span>
                </span>
                <span className={styles.pagerArrow} aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            ) : (
              <span className={styles.pagerSpacer} aria-hidden="true" />
            )}
          </nav>
        </div>
      </section>

      <main className={styles.content}>
        <section className={`${styles.card} ${styles.infoCard}`}>
          <div className={styles.cardHeader}>
            <span className={styles.cardIndex} aria-hidden="true">
              01
            </span>
            <h2 className={styles.cardLabel}>About the Committee</h2>
            <div className={styles.cardDivider} aria-hidden="true" />
          </div>
          <p className={styles.infoText}>{committee.info}</p>
        </section>

        <section className={`${styles.card} ${styles.agendaCard}`}>
          <div className={styles.cardHeader}>
            <span className={styles.agendaIndex} aria-hidden="true">
              02
            </span>
            <h2 className={styles.agendaLabel}>{agendaHeading}</h2>
            <div className={styles.agendaDivider} aria-hidden="true" />
          </div>
          <p className={styles.agendaText}>{committee.agenda}</p>
        </section>
      </main>
    </div>
  );
}
