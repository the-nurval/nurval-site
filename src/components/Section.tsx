import type { ReactNode } from "react";
import { ScrollCue } from "./ScrollCue";
import styles from "./Section.module.css";

type Tone = "white" | "neutral" | "tint";

export function Section({
  tone = "white",
  id,
  next,
  children,
}: {
  tone?: Tone;
  id?: string;
  /** Scroll cue at the bottom: label (screen readers) and the next section's anchor. */
  next?: { label: string; href: string };
  children: ReactNode;
}) {
  return (
    <section id={id} className={`${styles.section} ${styles[tone]}`}>
      <div className={`wrap reveal ${styles.inner}`}>
        {children}
        {next && <ScrollCue label={next.label} href={next.href} inSection />}
      </div>
    </section>
  );
}

/** H2 with the irregular accent mark. */
export function SectionTitle({
  children,
  as: Tag = "h2",
}: {
  children: ReactNode;
  as?: "h2" | "h3";
}) {
  return (
    <div className={styles.title}>
      <span aria-hidden="true" className={styles.mark} />
      <Tag className={styles.h2}>{children}</Tag>
    </div>
  );
}
