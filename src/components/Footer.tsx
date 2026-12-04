import Link from "next/link";
import { content, localePath, type Locale } from "@/content";
import { profile } from "@/data/profile";
import { CurrentYear } from "./CurrentYear";
import styles from "./Footer.module.css";

export function Footer({ locale }: { locale: Locale }) {
  const t = content[locale];
  const other: Locale = locale === "en" ? "vi" : "en";
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>
          © <CurrentYear buildYear={new Date().getFullYear()} /> {profile.nameAscii} · {t.footer.location}
        </p>
        <p>
          <Link href={localePath[other]} hrefLang={other} lang={other}>
            {t.nav.switchLanguage}
          </Link>
        </p>
      </div>
    </footer>
  );
}
