import { useEffect, useState } from "react";
import { X, MessageCircle } from "lucide-react";
import { KumbhChat } from "./KumbhChat";
import botIcon from "@/assets/kumbhdoot-bot.png";

export function KumbhDootFab() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = prev; };
    }
  }, [open]);

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open KumbhDoot AI assistant"
          className="fixed bottom-5 right-5 z-40 group flex items-center gap-2 rounded-full pl-2 pr-4 py-2 bg-gradient-to-br from-saffron to-brass text-indigo-night shadow-2xl hover:scale-105 active:scale-95 transition-transform sm:bottom-6 sm:right-6"
          style={{ boxShadow: "0 12px 40px -8px rgba(255,140,0,0.55)" }}
        >
          <span className="relative flex h-12 w-12 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-saffron/40 animate-ping" />
            <span className="absolute inset-0 rounded-full bg-white/90" />
            <img src={botIcon} alt="" width={40} height={40} className="relative h-9 w-9" />
          </span>
          <span className="hidden sm:flex flex-col items-start leading-tight pr-1">
            <span className="font-display text-sm font-semibold">Ask KumbhDoot</span>
            <span className="text-[10px] opacity-80">मराठी · हिन्दी · English</span>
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

// Fallback icon export in case tree-shaking complains
export const _msg = MessageCircle;
