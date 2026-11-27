import RagAclSimulator from "@/components/RagAclSimulator";
import UaeCaseStudies from "@/components/UaeCaseStudies";
import LeadershipTrackRecord from "@/components/LeadershipTrackRecord";
import ThemeToggle from "@/components/ThemeToggle";
import { ArrowUpRight, MapPin, Shield, Terminal } from "lucide-react";

export default function HomePage() {
  return (
    <main className="uae-lattice-bg min-h-screen">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-amber-200/70 bg-[#FAF8F5]/90 backdrop-blur dark:border-slate-800 dark:bg-[#070B14]/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-slate-900 to-slate-800 text-xs font-bold text-amber-400 ring-1 ring-amber-400/40">
              DM
            </span>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">ai.debprod.ae</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Debashis Mohapatra Â· UAE Leadership Hub
              </div>
            </div>
          </div>

          <nav className="flex items-center gap-3">
            <a
              href="#case-studies"
              className="hidden text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white sm:inline"
            >
              UAE Case Studies
            </a>
            <a
              href="https://github.com/debrej2021"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              GitHub
            </a>
            <ThemeToggle />
            <a
              href="#simulator"
              className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
            >
              Launch RAG-ACL Demo
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-br from-[#0B1120] via-[#111A2E] to-[#0E2421] p-7 text-white shadow-xl sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
            <MapPin className="h-3.5 w-3.5" />
            Built for UAE CTOs, VP Engineering &amp; Executive Search
          </div>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
            Engineering Director &amp; Principal AI / Cloud Architect
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            17+ years leading ~70-person engineering organizations and shipping production AI,
            bilingual UAE platforms, multi-tenant SaaS, ERP integrations, and Cloud Data Lakes.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#simulator"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
            >
              <Shield className="h-4 w-4" />
              Test Live Hybrid RAG-ACL Sandbox
            </a>
            <a
              href="#case-studies"
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/20"
            >
              Explore UAE Case Studies
            </a>
            <a
              href="https://github.com/debrej2021/enterprise-hybrid-rag-acl"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              <Terminal className="h-4 w-4" />
              enterprise-hybrid-rag-acl
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* Interactive Demo */}
        <RagAclSimulator />

        {/* UAE Case Studies */}
        <UaeCaseStudies />

        {/* Leadership Track Record */}
        <LeadershipTrackRecord />

        <footer className="border-t border-amber-200/70 pt-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          Debashis Mohapatra Â· Dubai / UAE Tech Leadership Â·{" "}
          <a
            href="https://ai.debprod.ae"
            className="font-semibold text-slate-700 hover:underline dark:text-amber-300"
          >
            ai.debprod.ae
          </a>
        </footer>
      </div>
    </main>
  );
}
