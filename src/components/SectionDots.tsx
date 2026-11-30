"use client";

import { useEffect, useState } from "react";
import styles from "./SectionDots.module.css";

/** Desktop-only side navigation: one dot per section, the current one highlighted. */
export function SectionDots({
  items,
  label,
}: {
  items: { id: string; label: string }[];
  label: string;
}) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className={styles.dots}>
      {items.map((it) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          className={styles.dot}
          aria-current={active === it.id ? "true" : undefined}
        >
          <span className={styles.label}>{it.label}</span>
        </a>
      ))}
    </nav>
  );
}
