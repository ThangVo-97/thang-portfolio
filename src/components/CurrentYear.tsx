"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * The site is a static export, so `new Date()` in a server component freezes at build time.
 * Hydrate with the build year (from the server), then show the visitor's current year.
 */
export function CurrentYear({ buildYear }: { buildYear: number }) {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
  return <>{year}</>;
}
