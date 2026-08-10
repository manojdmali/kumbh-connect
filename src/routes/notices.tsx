import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell } from "@/components/site/PageShell";
import { NOTICES } from "@/data/mock";
import { FileText, Search, Download, Star } from "lucide-react";

export const Route = createFileRoute("/notices")({
  head: () => ({
    meta: [
      { title: "Documents & Notices — Nashik Kumbh Mela 2027" },
      { name: "description", content: "Tenders, Government Resolutions, circulars, advisories and press releases published by the Nashik–Trimbakeshwar Kumbh Mela Authority." },
      { property: "og:title", content: "Documents & Notices — Nashik Kumbh Mela 2027" },
      { property: "og:description", content: "Official departmental updates published through a Create → Review → Approve → Publish workflow." },
    ],
  }),
  component: NoticesPage,
});

const CATS = ["All", "Tender", "GR", "Press", "Advisory"] as const;

function NoticesPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");

  const list = useMemo(
    () =>
      NOTICES.filter(
        (n) =>
          (cat === "All" || n.cat === cat) &&
          (q.trim() === "" ||
            `${n.title} ${n.dept} ${n.cat}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [q, cat],
  );

  return (
    <PageShell>
      <header className="mb-8">
        <div className="text-xs uppercase tracking-widest text-accent">Documents & Notices · CMS</div>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">Official departmental updates</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Tenders, GRs, circulars and press releases — published through a Create → Review → Approve → Publish workflow.
        </p>
      </header>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2 rounded-xl border bg-card px-3 py-2.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search notices, tenders, circulars…"
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                cat === c ? "border-transparent bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-card">
        {list.map((n) => (
          <article key={n.id} className="flex items-start gap-4 border-b p-4 last:border-b-0 hover:bg-secondary/50">
            <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-accent/10 text-accent">
              <span className="font-display text-lg leading-none">{n.d}</span>
              <span className="text-[11px] uppercase">{n.m}</span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-secondary-foreground">{n.cat}</span>
                {n.featured && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent">
                    <Star className="h-3 w-3" /> Featured
                  </span>
                )}
                <span className="text-[11px] text-muted-foreground">{n.id}</span>
              </div>
              <h2 className="mt-1 text-base font-medium">{n.title}</h2>
              <div className="mt-1 text-xs text-muted-foreground">{n.dept} · {n.langs}</div>
            </div>
            <button className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-secondary">
              <Download className="h-3.5 w-3.5" /> <span className="hidden sm:inline">PDF</span>
            </button>
          </article>
        ))}
        {list.length === 0 && (
          <div className="flex items-center gap-3 p-8 text-sm text-muted-foreground">
            <FileText className="h-4 w-4" /> No notices match your search.
          </div>
        )}
      </div>
    </PageShell>
  );
}
