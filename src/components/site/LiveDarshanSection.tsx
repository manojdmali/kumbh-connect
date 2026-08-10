import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Radio, Users, Volume2, VolumeX, Maximize2, Video, ArrowRight } from "lucide-react";
import heroVideo from "@/assets/hero-kumbh.mp4.asset.json";
import ramkund from "@/assets/home-ramkund.jpg";
import trimbak from "@/assets/home-trimbakeshwar.jpg";
import sadhu from "@/assets/home-sadhu.jpg";
import aarti from "@/assets/home-aarti.jpg";
import heritage2 from "@/assets/heritage-2.jpg";

type Feed = {
  id: string;
  title: string;
  place: string;
  poster: string;
  viewers: string;
  live: boolean;
  source: "CCTV" | "YouTube Live" | "Drone Cam";
  note: string;
};

const FEEDS: Feed[] = [
  {
    id: "ramkund",
    title: "Ramkund Ghat — Holy Dip",
    place: "Panchvati, Nashik",
    poster: ramkund,
    viewers: "18.4K",
    live: true,
    source: "CCTV",
    note: "Primary snan ghat on the Godavari, monitored 24x7 by the Mela control room.",
  },
  {
    id: "trimbakeshwar",
    title: "Trimbakeshwar Jyotirlinga",
    place: "Trimbak, 28 km from Nashik",
    poster: trimbak,
    viewers: "24.1K",
    live: true,
    source: "YouTube Live",
    note: "Live darshan of the Jyotirlinga sanctum with daily abhishek relay.",
  },
  {
    id: "kalaram",
    title: "Kalaram Sansthan Mandir",
    place: "Panchvati, Nashik",
    poster: heritage2,
    viewers: "9.7K",
    live: true,
    source: "CCTV",
    note: "Main gate and sabha mandap view, updated every few seconds.",
  },
  {
    id: "aarti",
    title: "Godavari Maha Aarti",
    place: "Ramkund Aarti Chowk",
    poster: aarti,
    viewers: "31.2K",
    live: false,
    source: "YouTube Live",
    note: "Evening aarti relay goes live daily at 7:00 PM IST.",
  },
  {
    id: "akhada",
    title: "Akhada Shahi Marg",
    place: "Sadhugram, Tapovan",
    poster: sadhu,
    viewers: "12.8K",
    live: true,
    source: "Drone Cam",
    note: "Procession corridor overview for crowd and route awareness.",
  },
];

export function LiveDarshanSection() {
  const [activeId, setActiveId] = useState(FEEDS[0].id);
  const [muted, setMuted] = useState(true);
  const active = FEEDS.find((f) => f.id === activeId)!;

  return (
    <section className="mandala-bg border-t">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 sm:flex sm:justify-between">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-destructive/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-destructive">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-destructive" />
              </span>
              Live now
            </span>
            <h2 className="mt-3 font-display text-2xl leading-tight sm:text-4xl">
              Live Darshan from the <span className="text-accent">Ghats & Temples</span>
            </h2>
            <p className="mt-2 max-w-prose text-sm text-muted-foreground">
              Watch Nashik, Panchvati and Trimbakeshwar in real time — official CCTV and streaming
              feeds curated by the Mela authority for pilgrims who cannot be there in person.
            </p>
          </div>
          <Link
            to="/darshan"
            className="shrink-0 inline-flex items-center gap-1 text-sm text-accent hover:underline"
          >
            All feeds <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          {/* Player */}
          <div className="overflow-hidden rounded-3xl border bg-card shadow-elegant">
            <div className="relative aspect-video w-full bg-black">
              <video
                key={active.id}
                src={heroVideo.url}
                poster={active.poster}
                autoPlay
                loop
                playsInline
                muted={muted}
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />

              <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
                {active.live ? (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-destructive px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-foreground">
                    <Radio className="h-3 w-3" /> Live
                  </span>
                ) : (
                  <span className="rounded-md bg-black/70 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-white/90">
                    Scheduled
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-md bg-black/60 px-2 py-1 text-[11px] text-white/90 backdrop-blur">
                  <Users className="h-3 w-3" /> {active.viewers} watching
                </span>
                <span className="hidden rounded-md bg-black/60 px-2 py-1 text-[11px] text-white/90 backdrop-blur sm:inline">
                  {active.source}
                </span>
              </div>

              <div className="absolute right-3 top-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? "Unmute live feed" : "Mute live feed"}
                  className="grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:bg-black/80"
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <Link
                  to="/darshan"
                  aria-label="Open full screen darshan"
                  className="grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:bg-black/80"
                >
                  <Maximize2 className="h-4 w-4" />
                </Link>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-display text-lg text-white sm:text-2xl">{active.title}</h3>
                <p className="text-xs text-white/75 sm:text-sm">{active.place}</p>
              </div>
            </div>
            <div className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">{active.note}</p>
              <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
                Feed · {active.source}
              </span>
            </div>
          </div>

          {/* Channel list */}
          <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {FEEDS.map((f) => {
              const isActive = f.id === activeId;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveId(f.id)}
                  aria-pressed={isActive}
                  className={`group flex w-60 shrink-0 items-center gap-3 rounded-2xl border p-2 text-left transition-all hover:-translate-y-0.5 hover:shadow-md lg:w-full ${
                    isActive ? "border-accent bg-accent/5" : "bg-card"
                  }`}
                >
                  <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl">
                    <img
                      src={f.poster}
                      alt={f.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    {f.live && (
                      <span className="absolute left-1 top-1 rounded bg-destructive px-1 text-[9px] font-bold uppercase text-primary-foreground">
                        Live
                      </span>
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{f.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">{f.place}</span>
                    <span className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Video className="h-3 w-3" /> {f.source} · {f.viewers}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
