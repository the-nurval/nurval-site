import type { ReactNode } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Arrow, Icon, type IconName } from "./Icon";
import { SectionTitle } from "./Section";
import styles from "./Blocks.module.css";

/** Icon + label tiles: 3 / 2 / 1 columns. */
export function Tiles({
  items,
}: {
  items: { icon: IconName; label: string }[];
}) {
  return (
    <ul className={`${styles.grid} ${styles.cols3}`}>
      {items.map((it) => (
        <li key={it.label} className={styles.tile}>
          <Icon name={it.icon} />
          <span className={styles.tileLabel}>{it.label}</span>
        </li>
      ))}
    </ul>
  );
}

/** Process steps: icon first, small step number above the label, optional short fact below. 4 / 2 / 1 columns. */
export function Steps({
  title,
  items,
}: {
  title: string;
  items: { icon: IconName; label: string; text?: string }[];
}) {
  const detailed = items.some((it) => it.text);
  return (
    <>
      <SectionTitle>{title}</SectionTitle>
      <ol className={`${styles.grid} ${styles.cols4}`}>
        {items.map((it, i) => (
          <li
            key={it.label}
            className={`${styles.step} ${detailed ? styles.stepDetailed : ""}`}
          >
            <span className={styles.stepHead}>
              <Icon name={it.icon} />
              <span className={styles.stepText}>
                <span className={styles.stepNo}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.tileLabel}>{it.label}</span>
              </span>
            </span>
            {it.text && <p className={styles.stepBody}>{it.text}</p>}
          </li>
        ))}
      </ol>
    </>
  );
}

/** Direction cards: icon and title on the left, photo in a slanted panel on the right. 2 / 2 / 1 columns. */
export function DirectionCards({
  items,
}: {
  items: {
    icon: IconName;
    label: string;
    href: string;
    image?: string;
    imageAlt?: string;
    placeholder?: string;
  }[];
}) {
  return (
    <ul className={`${styles.grid} ${styles.cols2} ${styles.cards}`}>
      {items.map((it) => (
        <li key={it.href}>
          <Link href={it.href} className={styles.card}>
            <span className={styles.cardText}>
              <Icon name={it.icon} size={56} />
              <span className={styles.cardFoot}>
                <span className={styles.cardLabel}>{it.label}</span>
                <span className={styles.cardArrow}>
                  <Arrow color="var(--c-accent)" />
                </span>
              </span>
            </span>
            <span className={styles.cardMedia}>
              {it.image ? (
                <Image
                  src={it.image}
                  alt={it.imageAlt ?? ""}
                  fill
                  sizes="(max-width: 599px) 60vw, 30vw"
                  className={styles.cardImg}
                />
              ) : (
                <span className={styles.cardPlaceholder}>{it.placeholder}</span>
              )}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Anonymised case: photo + framed labels (Task / Solution / Result). */
export function CaseBlock({
  image,
  imageAlt,
  title,
  rows,
}: {
  image: string;
  imageAlt: string;
  title: string;
  rows: { icon: IconName; label: string; text: string }[];
}) {
  return (
    <div className={styles.case}>
      <div className={styles.caseMedia}>
        <Image
          src={image}
          alt={imageAlt}
          width={1200}
          height={880}
          className={styles.caseImg}
        />
      </div>
      <div className={styles.caseBody}>
        <h3 className={styles.caseTitle}>{title}</h3>
        <dl className={styles.caseRows}>
          {rows.map((r) => (
            <div key={r.label} className={styles.caseRow}>
              <dt className={styles.frame}>
                <Icon name={r.icon} size={28} />
                <span>{r.label}</span>
              </dt>
              <dd>{r.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/** FAQ: native disclosure, framed rows. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className={styles.faq}>
      {items.map((it) => (
        <details key={it.q} className={`${styles.frame} ${styles.faqItem}`}>
          <summary className={styles.faqQ}>
            <span>{it.q}</span>
            <svg
              aria-hidden="true"
              className={styles.plus}
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M10 3 V17 M3 10 H17" />
            </svg>
          </summary>
          <p className={styles.faqA}>{it.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Two photos side by side (examples). 2 / 2 / 1 columns. */
export function PhotoPair({
  items,
}: {
  items: { src: string; alt: string }[];
}) {
  return (
    <div className={`${styles.grid} ${styles.cols2}`}>
      {items.map((it) => (
        <Image
          key={it.src}
          src={it.src}
          alt={it.alt}
          width={1200}
          height={800}
          className={styles.pairImg}
        />
      ))}
    </div>
  );
}

/** Solid accent band with irregular darker shapes and a white CTA. */
export function CtaBand({
  title,
  text,
  contacts,
  action,
  id,
}: {
  title: string;
  /** Optional line under the title. */
  text?: string;
  /** Optional contact lines (e-mail, phone) under the text. */
  contacts?: ReactNode;
  action: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={styles.cta} data-cue="dark">
      <span aria-hidden="true" className={styles.ctaShape} />
      <span aria-hidden="true" className={styles.ctaShape2} />
      <div className={`wrap ${styles.ctaInner}`}>
        <div className={styles.ctaText}>
          <h2 className={styles.ctaTitle}>{title}</h2>
          {text && <p className={styles.ctaLead}>{text}</p>}
          {contacts && <div className={styles.ctaContacts}>{contacts}</div>}
        </div>
        {action}
      </div>
    </section>
  );
}
