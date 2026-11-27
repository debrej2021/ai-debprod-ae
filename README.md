# ai.debprod.ae — Executive AI & Engineering Leadership Hub

A Next.js (App Router) + React + TypeScript + Tailwind CSS project showcasing Debashis Mohapatra's Engineering Director & Principal AI / Cloud Architect work for UAE employers, featuring an interactive Pre-Filtered Hybrid RAG-ACL simulator.

## 1. Extract & Run Locally (Windows)

Unzip this archive into `C:\Users\Admin\OneDrive\Impacts-Countries\UAE`, then run:

```powershell
cd C:\Users\Admin\OneDrive\Impacts-Countries\UAE
npm install
npm run dev
```

Open http://localhost:3000 to preview.

## 2. Deploy to Vercel

1. Push this folder to a GitHub repository under `debrej2021` (for example `ai-debprod-ae`).
2. In Vercel, click **Add New Project** and import the repository.
3. Click **Deploy** (Next.js is auto-detected; no extra build config needed).

## 3. Attach `ai.debprod.ae` in Vercel + Etisalat `nic.ae`

1. In Vercel: **Project Settings → Domains → Add** `ai.debprod.ae`.
2. Vercel will display:
   - A `CNAME` record for host `ai` (pointing to your Vercel DNS target, e.g. `*.vercel-dns-017.com`)
   - A `TXT` verification record for `_vercel` (if prompted)
3. Log in to Etisalat DNS Manager (`nic.ae`) for `debprod.ae`, add those exact `CNAME` and `TXT` records, and wait ~15–30 minutes for SSL provisioning.
