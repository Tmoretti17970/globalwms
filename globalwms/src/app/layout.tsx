import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GlobalWMS - Warehouse Management System",
  description: "Modern warehouse management system for inventory, orders, shipping, and receiving",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
