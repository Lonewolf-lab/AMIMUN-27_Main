"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import styles from "./NavigationOverlay.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

type ActiveMenu = "about" | "team" | null;

interface SubMenuItem {
  label: string;
  href: string;
}

interface PathData {
  d: string;
  endX: number;
  endY: number;
}

interface NavigationOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  origin?: { x: number; y: number } | null;
}

const ABOUT_SUB_MENUS: SubMenuItem[] = [
  { label: "Why AMIMUN", href: "/about" },
  { label: "Beyond AMIMUN", href: "/beyond-amimun" },
];

const TEAM_SUB_MENUS: SubMenuItem[] = [
  { label: "Our Guiding Light", href: "/guiding-light" },
  { label: "Advisory Board", href: "/team#advisory-board" },
];

const CTAS = [
  { label: "Delegate Form", href: "https://tinyurl.com/DelegateForm-amimun27" },
  { label: "International Press Form", href: "https://tinyurl.com/IPForm-amimun27" },
];

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width={26}
      height={26}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === "left" ? (
        <path d="m15 18-6-6 6-6" />
      ) : (
        <path d="m9 18 6-6-6-6" />
      )}
    </svg>
  );
}

function ResetIcon() {
  return (
    <svg
      width={13}
      height={13}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

export function NavigationOverlay({ isOpen, onClose, origin }: NavigationOverlayProps) {
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>(null);
  const [connectorData, setConnectorData] = useState<PathData[]>([]);
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);

  const containerRef = useRef<HTMLDivElement>(null);
  const aboutChevronRef = useRef<HTMLSpanElement>(null);
  const teamChevronRef = useRef<HTMLSpanElement>(null);
  const childSpanRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const switchActiveMenu = useCallback((next: ActiveMenu) => {
    childSpanRefs.current = [];
    setConnectorData([]);
    setActiveMenu(next);
  }, []);

  // Close overlay on route change
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      setActiveMenu(null);
      setConnectorData([]);
      childSpanRefs.current = [];
      onClose();
    }
  }, [pathname, onClose]);

  // Lock scroll & support Escape key when menu is open
  useEffect(() => {
    if (isOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = prevOverflow;
        window.removeEventListener("keydown", onKey);
      };
    }

    const timer = window.setTimeout(() => {
      setActiveMenu(null);
      setConnectorData([]);
      childSpanRefs.current = [];
    }, 300);
    return () => window.clearTimeout(timer);
  }, [isOpen, onClose]);

  const currentSubMenus =
    activeMenu === "about"
      ? ABOUT_SUB_MENUS
      : activeMenu === "team"
        ? TEAM_SUB_MENUS
        : [];

  // Smooth curved connector calculation
  const updateConnectorCurves = useCallback(() => {
    if (!containerRef.current || !activeMenu) {
      setConnectorData([]);
      return;
    }
    const originEl =
      activeMenu === "about" ? aboutChevronRef.current : teamChevronRef.current;
    if (!originEl) return;

    const cRect = containerRef.current.getBoundingClientRect();
    const pRect = originEl.getBoundingClientRect();

    // Start precisely after the parent chevron
    const startX = pRect.right - cRect.left + 6;
    const startY = pRect.top + pRect.height / 2 - cRect.top;

    const paths: PathData[] = [];
    childSpanRefs.current.forEach((spanEl) => {
      if (!spanEl) return;
      const chRect = spanEl.getBoundingClientRect();

      // Stop cleanly 12px before the child text
      const endX = chRect.left - cRect.left - 12;
      const endY = chRect.top + chRect.height / 2 - cRect.top;

      if (endX <= startX + 20) return;

      const dx = endX - startX;
      // S-curve bezier
      const cp1X = startX + dx * 0.45;
      const cp1Y = startY;
      const cp2X = startX + dx * 0.55;
      const cp2Y = endY;

      paths.push({
        d: `M ${startX} ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`,
        endX,
        endY,
      });
    });

    setConnectorData(paths);
  }, [activeMenu]);

  // Continuous tracking on RAF during transitions
  useEffect(() => {
    if (activeMenu && isOpen) {
      let animId: number;
      const start = performance.now();
      const tick = (now: number) => {
        updateConnectorCurves();
        if (now - start < 850) {
          animId = requestAnimationFrame(tick);
        }
      };
      updateConnectorCurves();
      animId = requestAnimationFrame(tick);
      window.addEventListener("resize", updateConnectorCurves);
      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener("resize", updateConnectorCurves);
      };
    }
    setConnectorData([]);
    return undefined;
  }, [activeMenu, isOpen, updateConnectorCurves]);

  const originX = origin ? `${origin.x}px` : "50%";
  const originY = origin ? `${origin.y}px` : "42px";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ clipPath: `circle(0px at ${originX} ${originY})` }}
          animate={{
            clipPath: `circle(160% at ${originX} ${originY})`,
            transition: { duration: 1.05, ease: EASE },
          }}
          exit={{
            clipPath: `circle(0px at ${originX} ${originY})`,
            transition: { duration: 0.85, ease: EASE },
          }}
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
        >
          {/* Top Bar spacer keeping floating Navbar pill unobstructed */}
          <div className={styles.topBar}>
            {activeMenu && (
              <button
                type="button"
                onClick={() => switchActiveMenu(null)}
                className={styles.resetButton}
              >
                <ResetIcon />
                <span>Reset View</span>
              </button>
            )}
          </div>

          {/* SINGLE SCREEN SLIDING CANVAS */}
          <div ref={containerRef} className={styles.canvas}>
            {/* Dynamic Curved Connector Branches */}
            <svg className={styles.connectorSvg} aria-hidden="true">
              <AnimatePresence>
                {connectorData.map((item, i) => (
                  <motion.g
                    key={`${activeMenu}-${i}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <motion.path
                      d={item.d}
                      fill="none"
                      stroke="#b8d0ff"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.95 }}
                      transition={{ duration: 0.35, delay: i * 0.03 }}
                    />
                    <motion.circle
                      cx={item.endX}
                      cy={item.endY}
                      r={3.2}
                      fill="#b8d0ff"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.2, delay: 0.15 + i * 0.03 }}
                    />
                  </motion.g>
                ))}
              </AnimatePresence>
            </svg>

            {/* 1. BRAND IDENTITY PANEL - Slides OUT to the left */}
            <motion.div
              initial={false}
              animate={{ x: activeMenu !== null ? "-120%" : "0%" }}
              transition={{ duration: 0.55, ease: EASE }}
              className={styles.brandPanel}
            >
              <img
                src="/Amity_University_logo.png"
                alt="Amity University Logo"
                className={styles.brandLogo}
              />
              <div className={styles.brandCopy}>
                <h2 className={styles.brandTitle}>AMIMUN&apos;27</h2>
                <p className={styles.brandMotto}>Sapientia Ad Actionem</p>
                <p className={styles.brandDesc}>
                  Amity International Model United Nations 2027 (16th Edition) —
                  Where diplomacy, dialogue, and discipline meet to shape
                  tomorrow&apos;s global leaders.
                </p>
              </div>
            </motion.div>

            {/* 2. MAIN MENU LIST - Balanced moderate slide */}
            <motion.div
              initial={false}
              animate={{
                // Shift moderately left by -70% from center, keeping 200px+ margin on left
                x: activeMenu !== null ? "-70%" : "0%",
              }}
              transition={{ duration: 0.55, ease: EASE }}
              className={styles.mainPanel}
            >
              <div className={styles.mainList}>
                {/* Home */}
                <Link
                  href="/"
                  onClick={() => {
                    if (activeMenu) switchActiveMenu(null);
                    onClose();
                  }}
                  className={styles.menuButton}
                >
                  <span className={styles.menuLabel}>Home</span>
                </Link>

                {/* About Us (Parent 1) */}
                <button
                  type="button"
                  onClick={() =>
                    switchActiveMenu(activeMenu === "about" ? null : "about")
                  }
                  className={`${styles.menuButton} ${styles.menuParent} ${
                    activeMenu === "about" ? styles.menuParentActive : ""
                  }`}
                >
                  <span className={styles.menuLabel}>About Us</span>
                  <span ref={aboutChevronRef} className={styles.chevron}>
                    <ChevronIcon
                      direction={activeMenu === "about" ? "left" : "right"}
                    />
                  </span>
                </button>

                {/* Our Team (Parent 2) */}
                <button
                  type="button"
                  onClick={() =>
                    switchActiveMenu(activeMenu === "team" ? null : "team")
                  }
                  className={`${styles.menuButton} ${styles.menuParent} ${
                    activeMenu === "team" ? styles.menuParentActive : ""
                  }`}
                >
                  <span className={styles.menuLabel}>Our Team</span>
                  <span ref={teamChevronRef} className={styles.chevron}>
                    <ChevronIcon
                      direction={activeMenu === "team" ? "left" : "right"}
                    />
                  </span>
                </button>

                {/* Committees */}
                <Link
                  href="/committees"
                  onClick={onClose}
                  className={styles.menuButton}
                >
                  <span className={styles.menuLabel}>Committees</span>
                </Link>
              </div>
            </motion.div>

            {/* 3. INDIVIDUAL CHILD SUB-MENUS - Starts at left: 54%, perfectly separated */}
            <motion.div
              initial={false}
              animate={{
                x: activeMenu !== null ? "0%" : "120%",
              }}
              transition={{ duration: 0.55, ease: EASE }}
              className={styles.subPanel}
            >
              <div className={styles.subList}>
                {currentSubMenus.map((sub, idx) => (
                  <Link
                    key={sub.label}
                    href={sub.href}
                    onClick={onClose}
                    className={styles.subLink}
                  >
                    <span
                      ref={(el) => {
                        childSpanRefs.current[idx] = el;
                      }}
                      className={styles.subLabel}
                    >
                      {sub.label}
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Registration CTAs */}
          <div className={styles.ctaBar}>
            {CTAS.map((cta) => (
              <a
                key={cta.href}
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaLink}
              >
                {cta.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
