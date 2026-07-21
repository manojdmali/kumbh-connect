import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { FacilityMap } from "@/components/site/FacilityMap";
import { FACILITIES, type Facility } from "@/data/mock";
import { useState } from "react";
import { z } from "zod";

export const Route = createFileRoute("/facilities")({
  head: () => ({ meta: [
    { title: "Facilities & Map — Nashik Mahakumbh 2027" },
    { name: "description", content: "Interactive map of ghats, medical camps, parking, help desks, sanitation and Anna Kshetras." },
  ]}),
  validateSearch: (s) => z.object({ focus: z.string().optional() }).parse(s),
  component: Facilities,
});

const types: Facility["type"][] = ["ghat", "medical", "parking", "temple", "food", "info", "toilet", "lostfound"];

function Facilities() {
  const { focus } = Route.useSearch();
  const [filter, setFilter] = useState<Facility["type"] | "all">("all");
  const [selected, setSelected] = useState<string | undefined>(focus);
  const list = filter === "all" ? FACILITIES : FACILITIES.filter((f) => f.type === filter);
  return (
    <PageShell>
      <header className="mb-8">
        <div className="text-xs uppercase tracking-widest text-accent">Facilities & GIS Map</div>
        <h1 className="mt-2 font-display text-5xl">Find everything you need.</h1>
      </header>
      <div className="mb-4 flex flex-wrap gap-2 text-sm">
        <button onClick={() => setFilter("all")} className={`rounded-full border px-3 py-1 ${filter === "all" ? "bg-primary text-primary-foreground" : "bg-card"}`}>All</button>
        {types.map((t) => (
          <button key={t} onClick={() => setFilter(t)} className={`rounded-full border px-3 py-1 capitalize ${filter === t ? "bg-primary text-primary-foreground" : "bg-card"}`}>{t}</button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <FacilityMap focus={selected} onSelect={setSelected} />
        <div className="rounded-2xl border bg-card">
          <div className="border-b px-4 py-3 text-sm font-medium">{list.length} facilities</div>
          <ul className="max-h-[520px] overflow-y-auto divide-y">
            {list.map((f) => (
              <li key={f.id}>
                <button onClick={() => setSelected(f.id)} className={`w-full text-left px-4 py-3 hover:bg-secondary ${selected === f.id ? "bg-accent/10" : ""}`}>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{f.type}</div>
                  <div className="font-medium">{f.name}</div>
                  {f.meta && <div className="text-xs text-muted-foreground">{f.meta}</div>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PageShell>
  );
}
