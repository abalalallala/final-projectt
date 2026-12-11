import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Pixelify_Sans } from "next/font/google";
import "./globals.css";

const editorialSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-editorial-serif",
  display: "swap",
});

const editorialPixel = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-editorial-pixel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FRESHDATE — Fridge-Centered Smart Shopping & Meal Intervention",
  description:
    "Track refrigerator freshness, sync social dining plans, and intervene before overbuying to eliminate food waste at its source.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "FreshDate",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${editorialSerif.variable} ${editorialPixel.variable}`}
    >
      <body className="antialiased selection:bg-[#94C060]/30">{children}</body>
    </html>
  );
}
