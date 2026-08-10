import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Bus, Car, TrainFront, Plane, ArrowRight } from "lucide-react";
import { PARK_RIDE, TRAVEL_MODES } from "@/data/mock";

export const Route = createFileRoute("/routes")({
  head: () => ({ meta: [
    { title: "Routes & Parking — Nashik Mahakumbh 2027" },
    { name: "description", content: "Shuttle routes, parking zones and diversion advisories for pilgrims and vehicles." },
  ]}),
  component: RoutesPage,
});

const shuttles = [
  { color: "Blue", from: "Nashik Road Station", to: "Ramkund Ghat", freq: "8 min", stops: ["Panchavati", "Kalaram", "Old CBS", "Ramkund"] },
  { color: "Green", from: "Trimbakeshwar", to: "Kalaram Temple", freq: "12 min", stops: ["Trimbakeshwar", "Anjaneri", "Satpur", "Kalaram"] },
  { color: "Saffron", from: "Nashik Airport", to: "Central Camp", freq: "20 min", stops: ["Airport", "Ojhar", "Adgaon", "Central Camp"] },
];

const parking = [
  { name: "Tapovan Parking", cap: 2400, occ: 68, forVehicle: "Cars" },
  { name: "Panchavati Parking", cap: 1600, occ: 82, forVehicle: "Cars" },
  { name: "Satpur Ground", cap: 3800, occ: 41, forVehicle: "Buses/Cars" },
  { name: "Adgaon Overflow", cap: 5200, occ: 22, forVehicle: "All" },
];

function RoutesPage() {
  return (
    <PageShell>
      <header className="mb-10">
        <div className="text-xs uppercase tracking-widest text-accent">Route & Parking Guidance</div>
        <h1 className="mt-2 font-display text-5xl">Move through Nashik with ease.</h1>
      </header>
      <section className="mb-12">
        <h2 className="mb-4 font-display text-2xl">Shuttle routes</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {shuttles.map((s) => (
            <div key={s.color} className="rounded-2xl border bg-card p-5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full" style={{ background: s.color === "Blue" ? "oklch(0.55 0.14 220)" : s.color === "Green" ? "oklch(0.55 0.15 155)" : "var(--color-saffron)" }} />
                <div className="font-medium">{s.color} Line</div>
                <span className="ml-auto rounded-full bg-secondary px-2 py-0.5 text-xs">Every {s.freq}</span>
              </div>
              <div className="mt-3 text-sm">
                <div>{s.from}</div>
                <div className="my-1 text-muted-foreground">↓</div>
                <div>{s.to}</div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1 text-xs text-muted-foreground">
                {s.stops.map((st, i) => <span key={st} className="inline-flex items-center">{st}{i < s.stops.length - 1 && <ArrowRight className="mx-1 h-3 w-3" />}</span>)}
              </div>
              <div className="mt-4 flex gap-2 text-xs text-muted-foreground">
                <Bus className="h-4 w-4" /> Free · Wheelchair accessible
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-12">
        <h2 className="mb-4 font-display text-2xl">Parking occupancy</h2>
        <div className="overflow-hidden rounded-2xl border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-muted-foreground">
              <tr><th className="px-4 py-3 text-left">Zone</th><th className="px-4 py-3 text-left">For</th><th className="px-4 py-3 text-left">Capacity</th><th className="px-4 py-3 text-left">Occupancy</th></tr>
            </thead>
            <tbody>
              {parking.map((p) => (
                <tr key={p.name} className="border-t">
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3">{p.forVehicle}</td>
                  <td className="px-4 py-3">{p.cap.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-32 overflow-hidden rounded-full bg-secondary">
                        <div className="h-full" style={{ width: `${p.occ}%`, background: p.occ > 80 ? "var(--color-destructive)" : p.occ > 60 ? "var(--color-saffron)" : "oklch(0.6 0.15 155)" }} />
                      </div>
                      <span className={p.occ > 80 ? "text-destructive" : ""}>{p.occ}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mb-12">
        <h2 className="mb-4 font-display text-2xl">Park-&-Ride lots (P1–P5)</h2>
        <p className="mb-4 max-w-3xl text-sm text-muted-foreground">
          On peak Amrut Snan days private vehicles are stopped at these lots and free shuttles run to the ghats every 7–15 minutes.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PARK_RIDE.map((p) => (
            <div key={p.id} className="rounded-2xl border bg-card p-5">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-accent/10 px-2 py-1 font-display text-sm text-accent">{p.id}</span>
                <div className="font-medium">{p.name}</div>
              </div>
              <div className="mt-3 text-sm text-muted-foreground">{p.bays.toLocaleString()} bays</div>
              <div className="mt-1 text-sm text-muted-foreground">Shuttle {p.shuttle}</div>
              <span className={`mt-3 inline-block rounded-full px-2 py-0.5 text-xs ${p.status === "Filling" ? "bg-accent/15 text-accent" : "bg-secondary text-secondary-foreground"}`}>{p.status}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-display text-2xl">How to reach Nashik–Trimbakeshwar</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {TRAVEL_MODES.map((m, i) => {
            const Icon = [Plane, TrainFront, Bus][i] ?? Car;
            return (
              <div key={m.mode} className="rounded-2xl border bg-card p-5">
                <Icon className="h-5 w-5 text-accent" />
                <div className="mt-3 font-medium">{m.mode}</div>
                <p className="mt-1 text-sm text-muted-foreground">{m.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3 text-sm">
        <div className="rounded-2xl border bg-card p-5"><TrainFront className="h-5 w-5 text-accent" /><div className="mt-3 font-medium">By Train</div><p className="mt-1 text-muted-foreground">Extra halts at Nashik Road & Devlali stations. Free shuttle to Ramkund every 8 min.</p></div>
        <div className="rounded-2xl border bg-card p-5"><Car className="h-5 w-5 text-accent" /><div className="mt-3 font-medium">By Car</div><p className="mt-1 text-muted-foreground">Vehicles restricted within 3 km of Ramkund on Shahi Snan days. Park at Tapovan or Adgaon.</p></div>
        <div className="rounded-2xl border bg-card p-5"><Bus className="h-5 w-5 text-accent" /><div className="mt-3 font-medium">By Bus</div><p className="mt-1 text-muted-foreground">MSRTC operates 1,200 additional buses from Mumbai, Pune, Aurangabad, Shirdi.</p></div>
      </section>
    </PageShell>
  );
}
