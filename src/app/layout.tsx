import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import CarsProvider from "@/components/providers/CarsProvider";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ajay Car Rental — Drive Beyond Ordinary",
  description:
    "Premium self-drive and chauffeur car rentals in India. Mahindra Thar, Hyundai Creta, Toyota Innova and more — booked in minutes on WhatsApp.",
  keywords: [
    "car rental",
    "self drive cars",
    "luxury car rental India",
    "Ajay Car Rental",
    "Thar rental",
    "Innova rental",
  ],
  openGraph: {
    title: "Ajay Car Rental — Drive Beyond Ordinary",
    description:
      "Handpicked cars, immaculate detailing, and a WhatsApp concierge. Reserve your next drive.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070709",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${serif.variable}`}>
      <body className="bg-obsidian font-sans text-white antialiased">
        <CarsProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </CarsProvider>
      </body>
    </html>
  );
}
