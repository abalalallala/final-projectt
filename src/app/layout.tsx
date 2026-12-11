import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const displayUpright = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FRESHDATE — Fridge-Centered Smart Shopping & Meal Intervention",
  description:
    "Track refrigerator freshness, sync social dining plans, and intervene before overbuying to eliminate food waste at its source.",
  icons: {
    icon: [{ url: "/icon?v=4", sizes: "512x512", type: "image/png" }],
    apple: [{ url: "/apple-icon?v=4", sizes: "180x180", type: "image/png" }],
  },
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
    <html lang="en" className={displayUpright.variable}>
      <body className="antialiased selection:bg-[#94C060]/30">{children}</body>
    </html>
  );
}
