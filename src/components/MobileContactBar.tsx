import type { Content } from "@/content";
import { profile } from "@/data/profile";
import styles from "./MobileContactBar.module.css";

/** Fixed contact buttons, shown on small screens only. */
export function MobileContactBar({ t }: { t: Content }) {
  return (
    <nav className={styles.bar} aria-label={t.mobileBar.label}>
      <a href={profile.zalo} target="_blank" rel="noopener noreferrer" className={styles.zalo}>
        Zalo<span className="visually-hidden"> {t.newTab}</span>
      </a>
      <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.whatsapp}>
        WhatsApp<span className="visually-hidden"> {t.newTab}</span>
      </a>
      <a href="#contact" className={styles.quote}>
        {t.nav.cta}
      </a>
    </nav>
  );
}
