import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import ramkund from "@/assets/home-ramkund.jpg";
import trimbak from "@/assets/home-trimbakeshwar.jpg";
import sadhu from "@/assets/home-sadhu.jpg";
import aarti from "@/assets/home-aarti.jpg";
import heritage1 from "@/assets/heritage-1.jpg";

const STRIP = [
  { src: ramkund, alt: "Pilgrims taking a holy dip at Ramkund ghat on the Godavari" },
  { src: trimbak, alt: "Trimbakeshwar Jyotirlinga temple at dusk" },
  { src: sadhu, alt: "Akhada procession of sadhus with saffron flags" },
  { src: aarti, alt: "Godavari aarti with thousands of floating diyas" },
  { src: heritage1, alt: "Heritage architecture of the Nashik temple precinct" },
];

const PILLARS = [
  {
    src: ramkund,
    title: "Ramkund & the Sacred Ghats",
    sub: "Where the Godavari receives every prayer",
    to: "/heritage",
    span: "sm:row-span-2 aspect-[3/4]",
  },
  {
    src: trimbak,
    title: "Trimbakeshwar Jyotirlinga",
    sub: "The source of the Godavari, one of twelve Jyotirlingas",
    to: "/darshan",
    span: "aspect-[4/3]",
  },
  {
    src: sadhu,
    title: "Akhadas & Shahi Snan",
    sub: "Living traditions of the thirteen akhadas",
    to: "/snan-calendar",
    span: "aspect-[4/3]",
  },
];

export function PillarsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
      {/* auto-scrolling image strip with fade on both sides */}
      <div className="marquee-mask group relative overflow-hidden">
        <div className="marquee-track gap-3 pb-2 group-hover:[animation-play-state:paused]">
          {[...STRIP, ...STRIP].map((im, i) => (
            <figure
              key={`${im.alt}-${i}`}
              className="relative aspect-[3/4] w-32 shrink-0 overflow-hidden rounded-2xl ring-1 ring-border sm:w-44 lg:w-52"
            >
              <img
                src={im.src}
                alt={im.alt}
                loading="lazy"
                width={900}
                height={1200}
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </figure>
          ))}
        </div>
      </div>


      {/* copy + cards */}
      <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">
            The Three Pillars of{" "}
            <span className="text-accent">Nashik Mahakumbh</span>
          </h2>
          <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted-foreground">
            Sacred waters, living heritage and a city that serves. Every ghat, every akhada
            procession and every service point is planned so that each pilgrim finds a safe,
            dignified and unforgettable darshan on the banks of the Godavari.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/heritage"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              Know More
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              Share Your Feedback
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {PILLARS.map((p) => (
            <Link
              key={p.title}
              to={p.to}
              className={`group relative overflow-hidden rounded-3xl ring-1 ring-border ${p.span}`}
            >
              <img
                src={p.src}
                alt={p.title}
                loading="lazy"
                width={900}
                height={1200}
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-display text-base text-primary-foreground sm:text-lg">{p.title}</h3>
                <p className="mt-1 text-xs text-primary-foreground/80">{p.sub}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
