import type { Metadata } from "next";
import { Bangers, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const bangers = Bangers({
  weight: "400",
  variable: "--font-bangers",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://variel-portfolio.vercel.app"
  ),
  title: "Variel Marasi Sirait — Data Science, Backend & Full Stack Portfolio",
  description:
    "Comic-themed engineering portfolio of Variel Marasi Sirait: 7th-semester Information Systems student at Universitas Amikom Yogyakarta and Backend Developer intern at Disnaker Sleman.",
  openGraph: {
    title: "Variel Marasi Sirait — Comic Edition Portfolio",
    description:
      "Data Science, Backend Engineering, and Full Stack Web Development. Currently interning at Disnaker Sleman.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bangers.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col halftone-bg">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
