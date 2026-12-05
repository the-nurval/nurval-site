import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Icon, type IconName } from "./Icon";
import styles from "./PageBlocks.module.css";

/** Home → Work: one large photo + two smaller ones, with captions. */
export function WorkCollage({
  items,
}: {
  items: [
    Photo & { caption: string },
    Photo & { caption: string },
    Photo & { caption: string },
  ];
}) {
  const [big, a, b] = items;
  const fig = (p: Photo & { caption: string }, cls: string) => (
    <figure
      className={`${styles.fig} ${cls === styles.big ? styles.figBig : ""}`}
    >
      <Image
        src={p.src}
        alt={p.alt}
        width={1200}
        height={1000}
        className={cls}
      />
      <figcaption className={styles.caption}>{p.caption}</figcaption>
    </figure>
  );
  return (
    <div className={styles.collage}>
      {fig(big, styles.big)}
      <div className={styles.stack}>
        {fig(a, styles.small)}
        {fig(b, styles.small)}
      </div>
    </div>
  );
}

type Photo = { src: string; alt: string };

/** Labels → Choosing the solution: three columns + what a label is made of. */
export function LabelsSolution({
  columns,
  photo,
  madeOfTitle,
  madeOfText,
  layers,
}: {
  columns: { icon: IconName; title: string; text: string }[];
  photo: Photo;
  madeOfTitle: string;
  madeOfText: string;
  layers: [string, string, string];
}) {
  return (
    <>
      <div className={styles.solCols}>
        {columns.map((c) => (
          <div key={c.title} className={styles.solCol}>
            <Icon name={c.icon} />
            <h3 className={styles.h3}>{c.title}</h3>
            <p className={styles.text}>{c.text}</p>
          </div>
        ))}
      </div>
      <div className={styles.madeOf}>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={800}
          height={560}
          className={styles.madeOfImg}
        />
        <div className={styles.madeOfText}>
          <h3 className={styles.h3}>{madeOfTitle}</h3>
          <p className={styles.text}>{madeOfText}</p>
        </div>
        <ul className={styles.layers} aria-label={madeOfTitle}>
          {layers.map((l, i) => (
            <li key={l} className={styles.layer}>
              <span
                aria-hidden="true"
                className={`${styles.bar} ${styles[`bar${i}`]}`}
              />
              <span>{l}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/** Printing → Materials & finishes: large photo, three small photos, three features. */
export function PrintMaterials({
  photo,
  finishes,
  features,
}: {
  photo: Photo;
  finishes: (Photo & { title: string })[];
  features: { icon: IconName; title: string }[];
}) {
  return (
    <div className={styles.materials}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={1200}
        height={840}
        className={styles.matBig}
      />
      <div className={styles.matSide}>
        <div className={styles.finishes}>
          {finishes.map((f) => (
            <figure key={f.title} className={styles.fig}>
              <Image
                src={f.src}
                alt={f.alt}
                width={600}
                height={400}
                className={styles.finishImg}
              />
              <figcaption className={styles.finishTitle}>{f.title}</figcaption>
            </figure>
          ))}
        </div>
        <ul className={styles.features}>
          {features.map((f) => (
            <li key={f.title} className={styles.feature}>
              <Icon name={f.icon} />
              <span>{f.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Textile → Choosing the technique: DTF photo tile + three technique cards. */
export function Techniques({
  photo,
  photoLabel,
  items,
}: {
  photo: Photo;
  photoLabel: string;
  items: { icon: IconName; title: string; text: string }[];
}) {
  return (
    <div className={styles.techs}>
      <div className={styles.dtf}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 599px) 100vw, 25vw"
          className={styles.dtfImg}
        />
        <span className={styles.dtfLabel}>{photoLabel}</span>
      </div>
      {items.map((it) => (
        <div key={it.title} className={styles.tech}>
          <Icon name={it.icon} />
          <h3 className={styles.techTitle}>{it.title}</h3>
          <p className={styles.techText}>{it.text}</p>
        </div>
      ))}
    </div>
  );
}

/** Contact details list (Contact page). */
export function ContactList({
  items,
}: {
  items: { label: string; value: string; href?: string }[];
}) {
  return (
    <dl className={styles.contacts}>
      {items.map((it) => (
        <div key={it.label} className={styles.contactRow}>
          <dt className={styles.contactLabel}>{it.label}</dt>
          <dd className={styles.contactValue}>
            {it.href ? <a href={it.href}>{it.value}</a> : it.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Plain text block (Privacy policy). */
export function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className={styles.prose}>
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

/** Work list: photo cards linking to case pages. 2 / 2 / 1 columns. */
export function CaseCards({
  items,
}: {
  items: {
    href: string;
    src: string;
    alt: string;
    title: string;
    category: string;
  }[];
}) {
  return (
    <ul className={styles.caseCards}>
      {items.map((it) => (
        <li key={it.href}>
          <Link href={it.href} className={styles.caseCard}>
            <Image
              src={it.src}
              alt={it.alt}
              width={1200}
              height={800}
              className={styles.caseCardImg}
            />
            <span className={styles.caseCardCat}>{it.category}</span>
            <span className={styles.caseCardTitle}>{it.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Long legal text (privacy policy): numbered sections with paragraphs and lists. */
export function LegalText({
  updated,
  lead,
  sections,
}: {
  updated: string;
  lead: string;
  sections: {
    title: string;
    paragraphs?: string[];
    items?: string[];
    after?: string[];
  }[];
}) {
  return (
    <div className={styles.legal}>
      <p className={styles.legalUpdated}>{updated}</p>
      <p className={styles.legalLead}>{lead}</p>
      {sections.map((s) => (
        <section key={s.title} className={styles.legalSection}>
          <h2 className={styles.legalTitle}>{s.title}</h2>
          {s.paragraphs?.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {s.items && (
            <ul className={styles.legalList}>
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          )}
          {s.after?.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
      ))}
    </div>
  );
}
