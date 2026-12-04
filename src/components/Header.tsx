"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { content, localePath, type Locale } from "@/content";
import { profile } from "@/data/profile";
import { asset } from "@/data/site";
import styles from "./Header.module.css";

export function Header({ locale }: { locale: Locale }) {
  const t = content[locale].nav;
  const otherLocale: Locale = locale === "en" ? "vi" : "en";
  const navItems = [
    { href: "#services", label: t.services },
    { href: "#work", label: t.work },
    { href: "#process", label: t.process },
    { href: "#about", label: t.about },
  ];
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu with Escape (returning focus to the toggle) or by clicking outside the header.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.logo} aria-label={profile.name}>
          <Image
            src={asset("/avatar.jpg")}
            alt=""
            width={42}
            height={42}
            className={styles.logoImage}
            priority
          />
        </a>

        <button
          ref={buttonRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="visually-hidden">{open ? t.menuClose : t.menuOpen}</span>
          <span className={styles.bars} aria-hidden="true" data-open={open} />
        </button>

        <nav id="primary-nav" aria-label={t.primaryLabel} className={styles.nav} data-open={open}>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                className={styles.lang}
                href={localePath[otherLocale]}
                hrefLang={otherLocale}
                lang={otherLocale}
                onClick={() => setOpen(false)}
              >
                {t.switchLanguage}
              </Link>
            </li>
            <li>
              <a className={styles.cta} href="#contact" onClick={() => setOpen(false)}>
                {t.cta}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
