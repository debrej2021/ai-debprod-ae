export type RoleId = "finance_lead" | "hr_director" | "external_auditor" | "vp_engineering";

export interface RoleProfile {
  id: RoleId;
  label: string;
  tenant: string;
  clearance: string;
  allowedScopes: string[];
}

export interface DocumentChunk {
  id: string;
  title: string;
  parentDoc: string;
  section: string;
  scope: string;
  tenant: string;
  denseScore: number;
  bm25Score: number;
  rrfScore: number;
  snippet: string;
}

export interface SampleQuery {
  id: string;
  prompt: string;
  answerSummary: Record<RoleId, string>;
}

export const ROLES: RoleProfile[] = [
  {
    id: "finance_lead",
    label: "Finance Lead",
    tenant: "uae-holding-prod",
    clearance: "Tier 2 · Finance & Audit",
    allowedScopes: ["finance", "governance"],
  },
  {
    id: "hr_director",
    label: "HR Director",
    tenant: "uae-holding-prod",
    clearance: "Tier 2 · People & Emiratisation",
    allowedScopes: ["hr", "governance"],
  },
  {
    id: "external_auditor",
    label: "External Auditor",
    tenant: "uae-holding-prod",
    clearance: "Tier 1 · Read-Only Compliance",
    allowedScopes: ["governance"],
  },
  {
    id: "vp_engineering",
    label: "VP Engineering",
    tenant: "uae-holding-prod",
    clearance: "Tier 3 · Architecture & Governance",
    allowedScopes: ["engineering", "governance", "finance"],
  },
];

export const CORPUS_CHUNKS: DocumentChunk[] = [
  {
    id: "chk-fin-104",
    title: "Q4 UAE Cloud FinOps & VAT Reconciliation",
    parentDoc: "FY26_UAE_Cloud_Ledger.pdf",
    section: "Section 3.2 · AWS/Azure Spend",
    scope: "finance",
    tenant: "uae-holding-prod",
    denseScore: 0.91,
    bm25Score: 0.86,
    rrfScore: 0.94,
    snippet:
      "Multi-region UAE North (Dubai) and UAE Central workloads reduced idle GPU spend by 28% after migrating batch RAG indexing to spot pools with 5% VAT invoice tagging.",
  },
  {
    id: "chk-hr-209",
    title: "Nafis Emiratisation & Executive Comp Bands",
    parentDoc: "UAE_People_Policy_2026.docx",
    section: "Section 5.1 · Leadership Bands",
    scope: "hr",
    tenant: "uae-holding-prod",
    denseScore: 0.88,
    bm25Score: 0.82,
    rrfScore: 0.89,
    snippet:
      "Restricted HR policy: Senior AI Architect and Engineering Director bands align with DIFC/ADGM benchmarks and semi-annual Emiratisation quota targets.",
  },
  {
    id: "chk-eng-312",
    title: "Pre-Filtered Hybrid RAG-ACL Pipeline Spec",
    parentDoc: "AI_Platform_Architecture_v4.md",
    section: "Section 2.4 · Security Boundary",
    scope: "engineering",
    tenant: "uae-holding-prod",
    denseScore: 0.95,
    bm25Score: 0.92,
    rrfScore: 0.97,
    snippet:
      "Tenant and role ACL predicates are enforced inside the vector + BM25 index query prior to Reciprocal Rank Fusion (RRF), guaranteeing zero cross-tenant leakage before LLM synthesis.",
  },
  {
    id: "chk-gov-401",
    title: "UAE PDPL Data Residency & Audit Provenance",
    parentDoc: "Compliance_Control_Matrix.pdf",
    section: "Control PDPL-09 · Lineage",
    scope: "governance",
    tenant: "uae-holding-prod",
    denseScore: 0.87,
    bm25Score: 0.84,
    rrfScore: 0.90,
    snippet:
      "Every generated answer must bind to parent-child chunk IDs and immutable source hashes stored in UAE-resident object storage for regulatory auditability.",
  },
];

export const SAMPLE_QUERIES: SampleQuery[] = [
  {
    id: "q-acl-residency",
    prompt: "How do we enforce UAE PDPL compliance, cloud cost controls, and HR policy isolation in our AI platform?",
    answerSummary: {
      finance_lead:
        "Authorized chunks confirm UAE-resident lineage controls (PDPL-09) and a 28% GPU cost reduction in UAE North/Central with 5% VAT tagging. HR compensation bands and internal engineering specs were pre-filtered out before synthesis.",
      hr_director:
        "Authorized chunks surface Nafis Emiratisation & DIFC/ADGM leadership band alignment alongside PDPL-09 audit provenance. Financial ledger details and internal engineering specs were excluded at the index boundary.",
      external_auditor:
        "Read-only compliance view confirms Control PDPL-09 parent-child provenance and UAE-resident storage. Finance, HR, and internal Engineering documents are strictly blocked by pre-retrieval ACLs.",
      vp_engineering:
        "Full technical and governance context retrieved: pre-filtered Dense + BM25 + RRF pipeline eliminates cross-tenant leakage, backed by PDPL-09 lineage and 28% Cloud FinOps savings. HR PII remains isolated.",
    },
  },
];
