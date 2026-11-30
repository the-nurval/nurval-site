import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LangSwitch } from "./LangSwitch";
import styles from "./Footer.module.css";

export async function Footer() {
  const t = await getTranslations("Nav");
  const f = await getTranslations("Footer");

  return (
    <footer id="contact" className={styles.footer}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.col}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.svg"
            alt="Nurval"
            width={80}
            height={28}
            className={styles.logo}
          />
          <span className={styles.small}>{f("company")}</span>
        </div>
        <nav aria-label={f("nav")} className={styles.nav}>
          <Link href="/services">{t("services")}</Link>
          <Link href="/work">{t("work")}</Link>
          <Link href="/corporate-gifts">{t("gifts")}</Link>
          <Link href="/contact">{t("contact")}</Link>
        </nav>
        <div className={styles.col}>
          <a href="mailto:info@nurval.ee">info@nurval.ee</a>
        </div>
        <div className={`${styles.col} ${styles.small}`}>
          <Link href="/privacy">{f("privacy")}</Link>
          <LangSwitch label={f("language")} className={styles.langs} />
        </div>
      </div>
    </footer>
  );
}
