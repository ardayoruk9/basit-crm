import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Basit CRM",
  description: "Next.js + Neon PostgreSQL ile basit müşteri yönetimi",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <header className="topbar">
          <div className="container topbar-inner">
            <Link href="/" className="logo">
              Basit CRM
            </Link>
            <nav>
              <Link href="/">Panel</Link>
              <Link href="/customers">Müşteriler</Link>
              <Link href="/customers/new" className="btn primary small">
                + Yeni Müşteri
              </Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
