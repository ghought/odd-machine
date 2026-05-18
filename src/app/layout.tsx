import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Odd Machine",
    template: "%s — Odd Machine",
  },
  description:
    "A studio at the intersection of AI, games, fiction, and weird internet projects.",
  metadataBase: new URL("https://oddmachine.com"),
  openGraph: {
    title: "Odd Machine",
    description:
      "A studio at the intersection of AI, games, fiction, and weird internet projects.",
    url: "https://oddmachine.com",
    siteName: "Odd Machine",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Odd Machine",
    description:
      "A studio at the intersection of AI, games, fiction, and weird internet projects.",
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
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
