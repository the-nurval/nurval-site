import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LangSwitch } from "./LangSwitch";
import styles from "./Footer.module.css";

export async function Footer() {
  const f = await getTranslations("Footer");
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
      </div>

      <div className={`wrap ${styles.bottom}`}>
        <span>© {new Date().getFullYear()} Nurval OÜ</span>
        <Link href="/privacy">{f("privacy")}</Link>
        {/* Language: on phones it is in the menu, so here only on larger screens. */}
        <LangSwitch label={f("language")} className={styles.langs} />
      </div>
    </footer>
  );
}
