import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/providers/theme-provider";
import { MarketDataProvider } from "@/providers/market-data-provider";
import { FavoritesProvider } from "@/providers/favorites-provider";
import { RecentlyViewedProvider } from "@/providers/recently-viewed-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const fontSans = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rightware Crypto — Real-Time Market Dashboard",
  description:
    "Live cryptocurrency market data dashboard with real-time price tracking, favorites, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fontSans.variable} font-sans antialiased`}>
        <ThemeProvider>
          <FavoritesProvider>
            <RecentlyViewedProvider>
              <MarketDataProvider>
                <Header />
                <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
                  {children}
                </main>
                <Footer />
              </MarketDataProvider>
            </RecentlyViewedProvider>
          </FavoritesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
