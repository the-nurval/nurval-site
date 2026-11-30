import type { ReactNode } from "react";
import Image from "next/image";
import { ScrollCue } from "./ScrollCue";
import styles from "./Hero.module.css";

export function Hero({
  title,
  lead,
  actions,
  image,
  imageAlt,
  next,
}: {
  title: string;
  lead: string;
  actions: ReactNode;
  image: string;
  imageAlt: string;
  /** "Next section" cue under the first screen: label and in-page anchor. */
  next?: { label: string; href: string };
}) {
  return (
    <section className={styles.hero}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.text}>
          <h1 className={styles.h1}>{title}</h1>
          <p className={styles.lead}>{lead}</p>
          <div className={styles.actions}>{actions}</div>
        </div>
        <div className={styles.media}>
          <span aria-hidden="true" className={styles.shape} />
          <span aria-hidden="true" className={styles.corner} />
          <Image
            src={image}
            alt={imageAlt}
            width={1200}
            height={920}
            className={styles.img}
            priority
          />
        </div>
      </div>
      {next && <ScrollCue label={next.label} href={next.href} />}
    </section>
  );
}
