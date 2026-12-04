import type { Viewport } from "next";
import { buildMetadata, RootShell } from "@/components/RootShell";

export const metadata = buildMetadata("en");
export const viewport: Viewport = { themeColor: "#090a0d" };

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
