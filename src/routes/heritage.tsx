import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import h1 from "@/assets/heritage-1.jpg";
import h2 from "@/assets/heritage-2.jpg";
import h3 from "@/assets/heritage-3.jpg";
import h4 from "@/assets/heritage-4.jpg";
import { useEffect, useRef } from "react";
import { TIMELINE } from "@/data/mock";

export const Route = createFileRoute("/heritage")({
  head: () => ({ meta: [
    { title: "Heritage Hub — Nashik Mahakumbh 2027" },
    { name: "description", content: "The living heritage of the Simhastha Kumbh at Nashik — mythology, ghats, akharas, and the sacred Godavari." },
    { property: "og:title", content: "Heritage Hub — Nashik Mahakumbh 2027" },
    { property: "og:image", content: "/og-hero.jpg" },
  ]}),
  component: Heritage,
});

const chapters = [
  { img: h1, kicker: "01 · The Legend", title: "Where the amrit spilled.", body: "Nashik is one of four cities blessed with a drop of the immortality nectar during the ancient Samudra Manthan. Every 12 years, the celestial alignment of Jupiter and the Sun returns to Leo — and pilgrims return to the Godavari." },
  { img: h2, kicker: "02 · The Akharas", title: "Thirteen orders. One river.", body: "Sadhus of the Naga, Vaishnav and Udasin akharas process together at Trimbakeshwar and Ramkund — a lineage of ascetic practice unchanged for centuries." },
  { img: h4, kicker: "03 · The Ghats", title: "Ramkund: a threshold.", body: "For over 300 years, Ramkund has held ashes of kings and commoners alike. To bathe here during Kumbh is to step out of ordinary time." },
  { img: h3, kicker: "04 · A city becomes a camp", title: "3.5 million residents. 100 million guests.", body: "Nashik transforms into one of the largest peaceful gatherings on Earth — a temporary city of tents, kitchens, hospitals, and stagecraft, dismantled the day after Purnima." },
];

function Heritage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const els = rootRef.current?.querySelectorAll("[data-reveal]");
    if (!els) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("is-visible"); });
    }, { threshold: 0.2 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <PageShell wide>
      <style>{`[data-reveal]{opacity:0;transform:translateY(24px);transition:opacity .8s ease,transform .8s ease}[data-reveal].is-visible{opacity:1;transform:none}`}</style>
      <section className="relative isolate">
        <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-accent">Heritage Hub</div>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl">A river older than memory.</h1>
          <p className="mt-6 text-lg text-muted-foreground">Scroll through the myth, the akharas, and the ghats that make Nashik one of the four Kumbh cities of India.</p>
        </div>
      </section>
      <div ref={rootRef}>
        {chapters.map((c, i) => (
          <section key={i} className={`relative py-24 ${i % 2 === 0 ? "" : "bg-secondary/50"}`}>
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
              <div data-reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="overflow-hidden rounded-3xl shadow-elegant" style={{ boxShadow: "var(--shadow-elegant)" }}>
                  <img src={c.img} alt="" width={1400} height={900} loading="lazy" className="h-full w-full object-cover" />
                </div>
              </div>
              <div data-reveal>
                <div className="text-xs uppercase tracking-[0.3em] text-accent">{c.kicker}</div>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl">{c.title}</h2>
                <p className="mt-5 text-lg text-muted-foreground">{c.body}</p>
              </div>
            </div>
          </section>
        ))}
        <section className="py-24 bg-secondary/40">
          <div className="mx-auto max-w-4xl px-4">
            <div data-reveal>
              <div className="text-xs uppercase tracking-[0.3em] text-accent">A timeline of the Simhastha</div>
              <h2 className="mt-3 font-display text-4xl">Twelve years, again and again.</h2>
            </div>
            <ol className="mt-10 border-l border-border pl-6">
              {TIMELINE.map((e) => (
                <li key={e.year} data-reveal className="relative pb-10 last:pb-0">
                  <span className="absolute -left-[31px] mt-1.5 h-3 w-3 rounded-full bg-accent ring-4 ring-background" />
                  <div className="text-xs font-semibold uppercase tracking-widest text-accent">{e.year}</div>
                  <h3 className="mt-1 font-display text-2xl">{e.title}</h3>
                  <p className="mt-2 text-muted-foreground">{e.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="relative py-32 text-center bg-indigo-night text-primary-foreground">
          <div className="mx-auto max-w-2xl px-4" data-reveal>
            <div className="brass-text font-display text-6xl">॥ शुभम् भवतु ॥</div>
            <p className="mt-6 text-primary-foreground/80">May your pilgrimage be safe, kind, and unforgettable.</p>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
