import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LangSwitch } from "./LangSwitch";
import styles from "./Footer.module.css";

export async function Footer() {
  const t = await getTranslations("Nav");
  const f = await getTranslations("Footer");
  const home = await getTranslations("Home");
  const meta = await getTranslations("Meta");

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.svg"
            alt="Nurval"
            width={92}
            height={32}
            className={styles.logo}
          />
          <p className={styles.about}>{meta("organization")}</p>
        </div>

        <div className={styles.col}>
          <h2 className={styles.heading}>{f("contactsTitle")}</h2>
          <address className={styles.address}>
            <span className={styles.strong}>Nurval OÜ</span>
            <span>{f("address")}</span>
            <a href="mailto:info@nurval.ee">info@nurval.ee</a>
            <span>{f("phone")}</span>
            <span className={styles.muted}>{f("regCode")}</span>
          </address>
        </div>

        <nav aria-label={f("servicesTitle")} className={styles.col}>
          <h2 className={styles.heading}>{f("servicesTitle")}</h2>
          <Link href="/services/printing">{home("services.printing")}</Link>
          <Link href="/services/labels-packaging">
            {home("services.labels")}
          </Link>
          <Link href="/services/textile-printing">
            {home("services.textile")}
          </Link>
          <Link href="/corporate-gifts">{home("services.gifts")}</Link>
        </nav>

        <nav aria-label={f("nav")} className={styles.col}>
          <h2 className={styles.heading}>{f("navTitle")}</h2>
          <Link href="/">{t("home")}</Link>
          <Link href="/services">{t("services")}</Link>
          <Link href="/work">{t("work")}</Link>
          <Link href="/samples">{f("samples")}</Link>
          <Link href="/contact">{t("contact")}</Link>
        </nav>
      </div>

      <div className={`wrap ${styles.bottom}`}>
        <span>© {new Date().getFullYear()} Nurval OÜ</span>
        <Link href="/privacy">{f("privacy")}</Link>
        <LangSwitch label={f("language")} className={styles.langs} />
      </div>
    </footer>
  );
}
