import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site, metadata_ } from "@/data/site";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  title: metadata_.title,
  description: metadata_.description,
  metadataBase: new URL("https://jisan-personal-brand.vercel.app"),
  openGraph: {
    title: metadata_.title,
    description: metadata_.description,
    type: "website",
    locale: "en_US",
    siteName: site.name,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Jisan Al Banna — CSE Student & Web Product Builder" }],
  },
  twitter: {
    card: "summary_large_image",
    title: metadata_.title,
    description: metadata_.description,
    images: ["/og.jpg"],
  },
  authors: [{ name: site.name }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-background font-sans text-ink">
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
