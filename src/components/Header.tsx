"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import btn from "./Button.module.css";
import { LangSwitch } from "./LangSwitch";
import styles from "./Header.module.css";

/*
 * Switching language is a client-side navigation, but the header is re-created for the new
 * language. This flag tells the new header that the menu was open, so it stays open
 * (without replaying the opening animation).
 */
let keepMenuOpen = false;

export type NavKey = "home" | "services" | "work" | "gifts" | "contact";

// One-page site (stage 1): every menu item is a section of the home page.
const NAV: { key: Exclude<NavKey, "home" | "contact">; hash: string }[] = [
  { key: "services", hash: "services" },
  { key: "work", hash: "work" },
  { key: "gifts", hash: "gifts" },
];

const MENU: { key: NavKey; hash: string }[] = [
  { key: "home", hash: "" },
  ...NAV,
  { key: "contact", hash: "contact" },
];

/**
 * Sticky header.
 * Desktop: logo · nav · EN · ET · RU · Contact button. Tablet: the same without languages.
 * Mobile: menu button (left) · logo (centre); the menu opens full screen.
 */
export function Header({ active }: { active?: NavKey }) {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(() => keepMenuOpen);
  const [scrolled, setScrolled] = useState(false);
  // Menu restored after a language switch: no opening animation on the first frames.
  const [instant, setInstant] = useState(open);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const current: NavKey | undefined =
    active ?? (pathname === "/" ? "home" : undefined);

  useEffect(() => {
    keepMenuOpen = false;
    if (!instant) return;
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setInstant(false)),
    );
    return () => cancelAnimationFrame(id);
  }, [instant]);

  /*
   * Menu links lead to sections of the home page. On the home page itself: close the menu
   * and scroll smoothly (after the menu has released the page scroll). Elsewhere (privacy
   * policy) the link opens the home page at that section.
   */
  const go = (e: React.MouseEvent, hash: string) => {
    setOpen(false);
    if (pathname !== "/") return;
    e.preventDefault();
    history.replaceState(null, "", hash ? `#${hash}` : location.pathname);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const el = hash ? document.getElementById(hash) : null;
        if (el) el.scrollIntoView({ behavior: "smooth" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }),
    );
  };
  const to = (hash: string) => (hash ? { pathname: "/", hash } : "/");

  // Shadow under the bar once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu is open: no page scroll behind it, Escape closes it.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${open ? styles.isOpen : ""} ${instant ? styles.instant : ""}`}
    >
      <div className={`wrap ${styles.bar}`}>
        <button
          ref={toggleRef}
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t("closeMenu") : t("openMenu")}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.burgerBox} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <Link
          href="/"
          aria-label={t("logo")}
          className={styles.logo}
          onClick={(e) => go(e, "")}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Nurval" width={92} height={32} />
        </Link>

        <nav aria-label={t("main")} className={styles.nav}>
          {NAV.map(({ key, hash }) => (
            <Link
              key={key}
              href={to(hash)}
              className={styles.navLink}
              onClick={(e) => go(e, hash)}
            >
              {t(key)}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          {/* Desktop only: on tablets the switch is in the footer, on phones in the menu. */}
          <LangSwitch label={t("language")} className={styles.langs} />
          <Link
            href={to("contact")}
            className={`${btn.btn} ${btn.primary} ${styles.contact}`}
            onClick={(e) => go(e, "contact")}
          >
            {t("contact")}
          </Link>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={styles.menu}
        aria-hidden={!open}
        // Hidden menu links must not be reachable with Tab.
        inert={!open}
      >
        <nav aria-label={t("main")} className={styles.menuNav}>
          {MENU.map(({ key, hash }, i) => (
            <Link
              key={key}
              href={to(hash)}
              className={styles.menuLink}
              style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
              aria-current={key === current ? "page" : undefined}
              onClick={(e) => go(e, hash)}
            >
              {t(key)}
            </Link>
          ))}
        </nav>
        <div
          className={styles.menuLangs}
          role="group"
          aria-label={t("language")}
          style={{
            transitionDelay: open ? `${80 + MENU.length * 40}ms` : "0ms",
          }}
        >
          {routing.locales.map((l) => (
            <Link
              key={l}
              href={pathname}
              locale={l}
              lang={l}
              className={styles.menuLang}
              aria-current={l === locale ? "true" : undefined}
              scroll={false}
              // Only the language changes: the menu stays open.
              onClick={() => {
                keepMenuOpen = true;
              }}
            >
              {l.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
