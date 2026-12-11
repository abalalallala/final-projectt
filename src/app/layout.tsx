import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Oleo_Script_Swash_Caps } from "next/font/google";
import "./globals.css";

const vanillaDisplay = localFont({
  src: "./fonts/VanillaXTRIAL-SemiBold.otf",
  weight: "600",
  style: "normal",
  variable: "--font-vanilla",
  display: "swap",
});

const cooperDisplay = Oleo_Script_Swash_Caps({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-cooper",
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
    <html lang="en" className={`${vanillaDisplay.variable} ${cooperDisplay.variable}`}>
      <body className="antialiased selection:bg-[#94C060]/30">{children}</body>
    </html>
  );
}
