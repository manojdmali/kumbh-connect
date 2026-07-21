import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { KumbhChat } from "@/components/site/KumbhChat";
import { FacilityMap } from "@/components/site/FacilityMap";
import { MapPin, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/kumbhdoot/map")({
  head: () => ({ meta: [
    { title: "KumbhDoot × Facilities Map — Nashik Mahakumbh 2027" },
    { name: "description", content: "When you ask KumbhDoot for directions, it deep-links straight into the facilities map." },
  ]}),
  component: KumbhdootMap,
});

function KumbhdootMap() {
  return (
    <PageShell hideChatFab>
      <header className="mb-8">
        <div className="text-xs uppercase tracking-widest text-accent">KumbhDoot AI · Deep-Link to Facilities Map</div>
        <h1 className="mt-2 font-display text-5xl">From a question to a pin.</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">Ask <i>"Where is the central medical camp?"</i> — KumbhDoot answers and returns a card that opens the map focused on the exact facility.</p>
      </header>
      <div className="grid gap-6 lg:grid-cols-2">
        <KumbhChat compact />
        <div className="space-y-3">
          <FacilityMap />
          <Link to="/facilities" className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm hover:border-accent">
            <MapPin className="h-4 w-4 text-accent" /> Open full facilities map <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
