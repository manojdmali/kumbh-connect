import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { useState } from "react";
import { FileText, Clock, CheckCircle2, Send } from "lucide-react";

export const Route = createFileRoute("/admin/cms")({
  head: () => ({ meta: [{ title: "Admin CMS · Workflow States" }, { name: "description", content: "Draft → Review → Approved → Published." }, { name: "robots", content: "noindex" }]}),
  component: CMS,
});

type Card = { id: string; title: string; author: string; dept: string; date: string };
type Col = "draft" | "review" | "approved" | "published";

const initial: Record<Col, Card[]> = {
  draft: [
    { id: "N-201", title: "Additional buses from Pune added", author: "S. Joshi", dept: "Transport", date: "10:02" },
    { id: "N-208", title: "Water quality report — week 3", author: "M. Patil", dept: "Sanitation", date: "10:44" },
  ],
  review: [
    { id: "N-198", title: "Route diversion NH-3 Aug 26", author: "A. Kadam", dept: "Police", date: "09:14" },
    { id: "N-205", title: "Free health camp schedule", author: "Dr. Salunkhe", dept: "Health", date: "09:58" },
  ],
  approved: [
    { id: "N-195", title: "Green Kumbh volunteer drive", author: "Comms", dept: "PR", date: "08:22" },
  ],
  published: [
    { id: "N-190", title: "Snan calendar confirmed", author: "Devasthan Trust", dept: "Temple", date: "Yesterday" },
    { id: "N-186", title: "KumbhDoot AI launch", author: "IT Cell", dept: "Technology", date: "20 Jul" },
  ],
};

const colMeta: Record<Col, { label: string; icon: typeof FileText; color: string }> = {
  draft: { label: "Draft", icon: FileText, color: "oklch(0.55 0.03 270)" },
  review: { label: "In Review", icon: Clock, color: "var(--color-saffron)" },
  approved: { label: "Approved", icon: CheckCircle2, color: "oklch(0.6 0.15 155)" },
  published: { label: "Published", icon: Send, color: "var(--color-indigo-night)" },
};

function CMS() {
  const [cols, setCols] = useState(initial);
  const move = (from: Col, to: Col, id: string) => {
    setCols((c) => {
      const item = c[from].find((x) => x.id === id)!;
      return { ...c, [from]: c[from].filter((x) => x.id !== id), [to]: [item, ...c[to]] };
    });
  };
  const order: Col[] = ["draft", "review", "approved", "published"];
  return (
    <PageShell wide>
      <div className="mx-auto max-w-[1400px] px-4 py-10">
        <header className="mb-8 flex items-end justify-between">
          <div>
            <div className="text-xs uppercase tracking-widest text-accent">Admin CMS · Workflow States</div>
            <h1 className="mt-2 font-display text-4xl">Notice publishing pipeline</h1>
          </div>
          <div className="text-sm text-muted-foreground">Logged in as <b>Admin</b> · Nashik Municipal Corp.</div>
        </header>
        <div className="grid gap-4 lg:grid-cols-4">
          {order.map((col) => {
            const m = colMeta[col];
            return (
              <div key={col} className="rounded-2xl border bg-card p-3">
                <div className="mb-3 flex items-center gap-2 px-2">
                  <m.icon className="h-4 w-4" style={{ color: m.color }} />
                  <div className="font-medium">{m.label}</div>
                  <span className="ml-auto rounded-full bg-secondary px-2 py-0.5 text-xs">{cols[col].length}</span>
                </div>
                <div className="space-y-2">
                  {cols[col].map((c) => {
                    const nextCol = order[order.indexOf(col) + 1];
                    return (
                      <div key={c.id} className="rounded-xl border bg-background p-3 shadow-sm">
                        <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-muted-foreground"><span>{c.id}</span><span>{c.date}</span></div>
                        <div className="mt-1 text-sm font-medium">{c.title}</div>
                        <div className="mt-1 text-xs text-muted-foreground">{c.author} · {c.dept}</div>
                        {nextCol && (
                          <button onClick={() => move(col, nextCol, c.id)} className="mt-3 w-full rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground hover:opacity-90">
                            Advance to {colMeta[nextCol].label} →
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
