import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/site/PageShell";
import { PageHead } from "@/components/site/PageHead";
import { SNAN_DATES, type SnanDate } from "@/data/mock";
import { useT } from "@/i18n";
import { Sun, Users, Info, MapPin, Sparkles, PlayCircle, ListChecks, LifeBuoy, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/snan-calendar")({
  head: () => ({ meta: [
    { title: "Snan Calendar & Muhurat — Nashik Mahakumbh 2027" },
    { name: "description", content: "Auspicious bathing dates, muhurat windows, rituals, ghat guidance and crowd forecasts for the Simhastha Kumbh at Nashik." },
    { property: "og:title", content: "Snan Calendar & Muhurat — Nashik Mahakumbh 2027" },
    { property: "og:description", content: "Shahi Snan dates with muhurat windows, rituals and video guides in English, मराठी and हिन्दी." },
  ]}),
  component: SnanCalendar,
});

const UI = {
  en: { more: "View details", significance: "Why this snan matters", rituals: "Rituals & sequence", ghats: "Where to bathe", advice: "Plan your visit", videos: "Watch & learn", muhurat: "Muhurat", crowd: "Expected crowd", close: "Close", langNote: "Also available in मराठी and हिन्दी — switch language in the header." },
  mr: { more: "सविस्तर पहा", significance: "या स्नानाचे महत्त्व", rituals: "विधी व क्रम", ghats: "स्नान कोठे करावे", advice: "भेटीचे नियोजन", videos: "व्हिडिओ पहा", muhurat: "मुहूर्त", crowd: "अपेक्षित गर्दी", close: "बंद करा", langNote: "English व हिन्दी मध्येही उपलब्ध — हेडरमधून भाषा बदला." },
  hi: { more: "विवरण देखें", significance: "इस स्नान का महत्व", rituals: "विधि एवं क्रम", ghats: "स्नान कहाँ करें", advice: "यात्रा की योजना", videos: "वीडियो देखें", muhurat: "मुहूर्त", crowd: "संभावित भीड़", close: "बंद करें", langNote: "English और मराठी में भी उपलब्ध — हेडर से भाषा बदलें." },
} as const;

type Lang = keyof typeof UI;

function pickName(s: SnanDate, lang: Lang) {
  return lang === "mr" ? s.nameMr : lang === "hi" ? s.nameHi : s.name;
}
function pickCrowd(s: SnanDate, lang: Lang) {
  return lang === "mr" ? s.crowdMr : lang === "hi" ? s.crowdHi : s.crowd;
}

