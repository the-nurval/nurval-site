import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header, type NavKey } from "./Header";
import { ScrollCue } from "./ScrollCue";
import styles from "./Page.module.css";

/** Header + main + footer for every page. */
export function Page({
  active,
  children,
}: {
  active?: NavKey;
  children: ReactNode;
}) {
  return (
    <>
      <Header active={active} />
      <main>{children}</main>
      <Footer />
    </>
  );
}

/** Title block for pages without a photo hero (Services, Work, Contact, Privacy). */
export function PageIntro({
  title,
  lead,
  next,
}: {
  title: string;
  lead?: string;
  /** Scroll cue under the intro: label (screen readers) and in-page anchor. */
  next?: { label: string; href: string };
}) {
  return (
    <section className={styles.intro}>
      <div className={`wrap ${styles.introInner}`}>
        <h1 className={styles.h1}>{title}</h1>
        {lead && <p className={styles.lead}>{lead}</p>}
      </div>
      {next && <ScrollCue label={next.label} href={next.href} />}
    </section>
  );
}
