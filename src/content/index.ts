import { en } from "./en";
import type { Content, Locale } from "./types";
import { vi } from "./vi";

export const content: Record<Locale, Content> = { en, vi };

export { localePath, locales } from "./types";
export type { Content, Locale } from "./types";
