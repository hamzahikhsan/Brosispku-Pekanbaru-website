import type { Metadata } from "next";
import { Inter } from "next/font/google";
import AdminGate from "@/components/admin/AdminGate";
import AdminNav from "@/components/admin/AdminNav";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Admin BroSisPKU",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${inter.variable} bg-surface font-sans text-ink-900`}>
        <AdminGate>
          <AdminNav />
          <main className="container-page py-8">{children}</main>
        </AdminGate>
      </body>
    </html>
  );
}
