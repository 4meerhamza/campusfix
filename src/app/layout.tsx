import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CampusFix — Smart Campus Issue Reporting",
  description: "Report and track campus problems in one place.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-navy-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
