import type { Metadata, Viewport } from "next";
import { Pixelify_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pixelify",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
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
      className={`${pixelifySans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased selection:bg-[#94C060]/30">{children}</body>
    </html>
  );
}
