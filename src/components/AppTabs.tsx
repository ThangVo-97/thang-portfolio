"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { AppShowcase, Content, Media } from "@/content/types";
import { asset } from "@/data/site";
import { DemoVideo } from "./DemoVideo";
import styles from "./AppTabs.module.css";

type Labels = Pick<Content["work"]["labels"], "apps" | "usedBy" | "mediaSoon" | "enlarge" | "close">;

/** One tab per application of a product, each with its own description and screenshots/recordings. */
export function AppTabs({ apps, labels }: { apps: AppShowcase[]; labels: Labels }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState<Media | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const baseId = useId();

  const select = (i: number) => {
    const next = (i + apps.length) % apps.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: apps.length - 1 };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key]);
    }
  };

  const open = (m: Media) => {
    setZoomed(m);
    dialogRef.current?.showModal();
  };

  return (
    <div className={styles.wrap}>
      <div role="tablist" aria-label={labels.apps} className={styles.tablist} onKeyDown={onKeyDown}>
        {apps.map((app, i) => (
          <button
            key={app.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${baseId}-tab-${app.id}`}
            aria-selected={i === active}
            aria-controls={`${baseId}-panel-${app.id}`}
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            onClick={() => setActive(i)}
          >
            {app.name}
          </button>
        ))}
      </div>

      {apps.map((app, i) => {
        const desktop = app.media.filter((m) => m.device !== "mobile");
        const mobile = app.media.filter((m) => m.device === "mobile");
        return (
          <div
            key={app.id}
            role="tabpanel"
            id={`${baseId}-panel-${app.id}`}
            aria-labelledby={`${baseId}-tab-${app.id}`}
            hidden={i !== active}
            className={styles.panel}
          >
            <div className={styles.info}>
              <p className={styles.audience}>
                {labels.usedBy}: <strong>{app.audience}</strong>
              </p>
              <p className={styles.description}>{app.description}</p>
              <ul className={styles.highlights}>
                {app.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            {app.media.length === 0 ? (
              <p className={styles.placeholder}>{labels.mediaSoon}</p>
            ) : (
              <>
                {desktop.length > 0 && (
                  <ul className={styles.desktopGrid}>
                    {desktop.map((m, j) => (
                      <li key={m.src} className={j === 0 ? styles.main : undefined}>
                        <MediaItem media={m} onZoom={open} enlargeLabel={labels.enlarge} />
                      </li>
                    ))}
                  </ul>
                )}
                {mobile.length > 0 && (
                  <ul className={styles.mobileGrid}>
                    {mobile.map((m) => (
                      <li key={m.src}>
                        <MediaItem media={m} onZoom={open} enlargeLabel={labels.enlarge} />
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>
        );
      })}

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={zoomed?.caption}
        onClose={() => setZoomed(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        {zoomed && (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element -- natural size inside the lightbox */}
            <img src={asset(zoomed.src)} alt={zoomed.caption} data-device={zoomed.device ?? "desktop"} />
            <figcaption>{zoomed.caption}</figcaption>
          </figure>
        )}
        <form method="dialog">
          <button type="submit" className={styles.close}>
            {labels.close}
          </button>
        </form>
      </dialog>
    </div>
  );
}

function MediaItem({ media, onZoom, enlargeLabel }: { media: Media; onZoom: (m: Media) => void; enlargeLabel: string }) {
  const device = media.device ?? "desktop";
  return (
    <figure className={styles.figure}>
      {media.type === "video" ? (
        <DemoVideo src={media.src} label={media.caption} />
      ) : (
        <button
          type="button"
          className={styles.shot}
          data-device={device}
          onClick={() => onZoom(media)}
          aria-label={`${enlargeLabel}: ${media.caption}`}
        >
          <Image
            src={asset(media.src)}
            alt=""
            fill
            sizes={device === "mobile" ? "200px" : "(max-width: 760px) 100vw, 1000px"}
          />
        </button>
      )}
      <figcaption>{media.caption}</figcaption>
    </figure>
  );
}
