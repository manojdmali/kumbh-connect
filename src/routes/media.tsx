import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { NEWS } from "@/data/mock";
import h1 from "@/assets/heritage-1.jpg";
import h2 from "@/assets/heritage-2.jpg";
import h3 from "@/assets/heritage-3.jpg";
import h4 from "@/assets/heritage-4.jpg";

const covers = [h1, h2, h3, h4, h1, h2];

export const Route = createFileRoute("/media")({
  head: () => ({ meta: [
    { title: "News & Media — Nashik Mahakumbh 2027" },
    { name: "description", content: "Official news, photo gallery, and press releases." },
  ]}),
  component: Media,
});

function Media() {
  return (
    <PageShell>
      <header className="mb-10">
        <div className="text-xs uppercase tracking-widest text-accent">News & Media Gallery</div>
        <h1 className="mt-2 font-display text-5xl">In the news.</h1>
      </header>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {NEWS.map((n, i) => (
          <article key={n.id} className="group overflow-hidden rounded-2xl border bg-card">
            <div className="aspect-[16/10] overflow-hidden bg-secondary">
              <img src={covers[i % covers.length]} alt="" loading="lazy" className="h-full w-full object-cover transition group-hover:scale-105" />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] uppercase tracking-widest">{n.tag}</span>{n.date}</div>
              <h3 className="mt-2 font-display text-xl leading-tight">{n.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
