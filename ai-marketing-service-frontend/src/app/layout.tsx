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
  title: "AI Marketing Service — ad spend and performance in one place",
  description:
    "A personal marketing tool: connect Google, Meta, TikTok and Reddit ad accounts and see spend and performance in one place.",
  keywords: [
    "ad analytics",
    "marketing dashboard",
    "ROAS",
    "Google Ads",
    "Meta Ads",
    "TikTok Ads",
    "Reddit Ads",
  ].join(", "),
  openGraph: {
    title: "AI Marketing Service — ad spend and performance in one place",
    description:
      "Connect your ad accounts and see spend and performance across platforms in one place.",
    type: "website",
    siteName: "AI Marketing Service",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
