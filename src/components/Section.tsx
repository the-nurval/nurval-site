import type { ReactNode } from "react";
import styles from "./Section.module.css";

type Tone = "white" | "neutral" | "tint";

export function Section({
  tone = "white",
  id,
  flushTop,
  children,
}: {
  tone?: Tone;
  id?: string;
  /** No top padding: continues the block above (e.g. facts right under the first screen). */
  flushTop?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`${styles.section} ${styles[tone]} ${flushTop ? styles.flushTop : ""}`}
    >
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