function SnanCalendar() {
  const { lang } = useT();
  const l = (UI[lang as Lang] ? (lang as Lang) : "en");
  const ui = UI[l];
  const deva = l !== "en" ? "font-deva" : "";
  const [open, setOpen] = useState<SnanDate | null>(null);
  const detail = open?.detail[l];

  return (
    <PageShell>
      <PageHead id="snan" />
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        {SNAN_DATES.map((s, i) => {
          const d = new Date(s.date);
          const isShahi = s.name.toLowerCase().includes("shahi");
          return (
            <article key={s.date} className={`group relative overflow-hidden rounded-2xl border p-4 transition-shadow hover:shadow-elegant sm:p-6 ${isShahi ? "bg-gradient-to-br from-accent/10 to-brass/10" : "bg-card"}`}>
              <div className="flex items-start gap-3 sm:gap-5">
                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-indigo-night text-primary-foreground sm:h-20 sm:w-20">
                  <span className="text-[9px] uppercase tracking-widest text-brass sm:text-[10px]">{d.toLocaleString("en", { month: "short" })}</span>
                  <span className="font-display text-2xl leading-none sm:text-3xl">{d.getDate()}</span>
                  <span className="text-[9px] text-primary-foreground/70 sm:text-[10px]">{d.getFullYear()}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground sm:text-xs">Snan #{i + 1}</div>
                  <h3 className={`mt-1 font-display text-lg leading-snug sm:text-2xl ${isShahi ? "pr-16 sm:pr-20" : ""} ${deva}`}>{pickName(s, l)}</h3>
                  <div className="mt-2.5 flex flex-col gap-1.5 text-[13px] sm:mt-3 sm:flex-row sm:flex-wrap sm:gap-4 sm:text-sm">
                    <span className="inline-flex items-center gap-1.5"><Sun className="h-4 w-4 shrink-0 text-accent" /> {ui.muhurat} <b className="font-semibold">{s.muhurat}</b></span>
                    <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4 shrink-0 text-muted-foreground" /> {ui.crowd} <b className={`${deva} ${s.crowd === "Very High" ? "text-destructive" : ""}`}>{pickCrowd(s, l)}</b></span>
                  </div>
                  <p className={`mt-2.5 line-clamp-2 text-[13px] text-muted-foreground sm:mt-3 sm:text-sm ${deva}`}>{s.detail[l].tagline}</p>
                  <button
                    onClick={() => setOpen(s)}
                    className={`mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground sm:mt-4 sm:w-auto ${deva}`}
                  >
                    <Info className="h-4 w-4" /> {ui.more}
                  </button>
                </div>
              </div>
              {isShahi && <span className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-accent-foreground sm:right-4 sm:top-4">Shahi</span>}
            </article>
          );
        })}
      </div>


      <div className="mt-10 rounded-2xl border bg-card p-6">
        <h3 className="font-display text-xl">Muhurat guidance</h3>
        <p className="mt-2 text-sm text-muted-foreground">Brahma-muhurat (pre-dawn ~04:00–06:00) is traditionally considered most auspicious. During Shahi Snan, akharas process first — public bathing typically opens after 08:00. Elderly and families should prefer Purnima and Amavasya windows for lower crowds.</p>
      </div>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-h-[90svh] w-[calc(100vw-1.5rem)] max-w-2xl gap-0 overflow-y-auto rounded-2xl p-0 [&>button]:hidden">
          {open && detail && (
            <>
              <DialogHeader className="sticky top-0 z-10 border-b bg-background/95 px-4 pb-3 pt-4 backdrop-blur sm:px-6 sm:pb-4 sm:pt-5">
                <DialogClose className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border bg-secondary/60 text-foreground transition-colors hover:bg-accent hover:text-accent-foreground sm:right-4 sm:top-4">
                  <X className="h-4 w-4" />
                  <span className="sr-only">{ui.close}</span>
                </DialogClose>
                <div className="pr-12 text-[11px] uppercase tracking-widest text-accent sm:text-xs">
                  {new Date(open.date).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })} · {ui.muhurat} {open.muhurat}
                </div>
                <DialogTitle className={`pr-12 text-left font-display text-xl leading-snug sm:text-3xl ${deva}`}>{detail.name}</DialogTitle>
                <DialogDescription className={`text-left text-sm sm:text-base ${deva}`}>{detail.tagline}</DialogDescription>
              </DialogHeader>


              <div className="space-y-5 px-4 pb-6 pt-4 text-sm sm:px-6 sm:pb-7 sm:pt-5">
                <section>
                  <h4 className={`flex items-center gap-2 font-semibold ${deva}`}><Sparkles className="h-4 w-4 text-accent" /> {ui.significance}</h4>
                  <p className={`mt-1.5 leading-relaxed text-muted-foreground ${deva}`}>{detail.significance}</p>
                </section>

                <section>
                  <h4 className={`flex items-center gap-2 font-semibold ${deva}`}><ListChecks className="h-4 w-4 text-accent" /> {ui.rituals}</h4>
                  <ul className={`mt-1.5 space-y-1.5 text-muted-foreground ${deva}`}>
                    {detail.rituals.map((r) => (
                      <li key={r} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{r}</li>
                    ))}
                  </ul>
                </section>

                <div className="grid gap-4 sm:grid-cols-2">
                  <section className="rounded-xl border bg-secondary/40 p-4">
                    <h4 className={`flex items-center gap-2 font-semibold ${deva}`}><MapPin className="h-4 w-4 text-accent" /> {ui.ghats}</h4>
                    <p className={`mt-1.5 text-muted-foreground ${deva}`}>{detail.ghats}</p>
                  </section>
                  <section className="rounded-xl border bg-secondary/40 p-4">
                    <h4 className={`flex items-center gap-2 font-semibold ${deva}`}><LifeBuoy className="h-4 w-4 text-accent" /> {ui.advice}</h4>
                    <p className={`mt-1.5 text-muted-foreground ${deva}`}>{detail.advice}</p>
                  </section>
                </div>

                <section>
                  <h4 className={`flex items-center gap-2 font-semibold ${deva}`}><PlayCircle className="h-4 w-4 text-accent" /> {ui.videos}</h4>
                  <div className="mt-2 grid gap-2">
                    {open.videos.map((v) => (
                      <a
                        key={v.url}
                        href={v.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3 transition-colors hover:border-accent hover:bg-accent/5"
                      >
                        <PlayCircle className="h-5 w-5 shrink-0 text-accent" />
                        <span className={`font-medium ${deva}`}>{l === "mr" ? v.titleMr : l === "hi" ? v.titleHi : v.title}</span>
                        <span className="ml-auto text-xs text-muted-foreground">↗</span>
                      </a>
                    ))}
                  </div>
                </section>

                <p className="text-xs text-muted-foreground">{ui.langNote}</p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}
