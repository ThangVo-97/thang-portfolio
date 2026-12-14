import type { Content } from "@/content";
import { Section } from "./Section";
import styles from "./Process.module.css";

export function Process({ t }: { t: Content }) {
  const p = t.process;
  return (
    <Section id="process" tone="light" eyebrow={p.eyebrow} title={p.title}>
      <ol className={styles.steps}>
        {p.steps.map((step, i) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.number} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <div className={styles.updates}>
        <h3>{p.updatesTitle}</h3>
        <ul>
          {p.updates.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
