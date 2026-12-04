"use client";

import type { Content } from "@/content";
import { mailtoLink, whatsappLink } from "@/data/profile";
import styles from "./Contact.module.css";

type FormText = Content["contact"]["form"];

/**
 * The site is static, so the form does not post anywhere: it builds a message from the fields
 * and opens WhatsApp or the visitor's email app with it pre-filled.
 */
export function ContactForm({ t }: { t: FormText }) {
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel = submitter?.value === "email" ? "email" : "whatsapp";

    const data = new FormData(e.currentTarget);
    const labelOf = (options: { value: string; label: string }[], value: FormDataEntryValue | null) =>
      options.find((o) => o.value === value)?.label ?? "";
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const lines = [
      `${t.name}: ${text("name")}`,
      `${t.email}: ${text("email")}`,
      `${t.projectType}: ${labelOf(t.projectTypes, data.get("projectType"))}`,
      `${t.budget}: ${labelOf(t.budgets, data.get("budget"))}`,
      `${t.timeline}: ${labelOf(t.timelines, data.get("timeline"))}`,
      "",
      text("message"),
    ];
    const body = lines.join("\n");
    const url = channel === "whatsapp" ? whatsappLink(`${t.subject}\n\n${body}`) : mailtoLink(t.subject, body);
    if (channel === "whatsapp") window.open(url, "_blank", "noopener,noreferrer");
    else window.location.href = url;
  };

  const select = (name: string, label: string, options: { value: string; label: string }[]) => (
    <label className={styles.field}>
      <span>{label}</span>
      <select name={name} required defaultValue="">
        <option value="" disabled>
          {t.choose}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <form className={styles.form} onSubmit={onSubmit} aria-labelledby="contact-form-title">
      <h3 id="contact-form-title">{t.title}</h3>
      <div className={styles.row}>
        <label className={styles.field}>
          <span>{t.name}</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label className={styles.field}>
          <span>{t.email}</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      {select("projectType", t.projectType, t.projectTypes)}
      <div className={styles.row}>
        {select("budget", t.budget, t.budgets)}
        {select("timeline", t.timeline, t.timelines)}
      </div>
      <label className={styles.field}>
        <span>{t.message}</span>
        <textarea name="message" rows={4} placeholder={t.messagePlaceholder} />
      </label>
      <div className={styles.submit}>
        <button type="submit" name="channel" value="whatsapp" className={styles.primary}>
          {t.sendWhatsApp}
        </button>
        <button type="submit" name="channel" value="email" className={styles.secondary}>
          {t.sendEmail}
        </button>
      </div>
      <p className={styles.hint}>{t.hint}</p>
    </form>
  );
}
