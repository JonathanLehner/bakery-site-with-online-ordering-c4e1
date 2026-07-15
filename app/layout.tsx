import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Bäckerei Kornblume — Handwerksbäckerei in Zürich",
    template: "%s · Bäckerei Kornblume",
  },
  description:
    "Small artisan bakery in Zürich's Kreis 4. Fresh bread, Gipfeli and Swiss pastries every morning — order online for pickup.",
};

const nav = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/order", label: "Order" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-espresso">
        <header className="border-b border-espresso/10">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link href="/" className="font-serif text-2xl tracking-tight">
              Bäckerei <span className="text-rye">Kornblume</span>
            </Link>
            <nav className="flex gap-6 text-sm font-medium">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="hover:text-rye transition-colors"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-espresso/10 bg-espresso text-cream">
          <div className="mx-auto grid max-w-5xl gap-8 px-6 py-10 sm:grid-cols-3 text-sm">
            <div>
              <p className="font-serif text-lg mb-2">Bäckerei Kornblume</p>
              <p className="text-cream/70">
                Zweierstrasse 42
                <br />
                8004 Zürich
              </p>
            </div>
            <div>
              <p className="font-serif text-lg mb-2">Opening hours</p>
              <p className="text-cream/70">
                Tue–Fri 6:30–18:30
                <br />
                Sat–Sun 7:00–16:00
                <br />
                Monday closed
              </p>
            </div>
            <div>
              <p className="font-serif text-lg mb-2">Contact</p>
              <p className="text-cream/70">
                +41 44 241 88 22
                <br />
                hallo@kornblume.ch
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
