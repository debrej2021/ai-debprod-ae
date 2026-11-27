import RagAclSimulator from "@/components/RagAclSimulator";
import LeadershipTrackRecord from "@/components/LeadershipTrackRecord";
import { ArrowUpRight, MapPin, Shield, Terminal } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Top Bar */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-amber-400">
              DM
            </span>
            <div>
              <div className="text-sm font-bold text-slate-900">ai.debprod.ae</div>
              <div className="text-[11px] text-slate-500">Debashis Mohapatra · UAE Leadership Hub</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/debrej2021"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              GitHub
            </a>
            <a
              href="#simulator"
              className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Launch RAG-ACL Demo
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
        <section className="rounded-3xl bg-slate-900 p-7 text-white shadow-lg sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
            <MapPin className="h-3.5 w-3.5" />
            Built for UAE CTOs, VP Engineering &amp; Executive Search
          </div>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
            Engineering Director &amp; Principal AI / Cloud Architect
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            17+ years leading ~70-person engineering organizations and shipping production AI,
            multi-tenant SaaS, ERP integrations, and Cloud Data Lakes across Healthcare, Real Estate,
            and Industrial enterprises.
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
              href="https://github.com/debrej2021/enterprise-hybrid-rag-acl"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              <Terminal className="h-4 w-4" />
              enterprise-hybrid-rag-acl
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* Interactive Demo */}
        <RagAclSimulator />

        {/* Leadership Track Record */}
        <LeadershipTrackRecord />
      </div>
    </main>
  );
}
