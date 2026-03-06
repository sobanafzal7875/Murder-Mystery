import type { Metadata } from "next";
import { Playfair_Display, Special_Elite, Courier_Prime, Bebas_Neue } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const specialElite = Special_Elite({
  weight: "400",
  variable: "--font-special-elite",
  subsets: ["latin"],
});

const courierPrime = Courier_Prime({
  weight: ["400", "700"],
  variable: "--font-courier-prime",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas-neue",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SHADOW FILES — Classified Documentary",
  description: "A documentary investigation into the murders that shook London. Uncover the truth beneath the floorboards of silence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${specialElite.variable} ${courierPrime.variable} ${bebasNeue.variable} font-courier antialiased bg-[#0d0b08] text-[#d4b483] selection:bg-white/10 selection:text-white overflow-x-hidden cursor-crosshair`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
