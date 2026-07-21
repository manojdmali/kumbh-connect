import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { DEPARTMENTS } from "@/data/mock";
import { Phone } from "lucide-react";

export const Route = createFileRoute("/departments")({
  head: () => ({ meta: [
    { title: "Departments & Notices — Nashik Mahakumbh 2027" },
    { name: "description", content: "Official notices from participating departments." },
  ]}),
  component: Depts,
});

function Depts() {
  return (
    <PageShell>
      <header className="mb-10">
        <div className="text-xs uppercase tracking-widest text-accent">Departments & Notices</div>
        <h1 className="mt-2 font-display text-5xl">Every hand on deck.</h1>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {DEPARTMENTS.map((d) => (
          <article key={d.id} className="rounded-2xl border bg-card p-6">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-xl">{d.name}</h3>
              <a href={`tel:${d.phone.replace(/\D/g, "")}`} className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs"><Phone className="h-3 w-3" />{d.phone}</a>
            </div>
            <div className="mt-1 text-sm text-muted-foreground">Head: {d.head}</div>
            <div className="mt-4 border-l-4 border-accent bg-accent/5 px-4 py-3 text-sm">📌 {d.notice}</div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
