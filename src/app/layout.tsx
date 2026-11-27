import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Debashis Mohapatra | Principal AI & Cloud Architect | Engineering Director (UAE)",
  description:
    "UAE Executive AI & Cloud Architecture Hub. Explore live pre-filtered Hybrid RAG-ACL retrieval, UAE case studies including PrepCo Hub, and 17+ years of engineering leadership.",
  metadataBase: new URL("https://ai.debprod.ae"),
  openGraph: {
    title: "Debashis Mohapatra — Enterprise AI & Engineering Leadership (UAE)",
    description:
      "Live Hybrid RAG-ACL simulator, UAE bilingual marketplace & PDPL architecture case studies, and 17+ years leading engineering teams.",
    url: "https://ai.debprod.ae",
    siteName: "ai.debprod.ae",
    locale: "en_AE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-[#FAF8F5] text-slate-900 antialiased transition-colors duration-200 selection:bg-amber-200 selection:text-slate-900 dark:bg-[#070B14] dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
