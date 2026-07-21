import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { ExternalLink, ShieldCheck, Ticket, BedDouble, Utensils, HandCoins } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/booking")({
  head: () => ({ meta: [
    { title: "Booking — Nashik Mahakumbh 2027" },
    { name: "description", content: "Secure redirects to book pooja slots, tent accommodation, and helicopter darshan." },
  ]}),
  component: Booking,
});

const services = [
  { icon: Ticket, name: "Priority Darshan Slot", desc: "Skip-the-queue window at Trimbakeshwar (limited daily).", price: "₹500", url: "https://trimbakeshwar-shivmandir.example.gov.in" },
  { icon: BedDouble, name: "Sanctioned Tent Stay", desc: "MTDC-approved family tents in Tapovan camp (2 nights).", price: "₹4,200", url: "https://mtdc.example.gov.in" },
  { icon: Utensils, name: "Anna Kshetra Volunteer", desc: "Serve meals at a community kitchen (free, background check).", price: "Free", url: "https://volunteer.example.gov.in" },
  { icon: HandCoins, name: "Donations", desc: "Support Green Kumbh & sanitation programs.", price: "Custom", url: "https://donate.example.gov.in" },
];

function Booking() {
  const [redirect, setRedirect] = useState<string | null>(null);
  return (
    <PageShell>
      <header className="mb-10">
        <div className="text-xs uppercase tracking-widest text-accent">Booking & Secure Redirect</div>
        <h1 className="mt-2 font-display text-5xl">Only verified partners.</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">All payments happen on official Government of Maharashtra portals. You will see a secure confirmation banner before leaving this site.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((s) => (
          <article key={s.name} className="flex items-start gap-4 rounded-2xl border bg-card p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent"><s.icon className="h-5 w-5" /></div>
            <div className="flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-xl">{s.name}</h3>
                <span className="font-medium text-accent">{s.price}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              <button onClick={() => setRedirect(s.url)} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground hover:opacity-90">
                Book on official portal <ExternalLink className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
      {redirect && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setRedirect(null)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-card p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 h-6 w-6 text-accent" />
              <div>
                <h3 className="font-display text-xl">You are leaving the Kumbh portal</h3>
                <p className="mt-1 text-sm text-muted-foreground">You will be redirected to <b className="break-all">{redirect}</b>. Confirm the URL and the padlock icon before entering payment details.</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => setRedirect(null)} className="rounded-lg px-4 py-2 text-sm hover:bg-secondary">Cancel</button>
              <a href={redirect} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">Continue securely</a>
            </div>
          </div>
        </div>
      )}
    </PageShell>
  );
}
