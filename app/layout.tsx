import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import SiteHeader from "./ui/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Shows in the browser tab and in search results
export const metadata: Metadata = {
  title: "Stitchcraft",
  description: "Your personal grimoire for crochet and knitting patterns.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Header with the home button, reads the cookie, so it waits inside <Suspense> */}
        <Suspense fallback={null}>
          <SiteHeader />
        </Suspense>

        {children}
      </body>
    </html>
  );
}
