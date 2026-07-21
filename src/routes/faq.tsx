import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { FAQ } from "@/data/mock";
import { useState } from "react";
import { ChevronDown, Star } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [
    { title: "FAQ & Feedback — Nashik Mahakumbh 2027" },
    { name: "description", content: "Answers to common questions and a place to share feedback." },
  ]}),
  component: FaqPage,
});

function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  const [rating, setRating] = useState(0);
  const [sent, setSent] = useState(false);
  return (
    <PageShell>
      <header className="mb-10">
        <div className="text-xs uppercase tracking-widest text-accent">FAQ + Feedback</div>
        <h1 className="mt-2 font-display text-5xl">Ask. Share. Improve.</h1>
      </header>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="divide-y rounded-2xl border bg-card">
          {FAQ.map((f, i) => (
            <div key={i}>
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center gap-3 px-5 py-4 text-left">
                <span className="flex-1 font-medium">{f.q}</span>
                <ChevronDown className={`h-4 w-4 transition ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && <div className="px-5 pb-5 text-sm text-muted-foreground">{f.a}</div>}
            </div>
          ))}
        </div>
        <aside className="rounded-2xl border bg-card p-6">
          <h3 className="font-display text-xl">Share your experience</h3>
          {sent ? (
            <div className="mt-6 rounded-lg bg-accent/10 p-4 text-sm">🙏 Thank you! Feedback #F-1029 recorded.</div>
          ) : (
            <form className="mt-4 space-y-3" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button type="button" key={n} onClick={() => setRating(n)}><Star className={`h-6 w-6 ${n <= rating ? "fill-accent text-accent" : "text-muted-foreground"}`} /></button>
                ))}
              </div>
              <input placeholder="Your name (optional)" className="w-full rounded-lg border bg-background px-3 py-2 text-sm" />
              <textarea rows={4} placeholder="Tell us what worked and what didn't…" className="w-full rounded-lg border bg-background px-3 py-2 text-sm" />
              <button className="w-full rounded-lg bg-primary py-2.5 text-sm text-primary-foreground">Send feedback</button>
            </form>
          )}
        </aside>
      </div>
    </PageShell>
  );
}
