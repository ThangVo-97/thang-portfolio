import { Accent } from "./Accent";
import styles from "./Section.module.css";

type Props = {
  id: string;
  eyebrow: string;
  /** `*words*` are shown in accented italic. */
  title: string;
  /** "light" gives the section a cream band, to break up the dark page. */
  tone?: "dark" | "light";
  children: React.ReactNode;
};

export function Section({ id, eyebrow, title, tone = "dark", children }: Props) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={`${styles.section} ${tone === "light" ? styles.light : ""}`}>
      <div className="container">
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2 id={headingId} className={`display ${styles.title}`}>
          <Accent text={title} />
        </h2>
        {children}
      </div>
    </section>
  );
}
