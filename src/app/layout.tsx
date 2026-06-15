import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AssetSphere — Enterprise Asset Management Platform",
    template: "%s | AssetSphere",
  },
  description:
    "Manage assets, requests, maintenance, and support in one platform. AssetSphere helps organizations centralize asset inventory, borrowing, reservations, maintenance, ticketing, and analytics.",
  keywords: [
    "asset management",
    "enterprise",
    "SaaS",
    "inventory",
    "maintenance",
    "ticketing",
    "multi-tenant",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
