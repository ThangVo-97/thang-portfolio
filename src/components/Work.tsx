import type { Content } from "@/content";
import { AppTabs } from "./AppTabs";
import { Section } from "./Section";
import { Tags } from "./Tags";
import styles from "./Work.module.css";

export function Work({ t }: { t: Content }) {
  const w = t.work;
  const l = w.labels;
  return (
    <Section id="work" eyebrow={w.eyebrow} title={w.title}>
      {w.projects.map((p) => (
        <article key={p.name} className={styles.card}>
          <header className={styles.head}>
            <h3>{p.name}</h3>
            <p className={styles.tagline}>{p.tagline}</p>
          </header>

          <AppTabs apps={p.apps} labels={l} />

          <div className={styles.story}>
            <div>
              <h4>{l.problem}</h4>
              <p>{p.problem}</p>
            </div>
            <div>
              <h4>{l.solution}</h4>
              <p>{p.solution}</p>
            </div>
          </div>

          <div className={styles.results}>
            <h4>{l.results}</h4>
            <ul>
              {p.results.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>

          <p className={styles.timeline}>
            <span>{l.timeline}</span> {p.timeline}
          </p>

          <details className={styles.details}>
            <summary>
              {l.features} · {l.tech}
            </summary>
            <div className={styles.detailsBody}>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Tags items={p.tech} label={`${p.name} – ${l.tech}`} />
            </div>
          </details>

          {p.links.length > 0 ? (
            <ul className={styles.links}>
              {p.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label} →<span className="visually-hidden"> {t.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.soon}>{l.demoSoon}</p>
          )}
        </article>
      ))}
    </Section>
  );
}
