import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GOODCY STORE — Discover More",
  description: "Discover useful apps, exciting games and fresh digital experiences. A marketplace built for users and creators.",
  applicationName: "GOODCY STORE",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "GOODCY STORE", statusBarStyle: "black-translucent" }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090b10"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}