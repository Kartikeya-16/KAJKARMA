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
  title: "KajKarma",
  description: "Strategic Solutions, AI Automation, and Digital Products",
  icons: {
    icon: "/KAJKARMA SIGN1 1 (2).svg",
    shortcut: "/KAJKARMA SIGN1 1 (2).svg",
    apple: "/KAJKARMA SIGN1 1 (2).svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Preload hero images for faster loading */}
        <link rel="preload" href="/heero.svg" as="image" />
        <link rel="preload" href="/robott.svg" as="image" />
        <link rel="preload" href="/whatsappp.svg" as="image" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
