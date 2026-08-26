import type { ReactNode } from "react";
import "lenis/dist/lenis.css";
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
