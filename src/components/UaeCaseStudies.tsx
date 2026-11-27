import { ArrowUpRight, Globe2, ShieldAlert } from "lucide-react";

const CASE_STUDIES = [
  {
    badge: "UAE EdTech & Marketplace · Live Production",
    title: "PrepCo Hub — Bilingual (EN/AR RTL) 7-Emirate Course Platform",
    summary:
      "Architected a UAE-focused bilingual course aggregator with an English/Arabic RTL interface, 7-Emirate provider filtering, and a stored-credit customer wallet design built around automated UAE 5% VAT compliance.",
    stack: ["Next.js / Vercel", "EN/عربي RTL", "7-Emirate Filtering", "UAE VAT Wallet", "nic.ae DNS"],
    href: "https://prepco-hub-v2-final-lake.vercel.app/",
    linkLabel: "Visit PrepCo Hub",
    icon: Globe2,
  },
  {
    badge: "UAE Enterprise AI · Reference Architecture",
    title: "Pre-Filtered Hybrid RAG-ACL for Regulated Multi-Tenant Orgs",
    summary:
      "Designed a zero-leakage retrieval architecture tailored for UAE banking, healthcare, and holding groups—enforcing tenant and role ACLs before Dense + BM25 + RRF ranking, with parent-child provenance for PDPL auditability.",
    stack: ["Python", "Dense + BM25 + RRF", "Tenant/Role ACLs", "Parent-Child Provenance", "UAE PDPL"],
    href: "https://github.com/debrej2021/enterprise-hybrid-rag-acl",
    linkLabel: "Inspect Architecture Repo",
    icon: ShieldAlert,
  },
];

export default function UaeCaseStudies() {
  return (
    <section id="case-studies" className="space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            UAE Case Studies
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Regional Systems &amp; Production Blueprints
          </h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Built for UAE bilingual UX, VAT compliance, and PDPL data governance.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {CASE_STUDIES.map((cs) => {
          const Icon = cs.icon;
          return (
            <article
              key={cs.title}
              className="flex flex-col justify-between rounded-2xl border border-amber-200/70 bg-white p-6 shadow-sm transition hover:border-amber-400/80 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-amber-500/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300">
                    <Icon className="h-3.5 w-3.5" />
                    {cs.badge}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                  {cs.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {cs.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cs.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-amber-200/80 bg-amber-50/60 px-2.5 py-1 text-xs font-medium text-amber-900 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                <a
                  href={cs.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 hover:text-amber-700 dark:text-amber-300 dark:hover:text-amber-200"
                >
                  {cs.linkLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
