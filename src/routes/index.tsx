import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { KumbhChat } from "@/components/site/KumbhChat";
import { useT } from "@/i18n";
import { SNAN_DATES, ALERTS } from "@/data/mock";
import hero from "@/assets/hero-kumbh.jpg";
import { ArrowRight, Calendar, MapPin, Bell, ShieldAlert, Sparkles } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Nashik Mahakumbh 2027 — Sacred waters, living heritage" },
    { name: "description", content: "The official citizen portal. Plan your Snan, find facilities, get live alerts, and ask KumbhDoot in your language." },
    { property: "og:image", content: "/og-hero.jpg" },
  ]}),
  component: Home,
});

function Home() {
  const { t } = useT();
  const [chatOpen, setChatOpen] = useState(false);
  const next = SNAN_DATES[0];
  return (
    <PageShell wide>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, oklch(0.198 0.06 275 / 0.35) 0%, oklch(0.14 0.06 275 / 0.9) 100%)" }} />
        {/* floating diyas */}
        {[15, 32, 55, 72, 88].map((x, i) => (
          <span key={i} className="absolute h-2 w-2 rounded-full bg-brass diya-glow animate-float" style={{ left: `${x}%`, bottom: `${20 + (i % 3) * 12}%`, animationDelay: `${i * 0.7}s` }} />
        ))}
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:py-36 lg:py-44 text-primary-foreground">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brass/40 bg-white/5 backdrop-blur px-3 py-1 text-xs uppercase tracking-widest text-brass">
              <Sparkles className="h-3 w-3" /> {t("hero_kicker")}
            </div>
            <h1 className="mt-6 font-display text-5xl sm:text-7xl lg:text-[5.5rem] leading-[1.05]">
              <span className="brass-text">{t("hero_title")}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-primary-foreground/85">{t("hero_sub")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/snan-calendar" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground shadow-brass hover:brightness-110" style={{ boxShadow: "var(--shadow-brass)" }}>
                {t("hero_cta_primary")} <ArrowRight className="h-4 w-4" />
              </Link>
              <button onClick={() => setChatOpen(true)} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 font-medium text-primary-foreground backdrop-blur hover:bg-white/10">
                {t("hero_cta_secondary")}
              </button>
            </div>
          </div>
        </div>
        {/* live strip */}
        <div className="relative border-t border-white/10 bg-black/30 backdrop-blur text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 py-3 flex flex-wrap items-center gap-6 text-sm">
            <span className="inline-flex items-center gap-2 text-brass"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-brass" /></span>{t("live_now")}</span>
            <span>Next Shahi Snan · <b className="text-brass">{next.name}</b> · {next.date}</span>
            <span className="opacity-70">|</span>
            <span>1.2 Cr pilgrims expected · {ALERTS.length} advisories active</span>
          </div>
        </div>
      </section>

      {/* QUICK ACCESS */}
      <section className="mandala-bg">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-3xl sm:text-4xl">A portal for every pilgrim</h2>
            <Link to="/faq" className="text-sm text-accent hover:underline">Learn more →</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { to: "/snan-calendar", icon: Calendar, title: t("nav_snan"), body: "Shahi Snan dates, muhurats & crowd forecasts." },
              { to: "/facilities", icon: MapPin, title: t("nav_facilities"), body: "Ghats, medical, parking, food & help desks." },
              { to: "/alerts", icon: Bell, title: t("nav_alerts"), body: "Live route diversions, weather & safety." },
              { to: "/sos", icon: ShieldAlert, title: t("nav_sos"), body: "One-tap emergency & nearest control room.", danger: true },
            ].map((c) => (
              <Link key={c.to} to={c.to} className={`group rounded-2xl border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-elegant ${c.danger ? "border-destructive/30" : ""}`} style={{ boxShadow: "var(--shadow-elegant)" }}>
                <c.icon className={`h-6 w-6 ${c.danger ? "text-destructive" : "text-accent"}`} />
                <div className="mt-4 font-display text-xl">{c.title}</div>
                <p className="mt-1 text-sm text-muted-foreground">{c.body}</p>
                <span className="mt-4 inline-flex items-center text-xs uppercase tracking-widest text-accent group-hover:gap-2 transition-all">Open <ArrowRight className="ml-1 h-3 w-3" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured KumbhDoot */}
      <section className="border-y bg-indigo-night text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="text-xs uppercase tracking-widest text-brass">KumbhDoot AI · मराठी · हिन्दी · English</div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Ask in your own voice.</h2>
            <p className="mt-4 max-w-lg text-primary-foreground/80">Say <i>"रामकुंडाला कसं जायचं?"</i> or type any question. KumbhDoot answers with the right snan time, nearest facility, or one-tap directions on the map.</p>
            <Link to="/kumbhdoot" className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground shadow-brass">
              Open KumbhDoot <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:h-[560px]">
            <KumbhChat compact />
          </div>
        </div>
      </section>

      {/* Alerts + Snan preview */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl">Upcoming Snans</h3>
            <ul className="mt-5 divide-y rounded-2xl border bg-card">
              {SNAN_DATES.slice(0, 4).map((s) => (
                <li key={s.date} className="flex items-center gap-4 p-4">
                  <div className="flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <span className="text-xs uppercase">{new Date(s.date).toLocaleString("en", { month: "short" })}</span>
                    <span className="font-display text-xl leading-none">{new Date(s.date).getDate()}</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{s.name}</div>
                    <div className="text-xs text-muted-foreground">Muhurat {s.muhurat}</div>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-xs ${s.crowd === "Very High" ? "bg-destructive/15 text-destructive" : "bg-secondary text-secondary-foreground"}`}>{s.crowd}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-2xl">Live advisories</h3>
            <ul className="mt-5 space-y-3">
              {ALERTS.map((a) => (
                <li key={a.id} className="rounded-xl border-l-4 bg-card p-4" style={{ borderLeftColor: a.severity === "high" ? "var(--color-destructive)" : a.severity === "medium" ? "var(--color-saffron)" : "var(--color-brass)" }}>
                  <div className="flex items-center justify-between"><div className="font-medium">{a.title}</div><span className="text-xs text-muted-foreground">{a.time}</span></div>
                  <div className="mt-1 text-sm text-muted-foreground">{a.body}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {chatOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center bg-black/60 p-3" onClick={() => setChatOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full sm:max-w-2xl">
            <KumbhChat compact />
          </div>
        </div>
      )}
    </PageShell>
  );
}
