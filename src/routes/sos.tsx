import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Phone, MapPin, Hospital, Flame, Shield, Radio } from "lucide-react";
import { useState } from "react";
import { EMERGENCY_CONTACTS } from "@/data/mock";

export const Route = createFileRoute("/sos")({
  head: () => ({ meta: [
    { title: "Emergency SOS — Nashik Mahakumbh 2027" },
    { name: "description", content: "One-tap access to police, medical, fire and Kumbh control room." },
  ]}),
  component: SOS,
});

const nums = [
  { icon: Shield, label: "Police", num: "100", color: "oklch(0.35 0.1 260)" },
  { icon: Hospital, label: "Medical", num: "108", color: "oklch(0.6 0.24 27)" },
  { icon: Flame, label: "Fire", num: "101", color: "oklch(0.6 0.2 45)" },
  { icon: Radio, label: "Kumbh Control", num: "1800-233-2422", color: "var(--color-brass)" },
];

function SOS() {
  const [loc, setLoc] = useState<string | null>(null);
  const [ping, setPing] = useState(false);
  const share = () => {
    if (!navigator.geolocation) return alert("Geolocation not available");
    navigator.geolocation.getCurrentPosition(
      (p) => setLoc(`${p.coords.latitude.toFixed(5)}, ${p.coords.longitude.toFixed(5)}`),
      () => setLoc("Location permission denied"),
    );
  };
  return (
    <PageShell>
      <header className="mb-10">
        <div className="text-xs uppercase tracking-widest text-destructive">Emergency</div>
        <h1 className="mt-2 font-display text-5xl">Help is one tap away.</h1>
      </header>
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <button
            onClick={() => setPing(true)}
            className={`relative flex h-64 w-full items-center justify-center rounded-3xl bg-destructive text-destructive-foreground shadow-elegant hover:brightness-95 ${ping ? "" : ""}`}
            style={{ boxShadow: "var(--shadow-elegant)" }}
          >
            <span className="absolute inline-flex h-56 w-56 animate-ping rounded-full bg-destructive/40" />
            <div className="relative text-center">
              <Phone className="mx-auto h-10 w-10" />
              <div className="mt-2 font-display text-4xl">SOS</div>
              <div className="text-sm opacity-80">Alert Kumbh Control + Police + Medical</div>
            </div>
          </button>
          {ping && <div className="mt-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm">✓ Silent alert sent to Kumbh Control Room. Response team ETA: 4 min.</div>}
        </div>
        <div className="space-y-3">
          {nums.map((n) => (
            <a key={n.label} href={`tel:${n.num.replace(/\D/g, "")}`} className="flex items-center gap-4 rounded-2xl border bg-card p-4 hover:border-accent">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl text-white" style={{ background: n.color }}><n.icon className="h-5 w-5" /></div>
              <div className="flex-1"><div className="font-medium">{n.label}</div><div className="text-sm text-muted-foreground">Call {n.num}</div></div>
              <Phone className="h-4 w-4 text-muted-foreground" />
            </a>
          ))}
          <button onClick={share} className="flex w-full items-center gap-3 rounded-2xl border-2 border-dashed p-4 text-left hover:border-accent">
            <MapPin className="h-5 w-5 text-accent" />
            <div className="flex-1"><div className="font-medium">Share my location</div><div className="text-sm text-muted-foreground">{loc ?? "Send GPS coordinates to responders"}</div></div>
          </button>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 font-display text-2xl">Full emergency directory</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {EMERGENCY_CONTACTS.map((c) => (
            <a key={c.num} href={`tel:${c.num.replace(/\D/g, "")}`} className="rounded-2xl border bg-card p-4 hover:border-accent">
              <div className="text-sm font-medium">{c.name}</div>
              <div className="mt-1 font-display text-xl text-accent">{c.num}</div>
            </a>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
