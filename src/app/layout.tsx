import { SiteShell } from "@/components/Shell";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://printverse.example"),
  title: {
    default: "PRINTVERSE | Custom Made. Printed For Brands.",
    template: "%s | PRINTVERSE",
  },
  description:
    "PRINTVERSE creates premium custom print-on-demand products for startups, creators, teams, and businesses across India.",
  keywords: ["print on demand", "custom t-shirts", "premium POD", "creator merch", "custom products"],
  openGraph: {
    title: "PRINTVERSE",
    description: "Custom Made. Printed For Brands. Premium custom merchandise for modern Indian businesses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
