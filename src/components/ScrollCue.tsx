"use client";

import { useEffect, useState } from "react";
import styles from "./ScrollCue.module.css";

type Target = { id: string; label: string };

/**
 * Scroll cue (variant C, chosen 01.12): one bouncing chevron fixed to the bottom of the
 * screen, over the page content. It always leads to the next section below the current
 * position and fades out when there is no section left below (or the page end is reached).
 */
export function ScrollCue({ targets }: { targets: Target[] }) {
  const [next, setNext] = useState<Target | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // A section counts as "below" while its top is under the sticky header (+ a margin).
      const header =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--header-h",
          ),
        ) || 0;
      // At the very bottom there is nowhere left to scroll: hide the cue.
      const el = document.documentElement;
      const atEnd = window.scrollY + window.innerHeight >= el.scrollHeight - 4;
      const found = atEnd
        ? undefined
        : targets.find((t) => {
            const section = document.getElementById(t.id);
            return section && section.getBoundingClientRect().top > header + 24;
          });
      setNext(found ?? null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [targets]);

  return (
    <a
      href={next ? `#${next.id}` : undefined}
      aria-label={next?.label}
      aria-hidden={!next}
      tabIndex={next ? undefined : -1}
      className={`${styles.cue} ${next ? "" : styles.hidden}`}
      data-testid="scroll-cue"
    >
      <svg
        aria-hidden="true"
        className={styles.arrow}
        width="28"
        height="18"
        viewBox="0 0 28 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      >
        <path d="M3 4 L14 14 L25 4" />
      </svg>
    </a>
  );
}
