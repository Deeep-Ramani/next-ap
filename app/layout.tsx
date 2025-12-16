import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Next AP - Modern Web Development",
    template: "%s | Next AP"
  },
  description: "Professional web development services using cutting-edge technologies like Next.js, React, and TypeScript.",
  keywords: ["web development", "Next.js", "React", "TypeScript", "modern web apps"],
  authors: [{ name: "Next AP Team" }],
  creator: "Next AP",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nextap.com",
    siteName: "Next AP",
    title: "Next AP - Modern Web Development",
    description: "Professional web development services using cutting-edge technologies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Next AP - Modern Web Development",
    description: "Professional web development services using cutting-edge technologies.",
    creator: "@nextap",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
