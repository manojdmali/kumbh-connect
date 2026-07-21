import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { PhoneFrame } from "@/components/site/PhoneFrame";
import { Mic, Phone, MapPin } from "lucide-react";
import mark from "@/assets/kumbhdoot-mark.png";

export const Route = createFileRoute("/mobile/kumbhdoot")({
  head: () => ({ meta: [{ title: "Mobile · KumbhDoot Voice — Nashik Mahakumbh 2027" }, { name: "description", content: "Voice-first pilgrim assistant with emergency shortcut." }]}),
  component: MobileKD,
});

function MobileKD() {
  return (
    <PageShell>
      <header className="mb-10 text-center">
        <div className="text-xs uppercase tracking-widest text-accent">Mobile · KumbhDoot Voice</div>
        <h1 className="mt-2 font-display text-5xl">Speak. Listen. Move.</h1>
        <p className="mt-3 mx-auto max-w-2xl text-muted-foreground">Voice-first assistant for pilgrims who don't want to type. Emergency SOS is always one long-press away.</p>
      </header>
      <div className="flex flex-wrap items-start justify-center gap-10">
        <PhoneFrame label="23 · Mobile KumbhDoot">
          <div className="flex h-full flex-col bg-indigo-night text-primary-foreground">
            <div className="flex items-center gap-3 border-b border-white/10 p-4">
              <img src={mark} alt="" width={40} height={40} className="rounded-full ring-2 ring-brass/60" />
              <div>
                <div className="font-display text-lg leading-tight">KumbhDoot</div>
                <div className="text-[11px] opacity-70">मराठी · Listening</div>
              </div>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
              <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white/10 p-3">रामकुंडाला कसं जायचं?</div>
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-brass/90 p-3 text-indigo-night">
                  पंचवटी पार्किंगपासून चालत १० मिनिटे. मी नकाशावर दाखवतो.
                  <button className="mt-2 flex items-center gap-1.5 rounded-lg bg-indigo-night px-2 py-1 text-xs text-primary-foreground"><MapPin className="h-3 w-3 text-brass" /> Open map</button>
                </div>
              </div>
              <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white/10 p-3">जवळचं वैद्यकीय शिबिर?</div>
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-brass/90 p-3 text-indigo-night">मध्यवर्ती वैद्यकीय शिबिर १५० मीटर उत्तरेला. २४×७ खुले.</div>
              </div>
            </div>
            <div className="border-t border-white/10 p-4">
              <div className="relative mx-auto flex h-40 w-40 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass/30" />
                <span className="absolute inline-flex h-32 w-32 rounded-full bg-brass/40" />
                <button className="relative flex h-24 w-24 items-center justify-center rounded-full bg-brass shadow-lg">
                  <Mic className="h-9 w-9 text-indigo-night" />
                </button>
              </div>
              <div className="mt-3 text-center text-xs opacity-70">Tap to speak · Long-press for SOS</div>
              <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-destructive py-2.5 text-sm font-semibold text-destructive-foreground">
                <Phone className="h-4 w-4" /> Emergency SOS
              </button>
            </div>
          </div>
        </PhoneFrame>
        <div className="max-w-sm">
          <h3 className="font-display text-2xl">Designed for the hardest moments.</h3>
          <p className="mt-4 text-sm text-muted-foreground">In a crowd of a million, typing is a luxury. Long-press the mic to reach Kumbh Control silently, share GPS, and get responder ETA in seconds.</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>🎙 Continuous listening after wake word</li>
            <li>🌐 Offline fallback for emergency numbers</li>
            <li>🔊 Spoken replies in the user's language</li>
            <li>♿ Fully screen-reader compatible</li>
          </ul>
        </div>
      </div>
    </PageShell>
  );
}
