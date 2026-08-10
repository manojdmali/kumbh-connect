import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { PageShell } from "@/components/site/PageShell";
import { PillarsSection } from "@/components/site/PillarsSection";
import { LiveDarshanSection } from "@/components/site/LiveDarshanSection";


import { useT } from "@/i18n";
import { SNAN_DATES, ALERTS, TICKER, PERSONAS, TILE_DEFS, MELA_PERIOD } from "@/data/mock";
import hero from "@/assets/hero-kumbh.jpg";
import heroVideo from "@/assets/hero-kumbh.mp4.asset.json";
import { ArrowRight, Calendar, MapPin, Bell, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Nashik Mahakumbh 2027 — Sacred waters, living heritage" },
    { name: "description", content: "The official citizen portal. Plan your Snan, find facilities, get live alerts, and ask KumbhDoot in your language." },
    { property: "og:image", content: "/og-hero.jpg" },
  ]}),
  component: Home,
});

function useCountdown(target: string) {
  // Start null so SSR and first client render match, then tick after mount.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return useMemo(() => {
    if (now === null) return { d: 0, h: 0, m: 0, s: 0 };
    const diff = Math.max(0, new Date(`${target}T04:00:00`).getTime() - now);
    const s = Math.floor(diff / 1000);
    return {
      d: Math.floor(s / 86400),
      h: Math.floor((s % 86400) / 3600),
      m: Math.floor((s % 3600) / 60),
      s: s % 60,
    };
  }, [now, target]);
}

function Home() {
  const { t } = useT();
  const next = SNAN_DATES[0];
  const cd = useCountdown(next.date);
  const [persona, setPersona] = useState(PERSONAS[0]);
  const heroRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!heroRef.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(heroRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <PageShell wide>
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative mx-auto mt-3 aspect-[4/5] min-h-[420px] max-h-[78svh] w-[calc(100%-1.5rem)] max-w-[1600px] overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-elegant sm:mt-4 sm:aspect-[16/10] sm:max-h-[70svh] sm:w-[calc(100%-2rem)] sm:rounded-3xl lg:aspect-[21/9] lg:max-h-[76svh]"
      >
        <video
          ref={videoRef}
          src={inView ? heroVideo.url : undefined}
          poster={hero}
          muted
          loop
          playsInline
          preload="none"
          autoPlay
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 block h-full w-full max-w-none -translate-x-1/2 -translate-y-1/2 object-cover object-center"
          style={{ objectPosition: "50% 50%" }}
          onLoadedData={() => videoRef.current?.play().catch(() => {})}
          onCanPlay={() => videoRef.current?.play().catch(() => {})}
        />


        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        {/* floating diyas */}
        {[15, 32, 55, 72, 88].map((x, i) => (
          <span key={i} className="absolute h-2 w-2 rounded-full bg-brass diya-glow animate-float" style={{ left: `${x}%`, bottom: `${20 + (i % 3) * 12}%`, animationDelay: `${i * 0.7}s` }} />
        ))}
        <div className="relative h-full flex items-end justify-center">
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/35 px-5 py-3 text-sm text-primary-foreground backdrop-blur">
              <div className="flex items-center gap-2 text-brass">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brass" />
                </span>
                {t("live_now")}
              </div>
              <div className="flex flex-wrap items-center gap-3 text-primary-foreground/90">
                <span>Next Amrut Snan · <b className="text-brass">{next.name}</b></span>
                <span className="hidden sm:inline text-white/30">|</span>
                <span className="flex items-center gap-2 font-display tabular-nums">
                  {([["Days", cd.d], ["Hrs", cd.h], ["Min", cd.m], ["Sec", cd.s]] as const).map(([label, v]) => (
                    <span key={label} className="rounded-lg bg-white/10 px-2 py-1 text-center">
                      <b className="block text-base leading-none text-brass">{String(v).padStart(2, "0")}</b>
                      <span className="text-[10px] uppercase tracking-wider text-primary-foreground/70">{label}</span>
                    </span>
                  ))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE TICKER */}
      <div className="mt-2 border-y bg-card">
        <div className="mx-auto flex w-full max-w-[1600px] items-center gap-3 px-4 py-2.5">
          <span className="shrink-0 rounded-full bg-destructive px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-destructive-foreground">Live</span>
          <div className="relative flex-1 overflow-hidden">
          <div className="flex gap-8 whitespace-nowrap text-xs sm:text-sm animate-[ticker_38s_linear_infinite]">
            {[...TICKER, ...TICKER].map((k, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${k.s === "crit" ? "bg-destructive" : k.s === "warn" ? "bg-accent" : "bg-river"}`} />
                <span className="text-muted-foreground">{k.t}</span>
                <b className="font-medium">{k.v}</b>
              </span>
            ))}
          </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>

      <PillarsSection />



      {/* PERSONA QUICK ACCESS */}
      <section className="mx-auto max-w-7xl px-4 pt-12">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs uppercase tracking-widest text-muted-foreground">I am a</span>
          {PERSONAS.map((p) => (
            <button
              key={p.id}
              onClick={() => setPersona(p)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                persona.id === p.id ? "border-transparent bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {p.id}
            </button>
          ))}
        </div>
        <div className="mt-6">
          <h2 className="font-display text-3xl">{persona.greet}</h2>
          <p className="mt-1 text-muted-foreground">{persona.sub}</p>
          <div className="mt-2 text-xs text-muted-foreground">
            Mela period {MELA_PERIOD.full} · Major period {MELA_PERIOD.major} · {MELA_PERIOD.scale}
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {persona.tiles.map((k) => {
            const tile = TILE_DEFS[k];
            return (
              <Link key={k} to={tile.to} className="group flex items-center gap-3 rounded-2xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:shadow-md">
                <span className="h-10 w-1.5 rounded-full" style={{ background: "var(--gradient-dawn)" }} />
                <div className="min-w-0 flex-1">
                  <div className="font-medium">{tile.title}</div>
                  <div className="text-xs text-muted-foreground">{tile.sub}</div>
                </div>
                <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" />
              </Link>
            );
          })}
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

      <LiveDarshanSection />
    </PageShell>

  );
}
