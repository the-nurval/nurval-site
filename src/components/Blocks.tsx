import type { ReactNode } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Arrow, Icon, type IconName } from "./Icon";
import { Expandable } from "./Expandable";
import { LoopVideo } from "./LoopVideo";
import styles from "./Blocks.module.css";

/** Icon + label tiles: 3 / 2 / 1 columns. */
export function Tiles({
  items,
}: {
  /** `more`: a short description that slides up on click. */
  items: { icon: IconName; label: string; more?: string }[];
}) {
  return (
    <ul className={`${styles.grid} ${styles.cols3}`}>
      {items.map((it) => {
        const body = (
          <>
            <Icon name={it.icon} />
            <span className={styles.tileLabel}>{it.label}</span>
          </>
        );
        return it.more ? (
          <Expandable
            key={it.label}
            as="li"
            className={styles.tile}
            label={it.label}
            more={it.more}
          >
            {body}
          </Expandable>
        ) : (
          <li key={it.label} className={styles.tile}>
            {body}
          </li>
        );
      })}
    </ul>
  );
}

/** Direction cards: icon and title on the left, photo in a slanted panel on the right. 2 / 2 / 1 columns. */
export function DirectionCards({
  items,
}: {
  items: {
    icon: IconName;
    label: string;
    /** Without a link (one-page site) the card is a plain block with no arrow. */
    href?: string;
    image?: string;
    imageAlt?: string;
    placeholder?: string;
    /** A short description that slides up on click (cards without a link only). */
    more?: string;
  }[];
}) {
  return (
    <ul className={`${styles.grid} ${styles.cols2} ${styles.cards}`}>
      {items.map((it) => {
        const body = (
          <>
            <span className={styles.cardText}>
              <Icon name={it.icon} size={56} />
              <span className={styles.cardFoot}>
                <span className={styles.cardLabel}>{it.label}</span>
                {it.href && (
                  <span className={styles.cardArrow}>
                    <Arrow color="var(--c-accent)" />
                  </span>
                )}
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
          </>
        );
        return (
          <li key={it.label}>
            {it.href ? (
              <Link href={it.href} className={styles.card}>
                {body}
              </Link>
            ) : it.more ? (
              <Expandable
                className={`${styles.card} ${styles.cardStatic}`}
                label={it.label}
                more={it.more}
              >
                {body}
              </Expandable>
            ) : (
              <div className={`${styles.card} ${styles.cardStatic}`}>
                {body}
              </div>
            )}
          </li>
        );
      })}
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

/** A photo next to a short silent process video: 2 / 2 / 1 columns, same heights as PhotoPair. */
export function PhotoVideo({
  photo,
  video,
}: {
  photo: { src: string; alt: string; position?: string };
  video: { src: string; poster: string; label: string };
}) {
  return (
    <div className={`${styles.grid} ${styles.cols2}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={1200}
        height={1600}
        className={styles.pairImg}
        style={{ objectPosition: photo.position }}
      />
      <LoopVideo {...video} className={styles.pairImg} />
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
  action?: ReactNode;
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

/** Short facts under the first screen: 4 / 2 / 1 columns. */
export function Facts({
  label,
  items,
}: {
  label: string;
  items: { title: string; text: string }[];
}) {
  return (
    <ul
      className={`${styles.grid} ${styles.cols4} ${styles.facts}`}
      aria-label={label}
    >
      {items.map((it) => (
        <li key={it.title} className={styles.fact}>
          <strong className={styles.factTitle}>{it.title}</strong>
          <span className={styles.factText}>{it.text}</span>
        </li>
      ))}
    </ul>
  );
}

/** Quiet text blocks for search engines and AI assistants: 3 / 1 / 1 columns. */
export function TextColumns({
  items,
}: {
  items: { title: string; text: string }[];
}) {
  return (
    <div className={styles.textCols}>
      {items.map((it) => (
        <div key={it.title}>
          <h2 className={styles.textColTitle}>{it.title}</h2>
          <p className={styles.textColText}>{it.text}</p>
        </div>
      ))}
    </div>
  );
}
