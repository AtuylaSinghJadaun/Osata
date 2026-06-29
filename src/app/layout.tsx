import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/context/CartContext";
import { AuthProvider } from "@/lib/context/AuthContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OSATA | Luxury Fragrances & Apparels",
  description: "Premium Indian perfume and apparel brand.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Preload first 5 scroll sequence images for faster hero reveal */}
        <link rel="preload" href="/scroll-sequences/ezgif-frame-001.png" as="image" fetchPriority="high" />
        <link rel="preload" href="/scroll-sequences/ezgif-frame-002.png" as="image" fetchPriority="high" />
        <link rel="preload" href="/scroll-sequences/ezgif-frame-003.png" as="image" fetchPriority="high" />
        <link rel="preload" href="/scroll-sequences/ezgif-frame-004.png" as="image" fetchPriority="high" />
        <link rel="preload" href="/scroll-sequences/ezgif-frame-005.png" as="image" fetchPriority="high" />
        <link rel="preload" href="/scroll-sequences/ezgif-frame-006.png" as="image" fetchPriority="high" />
        <link rel="preload" href="/scroll-sequences/ezgif-frame-007.png" as="image" fetchPriority="high" />
        <link rel="preload" href="/scroll-sequences/ezgif-frame-008.png" as="image" fetchPriority="high" />
        <link rel="preload" href="/scroll-sequences/ezgif-frame-009.png" as="image" fetchPriority="high" />
        <link rel="preload" href="/scroll-sequences/ezgif-frame-010.png" as="image" fetchPriority="high" />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        <AuthProvider>
          <CartProvider>
            <Header />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
