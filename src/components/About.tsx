import Image from "next/image";
import type { Content, Locale } from "@/content";
import { background, profile } from "@/data/profile";
import { asset } from "@/data/site";
import { Section } from "./Section";
import { Tags } from "./Tags";
import styles from "./About.module.css";

export function About({ t, locale }: { t: Content; locale: Locale }) {
  const a = t.about;
  return (
    <Section id="about" eyebrow={a.eyebrow} title={a.title}>
      <div className={styles.grid}>
        <div className={styles.text}>
          {a.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul className={styles.points}>
            {a.points.map((pt) => (
              <li key={pt.title}>
                <strong>{pt.title}</strong>
                <span>{pt.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.side}>
          <div className={styles.portraitWrap}>
            <Image
              src={asset("/avatar.jpg")}
              alt={`${profile.name} – ${profile.title}`}
              width={512}
              height={512}
              className={styles.portrait}
            />
          </div>
          <h3>{a.backgroundTitle}</h3>
          <ul className={styles.background}>
            {background.map((b) => (
              <li key={b.company}>
                <strong>{b.company}</strong>
                <span>
                  {b.domain[locale]} · {b.period}
                </span>
              </li>
            ))}
          </ul>
          <h3>{a.stackTitle}</h3>
          <Tags items={profile.stack} label={a.stackTitle} />
        </div>
      </div>
    </Section>
  );
}
