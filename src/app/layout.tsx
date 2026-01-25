import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANA 3D Cargo Management System",
  description: "Real-time 3D cargo tracking and warehouse management for ANA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-[#0A0A0A]">
        {children}
      </body>
    </html>
  );
}
