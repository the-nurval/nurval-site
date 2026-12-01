"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Button } from "./Button";
import styles from "./Header.module.css";

/*
 * Switching language is a client-side navigation, but the header is re-created for the new
 * language. This flag tells the new header that the menu was open, so it stays open
 * (without replaying the opening animation).
 */
let keepMenuOpen = false;

export type NavKey = "home" | "services" | "work" | "gifts" | "contact";

const NAV: { key: Exclude<NavKey, "home" | "contact">; href: string }[] = [
  { key: "services", href: "/services" },
  { key: "work", href: "/work" },
  { key: "gifts", href: "/corporate-gifts" },
];

const MENU: { key: NavKey; href: string }[] = [
  { key: "home", href: "/" },
  ...NAV,
  { key: "contact", href: "/contact" },
];

/**
 * Sticky header.
 * Desktop/tablet: logo · nav · Contact button.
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

  // A link to the page you are already on: close the menu and go back to the top.
  const go = (href: string) => {
    setOpen(false);
    if (href !== pathname) return;
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        window.scrollTo({ top: 0, behavior: "smooth" }),
      ),
    );
  };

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
          onClick={() => go("/")}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Nurval" width={92} height={32} />
        </Link>

        <nav aria-label={t("main")} className={styles.nav}>
          {NAV.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className={styles.navLink}
              aria-current={key === current ? "page" : undefined}
              onClick={() => go(href)}
            >
              {t(key)}
            </Link>
          ))}
        </nav>

        <Button href="/contact" className={styles.contact}>
          {t("contact")}
        </Button>
      </div>

      <div
        id="mobile-menu"
        className={styles.menu}
        aria-hidden={!open}
        // Hidden menu links must not be reachable with Tab.
        inert={!open}
      >
        <nav aria-label={t("main")} className={styles.menuNav}>
          {MENU.map(({ key, href }, i) => (
            <Link
              key={key}
              href={href}
              className={styles.menuLink}
              style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
              aria-current={key === current ? "page" : undefined}
              onClick={() => go(href)}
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
