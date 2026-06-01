import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RestroPOS — Restaurant Management Platform",
  description: "India's leading restaurant POS & management software. Trusted by 1,00,000+ food outlets. Billing, inventory, orders, CRM & more.",
  keywords: "restaurant POS, restaurant management software, billing software, inventory management, KOT, restaurant India",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <div className="grain" />
        {children}
      </body>
    </html>
  );
}
