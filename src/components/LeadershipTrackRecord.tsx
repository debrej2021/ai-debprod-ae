import { Building2, Users, Cpu, Layers } from "lucide-react";

const MILESTONES = [
  {
    icon: Cpu,
    role: "Co-Founder & CTO · Worthum (2024–2025)",
    impact:
      "Owned end-to-end product architecture, AI/Python workflows, cloud infrastructure, and executive delivery from zero to production.",
  },
  {
    icon: Users,
    role: "Director of Engineering · Upfront Healthcare",
    impact:
      "Led ~70 engineers across .NET, React, Angular, and QA teams; partnered directly with Product Management and reported to the CTO.",
  },
  {
    icon: Building2,
    role: "Enterprise Engineering · JLL, Koch Industries & Accenture",
    impact:
      "Delivered mission-critical SaaS/PaaS platforms, ERP transaction integrations, and enterprise Data Lakes across global regulated environments.",
  },
  {
    icon: Layers,
    role: "Core Stack & AI Architecture",
    impact:
      ".NET 10 / C#, Python / PyTorch, GenAI / Hybrid RAG-ACL, AWS & Azure, React, Angular, and multi-tenant Data Lakes.",
  },
];

export default function LeadershipTrackRecord() {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          Executive &amp; Engineering Track Record
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          17+ years bridging hands-on Principal AI/Cloud architecture with large-scale engineering leadership.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {MILESTONES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.role}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <div className="rounded-lg bg-slate-900 p-2 text-amber-400">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">{item.role}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.impact}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
