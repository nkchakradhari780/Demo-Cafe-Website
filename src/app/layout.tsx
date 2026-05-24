import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "L'Ambre | Premium Modern Fine Dining Restaurant",
  description:
    "Indulge in a premium gastronomic journey at L'Ambre. Wood-fired artisanal pizzas, bespoke coffees, luxury desserts, and handcrafted cocktails in a warm, cream and gold sensory environment.",
  keywords: ["fine dining", "luxury restaurant", "modern pizza", "artisanal coffee", "gourmet dessert", "L'Ambre", "private salon"],
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal?: React.ReactNode; // For intercepting routes if needed
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal font-sans selection:bg-gold-light selection:text-charcoal-light">
        <Navbar />
        <main className="flex-grow flex flex-col">{children}</main>
        {modal}
        <Footer />
      </body>
    </html>
  );
}
