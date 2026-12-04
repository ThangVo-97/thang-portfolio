import type { Content } from "@/content";
import { profile } from "@/data/profile";
import { ContactForm } from "./ContactForm";
import { Section } from "./Section";
import styles from "./Contact.module.css";

export function Contact({ t }: { t: Content }) {
  const c = t.contact;
  const channels = [
    { label: "Zalo", detail: profile.phoneDisplay, href: profile.zalo, external: true },
    { label: "WhatsApp", detail: profile.phoneDisplay, href: profile.whatsapp, external: true },
    { label: "Email", detail: profile.email, href: `mailto:${profile.email}`, external: false },
  ];
  return (
    <Section id="contact" eyebrow={c.eyebrow} title={c.title}>
      <div className={styles.grid}>
        <div className={styles.info}>
          <p className={styles.text}>{c.text}</p>
          <p className={styles.reply}>
            <span aria-hidden="true">●</span> {c.reply}
          </p>
          <h3>{c.quickTitle}</h3>
          <ul className={styles.channels}>
            {channels.map((ch) => (
              <li key={ch.label}>
                <a
                  href={ch.href}
                  {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <strong>{ch.label}</strong>
                  <span>{ch.detail}</span>
                  {ch.external && <span className="visually-hidden"> {t.newTab}</span>}
                </a>
              </li>
            ))}
          </ul>
          <ul className={styles.socials} aria-label="Social profiles">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                  <span className="visually-hidden"> {t.newTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm t={c.form} />
      </div>
    </Section>
  );
}
