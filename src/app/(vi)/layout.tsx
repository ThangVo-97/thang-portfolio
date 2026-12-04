import type { Viewport } from "next";
import { buildMetadata, RootShell } from "@/components/RootShell";

export const metadata = buildMetadata("vi");
export const viewport: Viewport = { themeColor: "#090a0d" };

export default function VietnameseLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="vi">{children}</RootShell>;
}
