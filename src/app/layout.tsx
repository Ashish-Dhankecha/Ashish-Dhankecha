import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SkipToContent } from "@/components/layout/skip-to-content";
import { Navbar } from "@/components/portfolio/navbar";
import { Footer } from "@/components/portfolio/footer";
import { CustomCursor } from "@/components/portfolio/custom-cursor";
import { constructMetadata } from "@/lib/metadata";
import { PersonAndWebSiteJsonLd, FaqJsonLd } from "@/components/seo/json-ld";
import "@/styles/globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = constructMetadata();

export const viewport: Viewport = {
  themeColor: "#292D32",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen flex flex-col bg-[#292d32] text-zinc-300 font-sans antialiased"
        suppressHydrationWarning
      >
        <PersonAndWebSiteJsonLd />
        <FaqJsonLd />
        <CustomCursor />
        <SkipToContent />
        <Navbar />
        <main id="main-content" className="flex-1 flex flex-col relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
