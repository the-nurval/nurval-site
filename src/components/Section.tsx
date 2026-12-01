import type { ReactNode } from "react";
import styles from "./Section.module.css";

type Tone = "white" | "neutral" | "tint";

export function Section({
  tone = "white",
  id,
  children,
}: {
  tone?: Tone;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`${styles.section} ${styles[tone]}`}>
      <div className={`wrap reveal ${styles.inner}`}>{children}</div>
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
