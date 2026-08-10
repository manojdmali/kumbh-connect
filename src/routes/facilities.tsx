import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { FacilityMap } from "@/components/site/FacilityMap";
import { FACILITIES, type Facility } from "@/data/mock";
import { facilityName } from "@/lib/facility";
import { useT, type DictKey } from "@/i18n";
import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { Search, X, Navigation, Sparkles, Satellite } from "lucide-react";
import { z } from "zod";

const LeafletMap = lazy(() => import("@/components/site/LeafletMap"));

export const Route = createFileRoute("/facilities")({
  head: () => ({ meta: [
    { title: "Facilities & GIS Map — Nashik Mahakumbh 2027" },
    { name: "description", content: "Searchable GIS map of ghats, medical camps, parking, help desks, sanitation blocks and Anna Kshetras with live filters." },
    { property: "og:title", content: "Facilities & GIS Map — Nashik Mahakumbh 2027" },
    { property: "og:description", content: "Search landmarks, filter by category and open any facility on the Mahakumbh map." },
  ]}),
  validateSearch: (s) => z.object({ focus: z.string().optional() }).parse(s),
  component: Facilities,
});

const types: Facility["type"][] = ["ghat", "medical", "parking", "temple", "food", "info", "toilet", "lostfound"];

function Facilities() {
  const { focus } = Route.useSearch();
  const nav = useNavigate();
  const { t, lang } = useT();
  const [filter, setFilter] = useState<Facility["type"] | "all">("all");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<string | undefined>(focus);
  const listRef = useRef<HTMLUListElement | null>(null);

  // Deep link from KumbhDoot: focus + reveal the facility
  useEffect(() => {
    if (!focus) return;
    setSelected(focus);
    setFilter("all");
    setQ("");
    const el = listRef.current?.querySelector(`[data-fid="${focus}"]`);
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [focus]);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return FACILITIES.filter((f) => filter === "all" || f.type === filter).filter((f) =>
      !needle ||
      f.name.toLowerCase().includes(needle) ||
      (f.nameMr ?? "").includes(q.trim()) ||
      (f.meta ?? "").toLowerCase().includes(needle) ||
      f.type.includes(needle)
    );
  }, [filter, q]);

  const select = (id: string) => {
    setSelected(id);
    nav({ to: "/facilities", search: { focus: id }, replace: true });
  };

  return (
    <PageShell>
      <header className="mb-6">
        <div className="text-xs uppercase tracking-widest text-accent">{t("fac_kicker")}</div>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">{t("fac_title")}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{t("fac_sub")}</p>
      </header>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("fac_search")}
            aria-label={t("fac_search")}
            className="w-full rounded-full border bg-card py-2.5 pl-10 pr-10 text-sm outline-none focus:ring-2 focus:ring-accent"
          />
          {q && (
            <button onClick={() => setQ("")} aria-label={t("fac_clear")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        {focus && (
          <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">
            <Sparkles className="h-3.5 w-3.5" /> {t("fac_focused")}
          </span>
        )}
      </div>

      <div className="mb-4 flex flex-wrap gap-2 text-sm">
        <button onClick={() => setFilter("all")} className={`rounded-full border px-3 py-1 ${filter === "all" ? "bg-primary text-primary-foreground" : "bg-card"}`}>{t("fac_all")}</button>
        {types.map((ty) => (
          <button key={ty} onClick={() => setFilter(ty)} className={`rounded-full border px-3 py-1 ${filter === ty ? "bg-primary text-primary-foreground" : "bg-card"}`}>
            {t(`type_${ty}` as DictKey)}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <FacilityMap focus={selected} onSelect={select} items={list} />
        <div className="rounded-2xl border bg-card">
          <div className="border-b px-4 py-3 text-sm font-medium">{list.length} {t("fac_results")}</div>
          <ul ref={listRef} className="max-h-[520px] divide-y overflow-y-auto">
            {list.map((f) => (
              <li key={f.id} data-fid={f.id}>
                <button onClick={() => select(f.id)} className={`w-full px-4 py-3 text-left hover:bg-secondary ${selected === f.id ? "bg-accent/10" : ""}`}>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{t(`type_${f.type}` as DictKey)}</div>
                  <div className={`font-medium ${lang === "en" ? "" : "font-deva"}`}>{facilityName(f, lang)}</div>
                  {f.meta && <div className="text-xs text-muted-foreground">{f.meta}</div>}
                  {selected === f.id && (
                    <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                      <Navigation className="h-3.5 w-3.5" /> {t("fac_directions")}
                    </span>
                  )}
                </button>
              </li>
            ))}
            {list.length === 0 && <li className="px-4 py-8 text-center text-sm text-muted-foreground">{t("fac_none")}</li>}
          </ul>
        </div>
      </div>

      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-accent">
              <Satellite className="h-3.5 w-3.5" /> Live OpenStreetMap
            </div>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl">Test the real location on the live map</h2>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              Real coordinates for every ghat, medical camp, parking lot, Anna Kshetra, help desk and sanitation block —
              switch between street, satellite and terrain imagery, zoom in, and turn on live tracking to follow your own
              position on the ground.
            </p>
          </div>
        </div>
        <ClientOnly
          fallback={<div className="h-[380px] w-full animate-pulse rounded-2xl border bg-secondary sm:h-[520px]" />}
        >
          <Suspense
            fallback={<div className="h-[380px] w-full animate-pulse rounded-2xl border bg-secondary sm:h-[520px]" />}
          >
            <LeafletMap focus={selected} onSelect={select} items={list} />
          </Suspense>
        </ClientOnly>
      </section>
    </PageShell>

  );
}
