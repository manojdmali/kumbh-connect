import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { ALERTS } from "@/data/mock";
import { AlertTriangle, Info } from "lucide-react";

export const Route = createFileRoute("/alerts")({
  head: () => ({ meta: [
    { title: "Alerts & Advisories — Nashik Mahakumbh 2027" },
    { name: "description", content: "Live crowd, weather and route advisories." },
  ]}),
  component: Alerts,
});

function Alerts() {
  return (
    <PageShell>
      <header className="mb-10">
        <div className="text-xs uppercase tracking-widest text-accent">Alerts & Advisories</div>
        <h1 className="mt-2 font-display text-5xl">Stay a step ahead.</h1>
      </header>
      <div className="space-y-3">
        {ALERTS.map((a) => {
          const isHigh = a.severity === "high";
          return (
            <div key={a.id} className={`flex items-start gap-4 rounded-2xl border p-5 ${isHigh ? "border-destructive/30 bg-destructive/5" : "bg-card"}`}>
              {isHigh ? <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" /> : <Info className="h-5 w-5 text-accent shrink-0 mt-0.5" />}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2 py-0.5 text-[10px] uppercase tracking-widest ${isHigh ? "bg-destructive text-destructive-foreground" : "bg-secondary"}`}>{a.severity}</span>
                  <span className="text-xs text-muted-foreground">{a.time}</span>
                </div>
                <div className="mt-1 font-display text-xl">{a.title}</div>
                <p className="mt-1 text-sm text-muted-foreground">{a.body}</p>
              </div>
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
