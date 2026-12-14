import type { Content } from "@/content";
import { Section } from "./Section";
import styles from "./Services.module.css";

export function Services({ t }: { t: Content }) {
  const s = t.services;
  return (
    <Section id="services" tone="light" eyebrow={s.eyebrow} title={s.title}>
      <p className={styles.intro}>{s.intro}</p>
      <div className={styles.grid}>
        {s.items.map((item) => (
          <article key={item.id} className={styles.card}>
            <h3>{item.name}</h3>
            <p className={styles.description}>{item.description}</p>
            <ul className={styles.includes}>
              {item.includes.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <p className={styles.timeline}>
              <span>{s.timelineLabel}</span>
              <strong>{item.timeline}</strong>
            </p>
          </article>
        ))}
      </div>
      <p className={styles.note}>{s.note}</p>
    </Section>
  );
}
