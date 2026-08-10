import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Play, Radio, Bell, Clock, Video } from "lucide-react";
import { useState } from "react";
import { useT } from "@/i18n";
import hero from "@/assets/hero-kumbh.jpg";

export const Route = createFileRoute("/darshan")({
  head: () => ({ meta: [
    { title: "Virtual Darshan — Nashik Mahakumbh 2027" },
    { name: "description", content: "Live darshan streams from Ramkund, Trimbakeshwar, Kalaram Temple and the Godavari aarti with a full daily schedule." },
    { property: "og:title", content: "Virtual Darshan — Nashik Mahakumbh 2027" },
    { property: "og:description", content: "Switch between temple cameras and follow today's aarti schedule live." },
  ]}),
  component: Darshan,
});

type Feed = {
  id: string;
  name: string; nameMr: string;
  sub: string; subMr: string;
  viewers: string;
  live: boolean;
};

const FEEDS: Feed[] = [
  { id: "godavari", name: "Godavari Aarti — Ramkund", nameMr: "गोदावरी आरती — रामकुंड", sub: "Multi-camera · EN/MR commentary · 4K", subMr: "बहु-कॅमेरा · मराठी/इंग्रजी समालोचन · 4K", viewers: "89,213", live: true },
  { id: "ramkund", name: "Ramkund Ghat — Snan View", nameMr: "रामकुंड घाट — स्नान दृश्य", sub: "Wide ghat camera", subMr: "विस्तृत घाट कॅमेरा", viewers: "48,320", live: true },
  { id: "trimbak", name: "Trimbakeshwar — Rudrabhishek", nameMr: "त्र्यंबकेश्वर — रुद्राभिषेक", sub: "Sanctum feed, temple trust", subMr: "गर्भगृह फीड, मंदिर ट्रस्ट", viewers: "62,001", live: true },
  { id: "kalaram", name: "Kalaram Temple — Morning Puja", nameMr: "काळाराम मंदिर — प्रातःपूजा", sub: "Starts 05:30 daily", subMr: "दररोज ०५:३० वाजता", viewers: "12,447", live: false },
];

const SCHEDULE = [
  { time: "04:30", name: "Kakad Aarti — Kalaram", nameMr: "काकड आरती — काळाराम", feed: "kalaram" },
  { time: "05:30", name: "Morning Puja — Kalaram", nameMr: "प्रातःपूजा — काळाराम", feed: "kalaram" },
  { time: "07:00", name: "Rudrabhishek — Trimbakeshwar", nameMr: "रुद्राभिषेक — त्र्यंबकेश्वर", feed: "trimbak" },
  { time: "12:00", name: "Madhyan Aarti — Ramkund", nameMr: "माध्यान्ह आरती — रामकुंड", feed: "ramkund" },
  { time: "18:45", name: "Godavari Aarti — Ramkund", nameMr: "गोदावरी आरती — रामकुंड", feed: "godavari" },
  { time: "21:00", name: "Shej Aarti — Trimbakeshwar", nameMr: "शेज आरती — त्र्यंबकेश्वर", feed: "trimbak" },
];

function Darshan() {
  const { t, lang } = useT();
  const deva = lang !== "en";
  const [activeId, setActiveId] = useState(FEEDS[0].id);
  const active = FEEDS.find((f) => f.id === activeId)!;

  return (
    <PageShell>
      <header className="mb-8">
        <div className="text-xs uppercase tracking-widest text-accent">{t("dar_kicker")}</div>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">{t("dar_title")}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{t("dar_sub")}</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className="relative overflow-hidden rounded-2xl border bg-black">
            <img src={hero} alt="" className="h-[280px] w-full object-cover opacity-70 sm:h-[380px]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button aria-label="Play" className="flex h-16 w-16 items-center justify-center rounded-full bg-card/90 backdrop-blur transition hover:scale-105 sm:h-20 sm:w-20">
                <Play className="h-7 w-7 translate-x-0.5 text-indigo-night sm:h-8 sm:w-8" />
              </button>
            </div>
            {active.live && (
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-destructive/95 px-3 py-1 text-xs font-semibold text-destructive-foreground">
                <Radio className="h-3 w-3" /> {t("dar_live")} · {active.viewers} {t("dar_watching")}
              </div>
            )}
            <div className="absolute bottom-4 left-4 right-4 text-primary-foreground">
              <div className={`font-display text-xl sm:text-2xl ${deva ? "font-deva" : ""}`}>{deva ? active.nameMr : active.name}</div>
              <div className="text-sm opacity-80">{deva ? active.subMr : active.sub}</div>
              <div className="mt-1 text-[11px] uppercase tracking-widest opacity-60">{t("dar_placeholder")}</div>
            </div>
          </div>

          <section className="mt-6 rounded-2xl border bg-card">
            <h2 className="flex items-center gap-2 border-b px-4 py-3 text-sm font-semibold">
              <Clock className="h-4 w-4 text-accent" /> {t("dar_schedule")}
            </h2>
            <ul className="divide-y">
              {SCHEDULE.map((s) => (
                <li key={s.time + s.feed} className="flex items-center gap-4 px-4 py-3">
                  <span className="w-14 shrink-0 font-display tabular-nums text-accent">{s.time}</span>
                  <span className={`min-w-0 flex-1 truncate text-sm ${deva ? "font-deva" : ""}`}>{deva ? s.nameMr : s.name}</span>
                  <button
                    onClick={() => setActiveId(s.feed)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs hover:border-accent hover:text-accent"
                  >
                    <Video className="h-3.5 w-3.5" /> {t("dar_switch")}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground">{t("dar_sources")}</h2>
          <div className="space-y-3">
            {FEEDS.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveId(f.id)}
                aria-pressed={activeId === f.id}
                className={`flex w-full items-center gap-4 rounded-xl border bg-card p-3 text-left transition hover:border-accent ${activeId === f.id ? "border-accent ring-1 ring-accent/40" : ""}`}
              >
                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-secondary">
                  <img src={hero} alt="" className="h-full w-full object-cover" />
                  <span className={`absolute left-1 top-1 rounded px-1.5 text-[10px] font-semibold ${f.live ? "bg-destructive text-destructive-foreground" : "bg-secondary text-secondary-foreground"}`}>
                    {f.live ? t("dar_live") : t("dar_upcoming")}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className={`truncate font-medium ${deva ? "font-deva" : ""}`}>{deva ? f.nameMr : f.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {f.live ? `${f.viewers} ${t("dar_watching")}` : t("dar_upcoming")}
                  </div>
                </div>
              </button>
            ))}
          </div>
          <button className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border bg-card px-4 py-2.5 text-sm hover:border-accent">
            <Bell className="h-4 w-4 text-accent" /> {t("dar_notify")}
          </button>
        </div>
      </div>
    </PageShell>
  );
}
