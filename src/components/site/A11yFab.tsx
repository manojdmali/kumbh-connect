import { useEffect, useState } from "react";
import { Accessibility, X, ZoomIn, ZoomOut, Contrast, Type, MoveDiagonal } from "lucide-react";
import { useT } from "@/i18n";

type State = { font: "normal" | "large" | "xlarge"; contrast: "normal" | "high"; motion: "normal" | "reduce"; dyslexia: "off" | "on" };

const KEY = "kumbh.a11y";

function apply(s: State) {
  const r = document.documentElement;
  r.dataset.a11yFont = s.font;
  r.dataset.a11yContrast = s.contrast;
  r.dataset.a11yMotion = s.motion;
  r.dataset.a11yDyslexia = s.dyslexia;
}

export function A11yFab() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [s, setS] = useState<State>({ font: "normal", contrast: "normal", motion: "normal", dyslexia: "off" });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) { const parsed = JSON.parse(raw); setS(parsed); apply(parsed); }
    } catch { /* ignore */ }
  }, []);

  const update = (patch: Partial<State>) => {
    const next = { ...s, ...patch };
    setS(next);
    localStorage.setItem(KEY, JSON.stringify(next));
    apply(next);
  };

  return (
    <>
      <button
        aria-label={t("accessibility")}
        onClick={() => setOpen(true)}
        className="fixed bottom-20 left-4 z-40 h-11 w-11 rounded-full bg-primary text-primary-foreground shadow-elegant hover:opacity-90 lg:bottom-5 lg:left-5 lg:h-12 lg:w-12"
        style={{ boxShadow: "var(--shadow-elegant)" }}
      >
        <Accessibility className="mx-auto h-5 w-5" />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center bg-black/40" onClick={() => setOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full sm:max-w-sm rounded-t-2xl sm:rounded-2xl bg-card p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-xl">{t("accessibility")}</h3>
              <button onClick={() => setOpen(false)} className="rounded-md p-1.5 hover:bg-secondary"><X className="h-4 w-4" /></button>
            </div>
            <div className="space-y-4 text-sm">
              <Row icon={<Type className="h-4 w-4" />} label="Text size">
                <Seg value={s.font} options={[["normal", "A"], ["large", "A+"], ["xlarge", "A++"]]} onChange={(v) => update({ font: v as State["font"] })} />
              </Row>
              <Row icon={<Contrast className="h-4 w-4" />} label="High contrast">
                <Toggle on={s.contrast === "high"} onChange={(v) => update({ contrast: v ? "high" : "normal" })} />
              </Row>
              <Row icon={<MoveDiagonal className="h-4 w-4" />} label="Reduce motion">
                <Toggle on={s.motion === "reduce"} onChange={(v) => update({ motion: v ? "reduce" : "normal" })} />
              </Row>
              <Row icon={<ZoomIn className="h-4 w-4" />} label="Dyslexia-friendly font">
                <Toggle on={s.dyslexia === "on"} onChange={(v) => update({ dyslexia: v ? "on" : "off" })} />
              </Row>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Row({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-foreground"><span className="text-muted-foreground">{icon}</span>{label}</div>
      {children}
    </div>
  );
}
function Seg({ value, options, onChange }: { value: string; options: [string, string][]; onChange: (v: string) => void }) {
  return (
    <div className="inline-flex rounded-md border border-border bg-background p-0.5">
      {options.map(([v, l]) => (
        <button key={v} onClick={() => onChange(v)} className={`px-2.5 py-1 text-xs rounded-sm ${value === v ? "bg-primary text-primary-foreground" : ""}`}>{l}</button>
      ))}
    </div>
  );
}
function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button role="switch" aria-checked={on} onClick={() => onChange(!on)} className={`inline-flex h-6 w-11 items-center rounded-full transition-colors ${on ? "bg-accent" : "bg-muted"}`}>
      <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : "translate-x-0.5"}`} />
    </button>
  );
}
// ZoomOut is imported but referenced by lucide bundling — keep noop to prevent tree-shake warnings
export const _icons = { ZoomOut };
