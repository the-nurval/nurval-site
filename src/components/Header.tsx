"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { rememberLangSwitch, takeLangSwitch } from "@/lib/langSwitch";
import { Button } from "./Button";
import styles from "./Header.module.css";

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
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // True for a moment after a language switch: the menu reappears without animation.
  const [instant, setInstant] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const current: NavKey | undefined =
    active ?? (pathname === "/" ? "home" : undefined);

  // After a language switch: same scroll position, menu open again if it was open.
  useEffect(() => {
    const saved = takeLangSwitch();
    if (!saved) return;
    window.scrollTo({ top: saved.y, behavior: "instant" });
    if (!saved.menu) return;
    let id = requestAnimationFrame(() => {
      setInstant(true);
      setOpen(true);
      id = requestAnimationFrame(() =>
        requestAnimationFrame(() => setInstant(false)),
      );
    });
    return () => cancelAnimationFrame(id);
  }, []);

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
          onClick={() => setOpen(false)}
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
              onClick={() => setOpen(false)}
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
              onClick={() => rememberLangSwitch(true)}
            >
              {l.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
