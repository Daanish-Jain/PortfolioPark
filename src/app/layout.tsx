import type { Metadata } from "next";
import { Playfair_Display, Outfit, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const eternal = localFont({
  src: "./fonts/eternal.ttf",
  variable: "--font-eternal",
});

const bienvenido = localFont({
  src: "./fonts/Bienvenido.ttf",
  variable: "--font-bienvenido",
});

export const metadata: Metadata = {
  title: "Daanish Jain - Immersive Amusement Park Portfolio",
  description: "Spend an afternoon inside the virtual amusement park showcasing AI engineering, computer vision research, full stack dev, and leadership.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${outfit.variable} ${geistMono.variable} ${eternal.variable} ${bienvenido.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-warm-ivory text-text-dark">{children}</body>
    </html>
  );
}

