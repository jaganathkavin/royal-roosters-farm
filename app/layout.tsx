import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"]
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata: Metadata = {
  title: "Royal Roosters Farm | Premium Healthy Roosters",
  description:
    "Browse healthy, vaccinated premium roosters with transparent pricing, WhatsApp ordering, delivery support, and trusted farm care.",
  metadataBase: new URL("https://royal-roosters-farm.vercel.app"),
  openGraph: {
    title: "Royal Roosters Farm",
    description:
      "Premium rooster listings with clear details, trusted delivery, WhatsApp ordering, and mobile-friendly browsing.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${manrope.variable}`}>{children}</body>
    </html>
  );
}
