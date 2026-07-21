import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { PhoneFrame } from "@/components/site/PhoneFrame";
import { Calendar, MapPin, Bell, Mic, ShieldAlert, ArrowRight, Search } from "lucide-react";
import { SNAN_DATES, ALERTS } from "@/data/mock";
import hero from "@/assets/hero-kumbh.jpg";
import mark from "@/assets/kumbhdoot-mark.png";

export const Route = createFileRoute("/mobile")({
  head: () => ({ meta: [{ title: "Mobile App — Nashik Mahakumbh 2027" }, { name: "description", content: "Preview of the pilgrim mobile app home screen." }]}),
  component: Mobile,
});

function Mobile() {
  const next = SNAN_DATES[0];
  return (
    <PageShell>
      <header className="mb-10 text-center">
        <div className="text-xs uppercase tracking-widest text-accent">Mobile Application · Home</div>
        <h1 className="mt-2 font-display text-5xl">In your pocket, in your language.</h1>
        <p className="mt-3 mx-auto max-w-2xl text-muted-foreground">Offline-first pilgrim companion. iOS & Android.</p>
      </header>
      <div className="flex flex-wrap items-start justify-center gap-10">
        <PhoneFrame label="22 · Mobile Home">
          <div className="relative">
            <div className="relative h-52">
              <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-indigo-night/90" />
              <div className="absolute inset-0 flex flex-col justify-between p-4 text-primary-foreground">
                <div className="flex justify-between text-xs opacity-80"><span>🕉 नमस्कार, Aarav</span><span>Nashik · 28°</span></div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-brass">Next Shahi Snan</div>
                  <div className="font-display text-2xl leading-tight">{next.name}</div>
                  <div className="text-xs opacity-80">{next.date} · Muhurat {next.muhurat}</div>
                </div>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-2 rounded-full border bg-secondary px-3 py-2 text-xs"><Search className="h-3.5 w-3.5" /> Search ghats, camps…</div>
              <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
                {[{ i: Calendar, l: "Snan" }, { i: MapPin, l: "Map" }, { i: Bell, l: "Alerts" }, { i: ShieldAlert, l: "SOS", danger: true }].map((x, i) => (
                  <div key={i} className="rounded-xl bg-card p-2 shadow-sm">
                    <x.i className={`mx-auto h-5 w-5 ${x.danger ? "text-destructive" : "text-accent"}`} />
                    <div className="mt-1">{x.l}</div>
                  </div>
                ))}
              </div>
              <Link to="/mobile/kumbhdoot" className="flex items-center gap-3 rounded-2xl bg-indigo-night p-3 text-primary-foreground">
                <img src={mark} alt="" width={40} height={40} className="rounded-full ring-2 ring-brass/50" />
                <div className="flex-1">
                  <div className="text-sm font-semibold">KumbhDoot</div>
                  <div className="text-[11px] opacity-75">Ask by voice in Marathi</div>
                </div>
                <Mic className="h-5 w-5 text-brass" />
              </Link>
              <div className="rounded-2xl bg-card p-3 shadow-sm">
                <div className="mb-2 flex items-center justify-between text-xs"><b>Live advisories</b><span className="text-muted-foreground">3</span></div>
                <ul className="space-y-2">
                  {ALERTS.slice(0, 3).map((a) => (
                    <li key={a.id} className="flex items-start gap-2 text-xs">
                      <span className={`mt-1.5 h-2 w-2 rounded-full ${a.severity === "high" ? "bg-destructive" : "bg-accent"}`} />
                      <div><div className="font-medium">{a.title}</div><div className="text-muted-foreground">{a.time}</div></div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border bg-card p-3 text-xs">
                <div className="flex items-center justify-between"><b>Your Snan pass</b><span className="text-accent">QR ready</span></div>
                <div className="mt-2 h-24 rounded-lg bg-[repeating-linear-gradient(45deg,#111_0_4px,transparent_4px_8px)] opacity-90" />
              </div>
            </div>
          </div>
        </PhoneFrame>
        <div className="max-w-sm">
          <h3 className="font-display text-2xl">Made for the ghat, not the desk.</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><ArrowRight className="mt-1 h-4 w-4 text-accent" /> Works offline: snan calendar, map & emergency numbers cached.</li>
            <li className="flex gap-2"><ArrowRight className="mt-1 h-4 w-4 text-accent" /> Family group: track loved ones with consent.</li>
            <li className="flex gap-2"><ArrowRight className="mt-1 h-4 w-4 text-accent" /> One-tap SOS with silent GPS ping.</li>
            <li className="flex gap-2"><ArrowRight className="mt-1 h-4 w-4 text-accent" /> KumbhDoot voice assistant, no typing required.</li>
          </ul>
        </div>
      </div>
    </PageShell>
  );
}
