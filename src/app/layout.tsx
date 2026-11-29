import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Who Are Ya? - The Ultimate Guessing Game",
  description: "Guess the footballer, celebrity, or cricketer in 8 tries! A daily quiz game like Wordle for sports and entertainment fans.",
  keywords: ["Who Are Ya", "guessing game", "football quiz", "Wordle", "sports quiz", "celebrity quiz", "cricket quiz"],
  icons: {
    icon: "/favicon.png",
  },
};

import Script from "next/script";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9074769053982810"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {/* Google tag (gtag.js) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-NM8PSPTRS6"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-NM8PSPTRS6');
          `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0f1117] text-white min-h-screen flex flex-col`}
        suppressHydrationWarning
      >
        <Header />
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 pt-2 pb-8">
          {children}
        </main>
        <Footer />
        <Toaster />
        <Script
          id="adsterra-social-bar"
          data-cfasync="false"
          src="https://bicea.org/14/67976b696a00de2802a141a5d5879a8a"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
