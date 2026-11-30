"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "./Button";
import styles from "./Header.module.css";

export type NavKey = "services" | "work" | "gifts";

const NAV: { key: NavKey; href: string }[] = [
  { key: "services", href: "/services" },
  { key: "work", href: "/work" },
  { key: "gifts", href: "/corporate-gifts" },
];

export function Header({ active }: { active?: NavKey }) {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <Link href="/" aria-label={t("home")} className={styles.logo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Nurval" width={92} height={32} />
        </Link>

        <nav aria-label={t("main")} className={styles.nav}>
          {NAV.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className={styles.navLink}
              aria-current={key === active ? "page" : undefined}
            >
              {t(key)}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Button href="/contact" className={styles.contact}>
            {t("contact")}
          </Button>
          <button
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {open ? (
                <path d="M5 5 L19 19 M19 5 L5 19" />
              ) : (
                <path d="M3 6 H21 M3 12 H21 M3 18 H21" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label={t("main")}
          className={`wrap ${styles.mobileNav}`}
        >
          {NAV.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className={styles.mobileLink}
              aria-current={key === active ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {t(key)}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
