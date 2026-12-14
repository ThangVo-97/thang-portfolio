import type { Content } from "@/content";
import { profile } from "@/data/profile";
import { Accent } from "./Accent";
import styles from "./Hero.module.css";

export function Hero({ t }: { t: Content }) {
  const h = t.hero;
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <p className={styles.hello}>
            <span aria-hidden="true">●</span> {h.eyebrow}
          </p>
          <h1 id="hero-title" className={`display ${styles.name}`}>
            <Accent text={h.headline} />
          </h1>
          <p className={styles.lead}>
            {h.intro} <strong>{h.role}</strong>
          </p>
          <p className={styles.tagline} lang="en">{h.tagline}</p>

          <div className={styles.actions}>
            <a className={styles.primary} href="#contact">
              {h.primaryCta}
            </a>
            <a className={styles.secondary} href="#work">
              {h.secondaryCta}
            </a>
          </div>

          <p className={styles.quick}>
            <a href={profile.zalo} target="_blank" rel="noopener noreferrer">
              Zalo<span className="visually-hidden"> {t.newTab}</span>
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp<span className="visually-hidden"> {t.newTab}</span>
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
            <span className={styles.reply}>{h.reply}</span>
          </p>
        </div>

        <aside className={styles.card} aria-labelledby="hero-card-title">
          <h2 id="hero-card-title">{h.cardTitle}</h2>
          <ul>
            {h.cardItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
