import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "./components/header";
import { Footer } from "./components/brand";
import { StudiosPlaybackProvider } from "./components/studios-player";
import "./globals.css";

const geist = localFont({ src: "../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2", variable: "--font-geist", display: "swap", weight: "100 900" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "https://summit-sight.com"),
  title: { default: "Summit Sight — Independent AI Research & Development", template: "%s — Summit Sight" },
  description: "An independent laboratory building coordinated, practical and accountable AI systems. Explore Vestaryn, Cinema Lab, Silen and Crown of Ashes.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Summit Sight — Independent AI Research & Development" }], title: "Summit Sight — Beyond the Summit", description: "Independent AI research, coordinated specialist work and human judgment. Explore the projects and their evidence.", siteName: "Summit Sight", type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={geist.variable}><body><StudiosPlaybackProvider><a className="skip-link" href="#main">Skip to content</a><Header/>{children}<Footer/></StudiosPlaybackProvider></body></html>;
}
