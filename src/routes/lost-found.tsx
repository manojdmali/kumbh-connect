import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { LOST_FOUND } from "@/data/mock";
import { useState } from "react";
import { Upload, Search, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/lost-found")({
  head: () => ({ meta: [
    { title: "Lost & Found — Nashik Mahakumbh 2027" },
    { name: "description", content: "Report a missing person or item, or search the active registry." },
  ]}),
  component: LostFound,
});

function LostFound() {
  const [q, setQ] = useState("");
  const list = LOST_FOUND.filter((l) => (l.desc + l.location + l.type + l.id).toLowerCase().includes(q.toLowerCase()));
  return (
    <PageShell>
      <header className="mb-10">
        <div className="text-xs uppercase tracking-widest text-accent">Lost & Found</div>
        <h1 className="mt-2 font-display text-5xl">Reunions in real time.</h1>
      </header>
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="mb-3 flex items-center gap-2 rounded-full border bg-card px-3 py-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by ID, description or location…" className="flex-1 bg-transparent text-sm outline-none" />
          </div>
          <ul className="space-y-2">
            {list.map((l) => (
              <li key={l.id} className="flex items-center gap-4 rounded-xl border bg-card p-4">
                <div className="flex h-11 w-14 shrink-0 items-center justify-center rounded-lg bg-secondary text-xs font-mono">{l.id}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2"><span className="text-xs uppercase tracking-widest text-muted-foreground">{l.type}</span><span className="text-xs text-muted-foreground">· {l.location}</span></div>
                  <div className="font-medium">{l.desc}</div>
                </div>
                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs ${l.status === "Reunited" ? "bg-emerald-500/15 text-emerald-700" : "bg-accent/15 text-accent"}`}>
                  {l.status === "Reunited" && <CheckCircle2 className="h-3 w-3" />}{l.status}
                </span>
                <span className="ml-2 text-xs text-muted-foreground">{l.time}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="rounded-2xl border bg-card p-6">
          <h3 className="font-display text-xl">Report new</h3>
          <p className="mt-1 text-sm text-muted-foreground">Photo & short description helps volunteers move quickly.</p>
          <form className="mt-4 space-y-3 text-sm" onSubmit={(e) => { e.preventDefault(); alert("Case #L204 opened. Nearest help desk contacted."); }}>
            <select className="w-full rounded-lg border bg-background px-3 py-2"><option>Person</option><option>Child</option><option>Bag</option><option>Phone</option><option>Other</option></select>
            <input placeholder="Short description" className="w-full rounded-lg border bg-background px-3 py-2" />
            <input placeholder="Last seen location" className="w-full rounded-lg border bg-background px-3 py-2" />
            <input placeholder="Your phone number" className="w-full rounded-lg border bg-background px-3 py-2" />
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed p-3 text-muted-foreground hover:border-accent">
              <Upload className="h-4 w-4" /> Attach photo
              <input type="file" className="hidden" />
            </label>
            <button className="w-full rounded-lg bg-primary py-2.5 text-primary-foreground">Open case</button>
          </form>
        </aside>
      </div>
    </PageShell>
  );
}
