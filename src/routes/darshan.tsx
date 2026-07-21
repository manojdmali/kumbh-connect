import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Play, Radio } from "lucide-react";
import hero from "@/assets/hero-kumbh.jpg";

export const Route = createFileRoute("/darshan")({
  head: () => ({ meta: [
    { title: "Virtual Darshan — Nashik Mahakumbh 2027" },
    { name: "description", content: "Live darshan from Ramkund, Trimbakeshwar, and Kalaram Temple." },
  ]}),
  component: Darshan,
});

const feeds = [
  { id: "ramkund", name: "Ramkund Ghat · Aarti", viewers: "48,320" },
  { id: "trimbak", name: "Trimbakeshwar Temple · Rudrabhishek", viewers: "62,001" },
  { id: "kalaram", name: "Kalaram Temple · Morning Puja", viewers: "12,447" },
  { id: "godavari", name: "Godavari Arti · Live", viewers: "89,213" },
];

function Darshan() {
  return (
    <PageShell>
      <header className="mb-10">
        <div className="text-xs uppercase tracking-widest text-accent">Virtual Darshan</div>
        <h1 className="mt-2 font-display text-5xl">Attend the aarti, from anywhere.</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">Live-streamed with permission from temple trusts. Add to your calendar to be notified when your favourite aarti begins.</p>
      </header>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="relative overflow-hidden rounded-2xl border bg-black">
          <img src={hero} alt="" className="h-[380px] w-full object-cover opacity-70" />
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 backdrop-blur transition hover:scale-105"><Play className="h-8 w-8 translate-x-0.5 text-indigo-night" /></button>
          </div>
          <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-destructive/95 px-3 py-1 text-xs font-semibold text-destructive-foreground"><Radio className="h-3 w-3" /> LIVE · 89,213 watching</div>
          <div className="absolute bottom-4 left-4 right-4 text-primary-foreground">
            <div className="font-display text-2xl">Godavari Arti — Ramkund</div>
            <div className="text-sm opacity-80">Multi-camera feed · English/Marathi commentary · 4K</div>
          </div>
        </div>
        <div className="space-y-3">
          {feeds.map((f) => (
            <button key={f.id} className="flex w-full items-center gap-4 rounded-xl border bg-card p-3 text-left hover:border-accent">
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-secondary">
                <img src={hero} alt="" className="h-full w-full object-cover" />
                <span className="absolute left-1 top-1 rounded bg-destructive px-1.5 text-[10px] font-semibold text-destructive-foreground">LIVE</span>
              </div>
              <div className="min-w-0">
                <div className="truncate font-medium">{f.name}</div>
                <div className="text-xs text-muted-foreground">{f.viewers} watching</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
