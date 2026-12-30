import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rural Care Link | Aging in Place Coordination",
  description: "Simple care coordination for rural families and providers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}