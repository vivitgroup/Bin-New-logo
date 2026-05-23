import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bin Siddiq Fabric — Premium Quality Fabrics",
  description: "Bin Siddiq Fabric — Premium quality upholstery and curtain fabrics. Luxury textiles since 1942.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
