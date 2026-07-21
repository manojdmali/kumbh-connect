import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { KumbhChat } from "@/components/site/KumbhChat";

export const Route = createFileRoute("/kumbhdoot")({
  head: () => ({ meta: [
    { title: "KumbhDoot AI — Marathi, Hindi & English guide" },
    { name: "description", content: "Ask KumbhDoot anything about the Nashik Kumbh — by voice or text — in your language." },
  ]}),
  component: KumbhdootPage,
});

function KumbhdootPage() {
  return (
    <PageShell hideChatFab>
      <header className="mb-6">
        <div className="text-xs uppercase tracking-widest text-accent">KumbhDoot AI · Marathi Voice Query</div>
        <h1 className="mt-2 font-display text-5xl">तुमचा आवाज, तुमचा मार्गदर्शक.</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">Tap the mic and speak in Marathi, Hindi or English. KumbhDoot listens, understands and answers with the right snan time, ghat direction, or emergency guidance.</p>
      </header>
      <KumbhChat />
    </PageShell>
  );
}
