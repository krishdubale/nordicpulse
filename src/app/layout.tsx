import type { Metadata } from "next";
import { Merriweather, Inter } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-merriweather",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Nordic Pulse — Norske Nyheter",
  description: "Din kilde til norske nyheter. Politikk, økonomi, teknologi, kultur og sport.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="no">
      <body className={`${merriweather.variable} ${inter.variable}`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
