"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/data/site";
import styles from "./DemoVideo.module.css";

/**
 * A muted, looping screen recording. Nothing is downloaded until it scrolls into view;
 * it then plays (unless the visitor prefers reduced motion) and pauses again when off screen.
 */
export function DemoVideo({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.preload === "none") video.preload = "metadata";
          if (!reduceMotion) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={styles.video}
      src={asset(`${src}.mp4`)}
      poster={asset(`${src}.jpg`)}
      aria-label={label}
      width={1280}
      height={804}
      muted
      loop
      playsInline
      controls
      preload="none"
    />
  );
}
