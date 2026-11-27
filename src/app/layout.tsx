import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Debashis Mohapatra | Principal AI & Cloud Architect | Engineering Director",
  description:
    "Interactive Enterprise AI & Hybrid RAG-ACL Architecture Lab for UAE technology leaders. 17+ years scaling engineering orgs (~70 engineers) and production AI/Cloud systems.",
  metadataBase: new URL("https://ai.debprod.ae"),
  openGraph: {
    title: "Debashis Mohapatra — Enterprise AI & Engineering Leadership (UAE)",
    description:
      "Explore live pre-filtered Hybrid RAG-ACL retrieval, provenance architecture, and 17+ years of engineering leadership across Healthcare, Real Estate, and Industrial SaaS.",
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
    <html lang="en">
      <body className="antialiased selection:bg-amber-200 selection:text-slate-900">
        {children}
      </body>
    </html>
  );
}
