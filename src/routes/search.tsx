import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { SNAN_DATES, FACILITIES, NEWS, FAQ, ALERTS } from "@/data/mock";
import { useState, useMemo } from "react";
import { Search as SearchIcon } from "lucide-react";

export const Route = createFileRoute("/search")({
  head: () => ({ meta: [{ title: "Search — Nashik Mahakumbh 2027" }, { name: "description", content: "Search across the portal." }]}),
  component: SearchPage,
});

function SearchPage() {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    if (!q.trim()) return [];
    const s = q.toLowerCase();
    const R: { section: string; label: string; to: string }[] = [];
    SNAN_DATES.forEach((d) => d.name.toLowerCase().includes(s) && R.push({ section: "Snan", label: `${d.name} · ${d.date}`, to: "/snan-calendar" }));
    FACILITIES.forEach((f) => (f.name + f.type).toLowerCase().includes(s) && R.push({ section: "Facility", label: f.name, to: `/facilities?focus=${f.id}` }));
    NEWS.forEach((n) => n.title.toLowerCase().includes(s) && R.push({ section: "News", label: n.title, to: "/media" }));
    FAQ.forEach((f) => f.q.toLowerCase().includes(s) && R.push({ section: "FAQ", label: f.q, to: "/faq" }));
    ALERTS.forEach((a) => a.title.toLowerCase().includes(s) && R.push({ section: "Alert", label: a.title, to: "/alerts" }));
    return R;
  }, [q]);
  return (
    <PageShell>
      <header className="mb-8">
        <div className="text-xs uppercase tracking-widest text-accent">Global Search</div>
        <h1 className="mt-2 font-display text-5xl">Find anything.</h1>
      </header>
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 shadow-sm">
          <SearchIcon className="h-5 w-5 text-muted-foreground" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ramkund, medical camp, next snan, parking…" className="flex-1 bg-transparent text-lg outline-none" />
        </div>
        <div className="mt-6 space-y-2">
          {results.length === 0 && q && <div className="text-muted-foreground">No matches — try KumbhDoot instead.</div>}
          {results.map((r, i) => (
            <Link key={i} to={r.to} className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3 hover:border-accent">
              <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] uppercase tracking-widest text-accent">{r.section}</span>
              <span className="flex-1">{r.label}</span>
              <span className="text-muted-foreground">→</span>
            </Link>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
