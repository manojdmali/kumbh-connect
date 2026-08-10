import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Mic, Send, Square, Volume2, VolumeX, Loader2, MapPin, Trash2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useT } from "@/i18n";
import { claimAsk, type AskDetail } from "@/lib/kumbhdoot-share";
import kumbhMark from "@/assets/kumbhdoot-bot.png";


type Msg = { role: "user" | "assistant"; content: string; tool?: { name: string; facilityId?: string } };

const STORAGE_KEY = "kumbhdoot:chat:v1";

function loadMessages(): Msg[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

const suggestions: Record<string, string[]> = {
  en: ["When is the next Shahi Snan?", "Where is Ramkund and how do I reach it?", "I need medical help near me", "Best time for darshan tomorrow?"],
  mr: ["पुढील शाही स्नान कधी आहे?", "रामकुंडाला कसे पोहोचायचे?", "जवळपास वैद्यकीय मदत हवी", "उद्या दर्शनासाठी योग्य वेळ?"],
  hi: ["अगला शाही स्नान कब है?", "रामकुंड कैसे पहुँचें?", "पास में चिकित्सा सहायता चाहिए", "कल दर्शन का सही समय?"],
};

export function KumbhChat({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useT();
  const nav = useNavigate();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<"idle" | "streaming" | "listening" | "transcribing" | "speaking">("idle");
  const [ttsOn, setTtsOn] = useState(false);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const mediaRef = useRef<{ recorder: MediaRecorder; chunks: Blob[]; stream: MediaStream } | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sendRef = useRef<(text: string) => void>(() => {});

  // Allow any part of the portal (e.g. the map's "share live location") to ask KumbhDoot
  useEffect(() => {
    const onAsk = (e: Event) => {
      const detail = (e as CustomEvent<AskDetail>).detail;
      if (!detail?.text || !claimAsk(detail.id)) return;
      sendRef.current(detail.text);
    };
    window.addEventListener("kumbhdoot:ask", onAsk as EventListener);
    return () => window.removeEventListener("kumbhdoot:ask", onAsk as EventListener);
  }, []);
  sendRef.current = (text: string) => send(text);

  useEffect(() => {
    setMessages(loadMessages());
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setMessages(loadMessages());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    try {
      if (messages.length === 0) window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch { /* quota */ }
  }, [messages]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  function clearChat() {
    if (status === "streaming") abortRef.current?.abort();
    stopSpeaking();
    setMessages([]);
  }

  async function send(text: string) {
    if (!text.trim() || status === "streaming") return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setStatus("streaming");
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, lang }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) throw new Error("Chat failed");
      let assistant = "";
      let toolCall: Msg["tool"] | undefined;
      setMessages((m) => [...m, { role: "assistant", content: "" }]);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const evt = JSON.parse(line);
            if (evt.type === "text") {
              assistant += evt.value;
              setMessages((m) => { const c = [...m]; c[c.length - 1] = { role: "assistant", content: assistant, tool: toolCall }; return c; });
            } else if (evt.type === "tool") {
              toolCall = { name: evt.name, facilityId: evt.facilityId };
              setMessages((m) => { const c = [...m]; c[c.length - 1] = { role: "assistant", content: assistant, tool: toolCall }; return c; });
            }
          } catch { /* ignore */ }
        }
      }
      if (ttsOn && assistant.trim()) speak(stripMarkdown(assistant));
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        setMessages((m) => [...m, { role: "assistant", content: "मला माफ करा, त्रुटी झाली. / Sorry, something went wrong." }]);
      }
    } finally {
      setStatus("idle");
      abortRef.current = null;
    }
  }

  async function speak(text: string, idx?: number) {
    try {
      if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; }
      setStatus("speaking");
      if (idx !== undefined) setSpeakingIdx(idx);
      const res = await fetch("/api/tts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, lang }) });
      if (!res.ok) throw new Error("TTS failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audioRef.current = audio;
      const clear = () => { setStatus("idle"); setSpeakingIdx(null); audioRef.current = null; };
      audio.onended = clear;
      audio.onpause = () => { if (audio.ended || audioRef.current !== audio) return; };
      await audio.play();
    } catch {
      setStatus("idle");
      setSpeakingIdx(null);
    }
  }

  function stopSpeaking() {
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; }
    setSpeakingIdx(null);
    if (status === "speaking") setStatus("idle");
  }

  async function toggleMic() {
    if (status === "listening") {
      mediaRef.current?.recorder.stop();
      return;
    }
    if (status !== "idle") return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        setStatus("transcribing");
        const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
        const fd = new FormData();
        const ext = blob.type.includes("mp4") ? "mp4" : blob.type.includes("wav") ? "wav" : "webm";
        fd.append("audio", blob, `voice.${ext}`);
        fd.append("lang", lang);
        try {
          const res = await fetch("/api/transcribe", { method: "POST", body: fd });
          const data = await res.json();
          if (data.text) send(data.text);
          else setStatus("idle");
        } catch { setStatus("idle"); }
      };
      mediaRef.current = { recorder, chunks, stream };
      recorder.start();
      setStatus("listening");
    } catch {
      alert("Microphone permission denied");
    }
  }

  const sugg = suggestions[lang] ?? suggestions.en;

  return (
    <div className={`flex flex-col rounded-2xl border bg-card shadow-elegant overflow-hidden ${compact ? "h-[560px]" : "h-[calc(100vh-9rem)] max-h-[720px]"}`}>
      <div className="flex items-center gap-3 border-b bg-gradient-to-r from-indigo-night to-indigo-night/90 px-4 py-3 text-primary-foreground">
        <img src={kumbhMark} alt="" width={36} height={36} className="rounded-full ring-2 ring-brass/60" />
        <div>
          <div className="font-display text-lg leading-tight">KumbhDoot</div>
          <div className="text-[11px] opacity-70">
            {status === "idle" && "Online · मराठी · हिन्दी · English"}
            {status === "streaming" && "Thinking…"}
            {status === "listening" && "Listening…"}
            {status === "transcribing" && "Transcribing…"}
            {status === "speaking" && "Speaking…"}
          </div>
        </div>
        <button
          onClick={() => setTtsOn((v) => !v)}
          className={`ml-auto rounded-full p-2 text-xs ${ttsOn ? "bg-brass text-indigo-night" : "bg-white/10"}`}
          title="Voice replies"
        >
          <Volume2 className="h-4 w-4" />
        </button>
        {messages.length > 0 && (
          <button
            onClick={clearChat}
            className="rounded-full bg-white/10 p-2 text-xs hover:bg-white/20"
            title="Clear conversation"
            aria-label="Clear conversation"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>



      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-5 space-y-4">
        {messages.length === 0 && (
          <div className="group relative text-center pt-8 pb-6 px-4 rounded-2xl bg-gradient-to-br from-indigo-night/5 via-brass/10 to-accent/10 border border-brass/20 shadow-inner overflow-hidden transition-all duration-300 hover:shadow-elegant hover:border-brass/40">
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,_hsl(var(--accent)/0.12),_transparent_60%)] opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <div className="mx-auto h-fit w-fit transition-transform duration-300 hover:scale-110 hover:rotate-2">
                <img src={kumbhMark} alt="" width={72} height={72} className="rounded-full ring-2 ring-brass/60 shadow-elegant transition-shadow duration-300 hover:shadow-[0_0_28px_oklch(0.72_0.19_55/0.35)]" />
              </div>
              <p className="mt-5 font-deva text-2xl sm:text-3xl font-medium tracking-tight text-indigo-night dark:text-foreground transition-colors duration-300 hover:text-accent">{t("ask_kumbhdoot")}</p>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-foreground/70 max-w-md mx-auto">Ask by text or tap the mic to speak in Marathi, Hindi or English.</p>
              <div className="mt-6 grid gap-2.5 sm:grid-cols-2 max-w-lg mx-auto text-left">
                {sugg.map((s) => (
                  <button key={s} onClick={() => send(s)} className="rounded-xl border border-border/60 bg-card/80 backdrop-blur px-3.5 py-2.5 text-sm text-foreground hover:border-accent hover:bg-accent/10 hover:text-[oklch(0.42_0.11_55)] hover:translate-x-1 hover:shadow-md transition-all duration-200">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start gap-3"}>
            {m.role === "assistant" && <img src={kumbhMark} alt="" width={28} height={28} className="mt-1 h-7 w-7 rounded-full ring-1 ring-brass/40 shrink-0" />}
            <div className={m.role === "user"
              ? "max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-[15px] leading-relaxed text-primary-foreground"
              : "max-w-[88%] space-y-2"
            }>
              {m.content ? (
                m.role === "assistant" ? (
                  <div className="text-[15px] leading-[1.65] text-foreground font-sans space-y-2 [&_p]:my-0 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1 [&_li]:marker:text-accent [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 [&_code]:rounded [&_code]:bg-secondary [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[13px] [&_code]:font-mono [&_h1]:font-display [&_h1]:text-lg [&_h1]:font-semibold [&_h2]:font-display [&_h2]:text-base [&_h2]:font-semibold [&_h3]:font-semibold">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                  </div>
                ) : (
                  <div className="whitespace-pre-wrap">{m.content}</div>
                )
              ) : (
                status === "streaming" && i === messages.length - 1 ? <span className="inline-flex gap-1"><Dot /><Dot delay={100} /><Dot delay={200} /></span> : null
              )}
              {m.tool?.name === "open_facility_on_map" && m.tool.facilityId && (
                <button
                  onClick={() => nav({ to: "/facilities", search: { focus: m.tool!.facilityId! } })}
                  className="inline-flex items-center gap-2 rounded-lg border border-accent/40 bg-accent/10 px-3 py-2 text-xs font-medium hover:bg-accent/20"
                >
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  Open on facilities map
                </button>
              )}
              {m.role === "assistant" && m.content && (
                <button
                  onClick={() => speakingIdx === i ? stopSpeaking() : speak(stripMarkdown(m.content), i)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/60 px-2.5 py-1 text-[11px] text-muted-foreground hover:border-accent hover:text-accent transition-colors"
                  aria-label={speakingIdx === i ? "Stop reading" : "Read aloud"}
                  disabled={status === "speaking" && speakingIdx !== i}
                >
                  {speakingIdx === i ? <><VolumeX className="h-3 w-3" /> Stop</> : <><Volume2 className="h-3 w-3" /> Read aloud</>}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t p-3">
        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
            rows={1}
            placeholder={t("ask_kumbhdoot")}
            className="flex-1 resize-none rounded-xl border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            type="button"
            onClick={toggleMic}
            className={`rounded-xl p-2.5 shrink-0 ${status === "listening" ? "bg-destructive text-destructive-foreground animate-pulse" : "bg-secondary hover:bg-secondary/80"}`}
            aria-label="Voice"
            disabled={status === "streaming" || status === "transcribing"}
          >
            {status === "listening" ? <Square className="h-4 w-4" /> : status === "transcribing" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mic className="h-4 w-4" />}
          </button>
          <button
            type="submit"
            disabled={!input.trim() || status === "streaming"}
            className="rounded-xl bg-primary p-2.5 text-primary-foreground shrink-0 disabled:opacity-40"
            aria-label="Send"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

function Dot({ delay = 0 }: { delay?: number }) {
  return <span className="inline-block h-1.5 w-1.5 rounded-full bg-current animate-pulse" style={{ animationDelay: `${delay}ms` }} />;
}

function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/_([^_]+)_/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}
