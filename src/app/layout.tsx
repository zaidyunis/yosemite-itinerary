import type { Metadata } from "next";
import { Caveat, Literata, Oswald } from "next/font/google";
import { SiteNav } from "@/components/SiteNav";
import { trip } from "@/data/trip";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${trip.name} — Irvine · Yosemite · Tahoe`,
  description: trip.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${literata.variable} ${caveat.variable} h-full`}
    >
      <body className="flex min-h-full flex-col antialiased">
        <SiteNav />
        <div className="relative z-0 flex flex-1 flex-col">{children}</div>
      </body>
    </html>
  );
}
