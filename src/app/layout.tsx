import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const title = "Voorstel · Platform CO₂ Neutraal";
const description =
  "Van handmatig proces naar schaalbaar CO₂-platform. Een praktisch MVP-platform waarmee projectworkflow, certificering, verkoop en certificaatopvolging samenkomen in één schaalbaar fundament. MVP-budget € 60.000 excl. btw.";

export const metadata: Metadata = {
  title: {
    default: `${title} — Van handmatig proces naar schaalbaar CO₂-platform`,
    template: `%s · ${title}`,
  },
  description,
  applicationName: title,
  authors: [{ name: "Cycle-Up" }],
  keywords: [
    "CO2-certificaten",
    "Platform CO2 Neutraal",
    "MVP",
    "voorstel",
    "platform",
    "certificering",
    "verkoop",
  ],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title,
    description,
    locale: "nl_NL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${geistSans.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
