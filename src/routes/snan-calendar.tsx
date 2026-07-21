import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { SNAN_DATES } from "@/data/mock";
import { useT } from "@/i18n";
import { Sun, Users } from "lucide-react";

export const Route = createFileRoute("/snan-calendar")({
  head: () => ({ meta: [
    { title: "Snan Calendar & Muhurat — Nashik Mahakumbh 2027" },
    { name: "description", content: "Auspicious bathing dates, muhurat windows, and crowd forecasts for the Simhastha Kumbh at Nashik." },
  ]}),
  component: SnanCalendar,
});

function SnanCalendar() {
  const { lang } = useT();
  return (
    <PageShell>
      <header className="mb-10">
        <div className="text-xs uppercase tracking-widest text-accent">Snan Calendar & Muhurat</div>
        <h1 className="mt-2 font-display text-5xl">Auspicious bathing dates</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">Three Shahi Snans anchor the 2027 Simhastha. Plan your visit around the muhurat window for the fullest blessing and lowest crowd.</p>
      </header>
      <div className="grid gap-5 md:grid-cols-2">
        {SNAN_DATES.map((s, i) => {
          const d = new Date(s.date);
          const isShahi = s.name.toLowerCase().includes("shahi");
          return (
            <article key={s.date} className={`relative overflow-hidden rounded-2xl border p-6 ${isShahi ? "bg-gradient-to-br from-accent/10 to-brass/10" : "bg-card"}`}>
              <div className="flex items-start gap-5">
                <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-indigo-night text-primary-foreground">
                  <span className="text-[10px] uppercase tracking-widest text-brass">{d.toLocaleString("en", { month: "short" })}</span>
                  <span className="font-display text-3xl leading-none">{d.getDate()}</span>
                  <span className="text-[10px] text-primary-foreground/70">{d.getFullYear()}</span>
                </div>
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Snan #{i + 1}</div>
                  <h3 className="mt-1 font-display text-2xl">{lang === "mr" ? s.nameMr : s.name}</h3>
                  <div className="mt-3 flex flex-wrap gap-4 text-sm">
                    <span className="inline-flex items-center gap-1.5"><Sun className="h-4 w-4 text-accent" /> Muhurat <b className="font-semibold">{s.muhurat}</b></span>
                    <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4 text-muted-foreground" /> Expected crowd <b className={s.crowd === "Very High" ? "text-destructive" : ""}>{s.crowd}</b></span>
                  </div>
                </div>
              </div>
              {isShahi && <span className="absolute right-4 top-4 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-accent-foreground">Shahi</span>}
            </article>
          );
        })}
      </div>
      <div className="mt-10 rounded-2xl border bg-card p-6">
        <h3 className="font-display text-xl">Muhurat guidance</h3>
        <p className="mt-2 text-sm text-muted-foreground">Brahma-muhurat (pre-dawn ~04:00–06:00) is traditionally considered most auspicious. During Shahi Snan, akharas process first — public bathing typically opens after 08:00. Elderly and families should prefer Purnima and Amavasya windows for lower crowds.</p>
      </div>
    </PageShell>
  );
}
