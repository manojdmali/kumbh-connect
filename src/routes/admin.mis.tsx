import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { useEffect, useState } from "react";
import { Activity, Users, ShieldAlert, HeartPulse, Package, TrendingUp } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, BarChart, Bar } from "recharts";

export const Route = createFileRoute("/admin/mis")({
  head: () => ({ meta: [{ title: "MIS Dashboard · Real-Time KPIs" }, { name: "description", content: "Live indicators across footfall, safety, health, and sanitation." }, { name: "robots", content: "noindex" }]}),
  component: MIS,
});

function useTicker() {
  const [tick, set] = useState(0);
  useEffect(() => { const id = setInterval(() => set((t) => t + 1), 2500); return () => clearInterval(id); }, []);
  return tick;
}

function MIS() {
  const tick = useTicker();
  const jitter = (base: number, amp: number) => base + Math.round((Math.sin(tick * 0.6) + Math.random() * 0.5) * amp);

  const footfall = Array.from({ length: 12 }).map((_, i) => ({
    h: `${(i * 2).toString().padStart(2, "0")}h`,
    v: 40000 + Math.round(50000 * Math.sin(i / 3.5) ** 2 + Math.random() * 8000),
  }));
  const ghatOcc = [
    { name: "Ramkund", value: jitter(78, 3) },
    { name: "Trimbak", value: jitter(52, 4) },
    { name: "Gangapur", value: jitter(41, 5) },
    { name: "Kalaram", value: jitter(35, 3) },
  ];
  const sentiment = [{ name: "Positive", value: 72 }, { name: "Neutral", value: 21 }, { name: "Negative", value: 7 }];
  const colors = ["oklch(0.6 0.15 155)", "oklch(0.72 0.13 82)", "oklch(0.6 0.24 27)"];
  const sos = Array.from({ length: 8 }).map((_, i) => ({ t: `${9 + i}:00`, v: jitter(3 + i, 2) }));

  const kpis = [
    { icon: Users, label: "Live footfall", value: jitter(432_000, 6000).toLocaleString(), delta: "+4.2%", color: "text-accent" },
    { icon: HeartPulse, label: "Medical cases today", value: jitter(184, 4), delta: "+3", color: "text-destructive" },
    { icon: ShieldAlert, label: "Active SOS", value: jitter(6, 2), delta: "-1", color: "text-saffron" },
    { icon: Package, label: "Lost & Found open", value: jitter(23, 3), delta: "-5", color: "text-primary" },
    { icon: Activity, label: "Ghat capacity avg", value: `${jitter(56, 3)}%`, delta: "+1.1", color: "text-accent" },
    { icon: TrendingUp, label: "KumbhDoot queries", value: jitter(12_340, 200).toLocaleString(), delta: "+18%", color: "text-brass" },
  ];

  return (
    <PageShell wide>
      <div className="mx-auto max-w-[1400px] px-4 py-10">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-accent">MIS Dashboard · Real-Time KPIs</div>
            <h1 className="mt-2 font-display text-4xl">Command centre live view</h1>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-700">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" /></span>
            Data live · updates every 3s
          </div>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 mb-6">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-2xl border bg-card p-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><k.icon className={`h-4 w-4 ${k.color}`} /> {k.label}</div>
              <div className="mt-2 font-display text-3xl">{k.value}</div>
              <div className="text-xs text-muted-foreground">{k.delta} vs yesterday</div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border bg-card p-5 lg:col-span-2">
            <h3 className="mb-3 font-medium">Footfall by hour</h3>
            <div className="h-64">
              <ResponsiveContainer>
                <AreaChart data={footfall}>
                  <defs><linearGradient id="g1" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="oklch(0.72 0.19 55)" stopOpacity={0.5} /><stop offset="100%" stopColor="oklch(0.72 0.19 55)" stopOpacity={0} /></linearGradient></defs>
                  <XAxis dataKey="h" stroke="oklch(0.55 0.03 270)" fontSize={11} />
                  <YAxis stroke="oklch(0.55 0.03 270)" fontSize={11} />
                  <Tooltip contentStyle={{ background: "oklch(0.198 0.06 275)", border: 0, borderRadius: 8, color: "white" }} />
                  <Area dataKey="v" stroke="oklch(0.72 0.19 55)" fill="url(#g1)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-2xl border bg-card p-5">
            <h3 className="mb-3 font-medium">Sentiment</h3>
            <div className="h-64">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={sentiment} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
                    {sentiment.map((_, i) => <Cell key={i} fill={colors[i]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 text-xs">
              {sentiment.map((s, i) => <div key={s.name} className="flex items-center gap-1"><span className="h-2 w-2 rounded-full" style={{ background: colors[i] }} />{s.name} {s.value}%</div>)}
            </div>
          </div>
          <div className="rounded-2xl border bg-card p-5">
            <h3 className="mb-3 font-medium">Ghat occupancy</h3>
            <div className="h-64">
              <ResponsiveContainer>
                <BarChart data={ghatOcc}>
                  <XAxis dataKey="name" stroke="oklch(0.55 0.03 270)" fontSize={11} />
                  <YAxis stroke="oklch(0.55 0.03 270)" fontSize={11} />
                  <Tooltip />
                  <Bar dataKey="value" fill="oklch(0.55 0.14 220)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-2xl border bg-card p-5 lg:col-span-2">
            <h3 className="mb-3 font-medium">SOS tickets (last 8h)</h3>
            <div className="h-64">
              <ResponsiveContainer>
                <LineChart data={sos}>
                  <XAxis dataKey="t" stroke="oklch(0.55 0.03 270)" fontSize={11} />
                  <YAxis stroke="oklch(0.55 0.03 270)" fontSize={11} />
                  <Tooltip />
                  <Line dataKey="v" stroke="oklch(0.6 0.24 27)" strokeWidth={2.5} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
