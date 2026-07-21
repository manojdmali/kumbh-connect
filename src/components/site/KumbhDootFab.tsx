import { useEffect, useState } from "react";
import { X, MessageCircle } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import { KumbhChat } from "./KumbhChat";
import botIcon from "@/assets/kumbhdoot-bot.png";

export function openKumbhDoot() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("kumbhdoot:open"));
  }
}

export function KumbhDootFab() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hideOnRoute = pathname.startsWith("/kumbhdoot");

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = prev; };
    }
  }, [open]);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if (typing) return;
      if (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const PROMPT_RE = /(ask\s*kumbh?doot|kumbhdoot|कुंभदूत|कुंभदूता)/i;
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      // Explicit opt-in wins.
      if (target.closest("[data-kumbhdoot-open]")) {
        e.preventDefault();
        setOpen(true);
        return;
      }
      // Ignore clicks inside the chat panel itself or the FAB.
      if (target.closest("[data-kumbhdoot-root]")) return;
      // Match any clickable element whose visible label mentions KumbhDoot.
      const clickable = target.closest("button, a, [role='button']") as HTMLElement | null;
      if (!clickable) return;
      // Let real navigation links (e.g. header nav to /kumbhdoot pages) work normally.
      if (clickable.tagName === "A" && (clickable as HTMLAnchorElement).getAttribute("href")) return;
      const label = (clickable.getAttribute("aria-label") || clickable.textContent || "").trim();
      if (label && PROMPT_RE.test(label)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("kumbhdoot:open", onOpen);
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onDocClick);
    return () => {
      window.removeEventListener("kumbhdoot:open", onOpen);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onDocClick);
    };
  }, []);

  if (hideOnRoute && !open) return null;

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open KumbhDoot AI assistant (press / )"
          title="Ask KumbhDoot — press / or Ctrl+K"
          className="fixed bottom-20 right-3 z-40 group flex items-center gap-2 rounded-full pl-2 pr-3 sm:pr-4 py-2 bg-gradient-to-br from-saffron to-brass text-indigo-night shadow-2xl hover:scale-105 active:scale-95 transition-transform lg:bottom-6 lg:right-6"
          style={{ boxShadow: "0 12px 40px -8px rgba(255,140,0,0.55)" }}
        >
          <span className="relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-saffron/40 animate-ping" />
            <span className="absolute inset-0 rounded-full bg-white/90" />
            <img src={botIcon} alt="" width={40} height={40} className="relative h-8 w-8 sm:h-9 sm:w-9" />
          </span>
          <span className="hidden sm:flex flex-col items-start leading-tight pr-1">
            <span className="font-display text-sm font-semibold">Ask KumbhDoot</span>
            <span className="text-[10px] opacity-80">मराठी · हिन्दी · English · press /</span>
          </span>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white" />
          </span>
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex sm:items-end sm:justify-end">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
            onClick={() => setOpen(false)}
          />
          <div className="relative z-10 flex flex-col w-full h-full sm:h-[80vh] sm:max-h-[720px] sm:w-[420px] sm:mr-6 sm:mb-6 sm:rounded-2xl overflow-hidden shadow-2xl animate-scale-in">
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute top-3 right-3 z-20 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur p-2 text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex-1 min-h-0 [&>div]:!h-full [&>div]:!max-h-full [&>div]:rounded-none sm:[&>div]:rounded-2xl">
              <KumbhChat compact />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export const _msg = MessageCircle;
