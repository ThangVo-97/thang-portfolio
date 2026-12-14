import Link from "next/link";
import { content, localePath, type Locale } from "@/content";
import { profile } from "@/data/profile";
import { CurrentYear } from "./CurrentYear";
import styles from "./Footer.module.css";

export function Footer({ locale }: { locale: Locale }) {
  const t = content[locale];
  const other: Locale = locale === "en" ? "vi" : "en";
  const links = [
    { href: "#services", label: t.nav.services },
    { href: "#work", label: t.nav.work },
    { href: "#process", label: t.nav.process },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <p className={styles.tagline} lang="en">{t.hero.tagline}</p>
          <a href="#top" className={styles.toTop}>
            {t.footer.backToTop}
          </a>
        </div>

        <p className={`display ${styles.name}`} lang="vi">
          {profile.name}
          <span aria-hidden="true">.</span>
        </p>

        <div className={styles.bottom}>
          <p>
            © <CurrentYear buildYear={new Date().getFullYear()} /> {profile.nameAscii} · {t.footer.location}
          </p>
          <nav aria-label={t.footer.navLabel}>
            <ul className={styles.links}>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
              {profile.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                    <span className="visually-hidden"> {t.newTab}</span>
                  </a>
                </li>
              ))}
              <li>
                <Link href={localePath[other]} hrefLang={other} lang={other}>
                  {t.nav.switchLanguage}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
