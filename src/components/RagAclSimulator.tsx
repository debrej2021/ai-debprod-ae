"use client";

import { useState } from "react";
import { ShieldCheck, Lock, CheckCircle2, FileText, Sparkles } from "lucide-react";
import { ROLES, CORPUS_CHUNKS, SAMPLE_QUERIES, type RoleId } from "@/data/ragAclDemo";

export default function RagAclSimulator() {
  const [selectedRole, setSelectedRole] = useState<RoleId>("vp_engineering");
  const activeRole = ROLES.find((r) => r.id === selectedRole) ?? ROLES[0];
  const query = SAMPLE_QUERIES[0];

  const authorizedChunks = CORPUS_CHUNKS.filter((c) =>
    activeRole.allowedScopes.includes(c.scope)
  ).sort((a, b) => b.rrfScore - a.rrfScore);

  const blockedChunks = CORPUS_CHUNKS.filter(
    (c) => !activeRole.allowedScopes.includes(c.scope)
  );

  return (
    <section id="simulator" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
            <ShieldCheck className="h-3.5 w-3.5" />
            Live Architecture Demo · Pre-Filtered Hybrid RAG-ACL
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Zero-Leakage Enterprise Retrieval Simulator
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Switch executive roles below to see how tenant/role ACLs filter Dense + BM25 + RRF retrieval{" "}
            <span className="font-medium text-slate-800">before</span> LLM synthesis.
          </p>
        </div>

        <a
          href="https://github.com/debrej2021/enterprise-hybrid-rag-acl"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100"
        >
          View GitHub Repo →
        </a>
      </div>

      {/* Role Switcher */}
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          1. Select Authenticated Persona (On-Spot Role Context)
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {ROLES.map((role) => {
            const active = role.id === selectedRole;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => setSelectedRole(role.id)}
                className={`rounded-xl border p-3 text-left transition ${
                  active
                    ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white"
                }`}
              >
                <div className="text-sm font-semibold">{role.label}</div>
                <div className={`mt-0.5 text-xs ${active ? "text-slate-300" : "text-slate-500"}`}>
                  {role.clearance}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Query & Synthesized Response */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          2. Executive Query
        </div>
        <p className="mt-1 text-sm font-medium text-slate-900">“{query.prompt}”</p>
        <div className="mt-3 rounded-lg border border-emerald-200 bg-white p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <Sparkles className="h-3.5 w-3.5" />
            Grounded Synthesis ({activeRole.label})
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            {query.answerSummary[selectedRole]}
          </p>
        </div>
      </div>

      {/* Authorized vs Blocked Chunks */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Authorized &amp; Retrieved ({authorizedChunks.length})
            </span>
            <span className="text-xs text-slate-500">Dense + BM25 + RRF</span>
          </div>
          <div className="space-y-3">
            {authorizedChunks.map((chunk) => (
              <div
                key={chunk.id}
                className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <FileText className="h-4 w-4 text-emerald-700" />
                    {chunk.title}
                  </div>
                  <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                    RRF {chunk.rrfScore.toFixed(2)}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{chunk.snippet}</p>
                <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] text-slate-500">
                  <span className="rounded bg-white px-2 py-0.5 border border-slate-200">
                    Source: {chunk.parentDoc}
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 border border-slate-200">
                    {chunk.section}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-700">
              <Lock className="h-4 w-4" />
              Pre-Filtered / ACL Blocked ({blockedChunks.length})
            </span>
            <span className="text-xs text-slate-500">Never sent to LLM</span>
          </div>
          <div className="space-y-3">
            {blockedChunks.map((chunk) => (
              <div
                key={chunk.id}
                className="rounded-xl border border-slate-200 bg-slate-100/70 p-4 opacity-80"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Lock className="h-4 w-4 text-rose-600" />
                    {chunk.title}
                  </div>
                  <span className="rounded bg-rose-100 px-2 py-0.5 text-xs font-semibold text-rose-700">
                    scope: {chunk.scope}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-500">
                  Excluded at index query boundary for role <span className="font-semibold">{activeRole.label}</span>.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
