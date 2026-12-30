import type { Metadata, Viewport } from "next";
import { Gloock, La_Belle_Aurore, Newsreader } from "next/font/google";
import "./globals.css";

const titre = Gloock({ weight: "400", subsets: ["latin"], variable: "--police-titre" });
const texte = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--police-texte" });
const main = La_Belle_Aurore({ weight: "400", subsets: ["latin"], variable: "--police-main" });

export const metadata: Metadata = {
  title: "Notre petite histoire",
  description: "Un petit endroit privé.",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
  formatDetection: { telephone: false, date: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#6d1226",
  colorScheme: "light",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${titre.variable} ${texte.variable} ${main.variable}`}>
      <body>{children}</body>
    </html>
  );
}
