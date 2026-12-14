import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Inter,
  JetBrains_Mono,
  IBM_Plex_Sans_Arabic,
  Cairo,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/language-context";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-ar",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "Al-Mogdad Al-Tayeb | Data & Software Engineering Portfolio",
  description:
    "Senior Data Analyst, BI Developer & Full-Stack Software Engineer in Riyadh, Saudi Arabia.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} ${ibmPlexArabic.variable} ${cairo.variable} antialiased`}
    >
      <body className="min-h-screen bg-white text-[#111827] selection:bg-[#C8102E] selection:text-white">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}