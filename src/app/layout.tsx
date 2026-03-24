import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Dota 2 Codex",
    default: "Dota 2 Codex - Learning Platform",
  },
  description: "Learn and master heroes, items, and mechanics of Dota 2 with our comprehensive web application.",
  keywords: ["Dota 2", "Heroes", "Items", "Guides", "MOBA", "Esports", "Learning"],
  openGraph: {
    title: "Dota 2 Codex",
    description: "The ultimate learning platform for Dota 2.",
    url: "https://dota2codex.example.com",
    siteName: "Dota 2 Codex",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dota 2 Codex",
    description: "The ultimate learning platform for Dota 2. Explore heroes, build items, and master the map.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          geistSans.variable,
          geistMono.variable,
          "min-h-screen bg-dota-darker text-foreground font-sans antialiased flex flex-col"
        )}
      >
        <header className="sticky top-0 z-50 w-full border-b border-border bg-dota-dark/80 backdrop-blur">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold flex items-center gap-2 group transition-opacity hover:opacity-80">
              <div className="w-8 h-8 bg-dota-red rounded-sm flex items-center justify-center shadow-lg group-hover:bg-dota-red-hover transition-colors">
                <span className="text-white text-xs">D2</span>
              </div>
              <span className="cursor-pointer tracking-tight">Dota 2 Codex</span>
            </Link>
            <nav className="flex gap-6 text-sm font-medium text-muted">
              <Link href="/heroes" className="hover:text-white transition-colors">Heroes</Link>
              <Link href="/items" className="hover:text-white transition-colors">Items</Link>
              <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border bg-dota-dark py-8 px-4 text-center text-sm text-muted mt-auto">
          <p>Not affiliated with Valve Corporation. Dota 2 is a registered trademark of Valve.</p>
        </footer>
      </body>
    </html>
  );
}
