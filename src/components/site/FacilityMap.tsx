import { FACILITIES, type Facility } from "@/data/mock";
import { useMemo, useState } from "react";
import { useT, type DictKey } from "@/i18n";
import { facilityName } from "@/lib/facility";

const typeColor: Record<Facility["type"], string> = {
  ghat: "oklch(0.55 0.08 220)",
  medical: "oklch(0.6 0.24 27)",
  parking: "oklch(0.4 0.03 270)",
  toilet: "oklch(0.7 0.05 200)",
  food: "oklch(0.72 0.19 55)",
  info: "oklch(0.72 0.13 82)",
  temple: "oklch(0.35 0.08 30)",
  lostfound: "oklch(0.5 0.15 320)",
};
const TYPES: Facility["type"][] = ["ghat", "medical", "parking", "toilet", "food", "info", "temple", "lostfound"];

export function FacilityMap({ focus, onSelect, items }: { focus?: string; onSelect?: (id: string) => void; items?: Facility[] }) {
  const { t, lang } = useT();
  const points = items ?? FACILITIES;
  const [hover, setHover] = useState<string | null>(focus ?? null);
  const active = hover ?? focus ?? null;
  const activeFacility = useMemo(() => FACILITIES.find((f) => f.id === active), [active]);

  return (
    <div className="relative overflow-hidden rounded-2xl border bg-card shadow-elegant">
      <svg viewBox="0 0 100 80" className="block w-full h-auto" style={{ background: "linear-gradient(180deg, oklch(0.94 0.03 220) 0%, oklch(0.9 0.04 220) 100%)" }}>
        {/* Godavari river */}
        <path d="M0,55 C15,50 30,60 42,55 C58,49 72,62 100,58 L100,80 L0,80 Z" fill="oklch(0.66 0.11 220)" opacity="0.65" />
        <path d="M0,55 C15,50 30,60 42,55 C58,49 72,62 100,58" stroke="oklch(0.55 0.14 220)" strokeWidth="0.3" fill="none" />
        {/* land shading */}
        <rect x="0" y="0" width="100" height="55" fill="oklch(0.92 0.05 90)" opacity="0.55" />
        {/* roads */}
        <path d="M0,20 L100,25" stroke="oklch(0.6 0.02 80)" strokeWidth="0.6" fill="none" strokeDasharray="1 1" />
        <path d="M25,0 L30,80" stroke="oklch(0.6 0.02 80)" strokeWidth="0.5" fill="none" strokeDasharray="1 1" />
        <path d="M65,0 L60,80" stroke="oklch(0.6 0.02 80)" strokeWidth="0.5" fill="none" strokeDasharray="1 1" />
        {/* labels */}
        <text x="4" y="4" fontSize="2.2" fill="oklch(0.45 0.05 270)" fontFamily="serif">TRIMBAKESHWAR</text>
        <text x="80" y="4" fontSize="2.2" fill="oklch(0.45 0.05 270)" fontFamily="serif">NASHIK ROAD</text>
        <text x="42" y="72" fontSize="2.5" fill="oklch(0.98 0.01 90)" fontFamily="serif" fontStyle="italic">Godavari</text>

        {points.map((f) => {
          const isActive = active === f.id;
          return (
            <g key={f.id}
              onMouseEnter={() => setHover(f.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => onSelect?.(f.id)}
              style={{ cursor: "pointer" }}
            >
              <circle cx={f.x} cy={f.y} r={isActive ? 2.2 : 1.4} fill={typeColor[f.type]} stroke="white" strokeWidth="0.35" />
              {isActive && <circle cx={f.x} cy={f.y} r={3.6} fill={typeColor[f.type]} opacity="0.25" />}
            </g>
          );
        })}
      </svg>
      {activeFacility && (
        <div className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-3 sm:w-72 rounded-xl border bg-card/95 backdrop-blur p-3 shadow-lg">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{t(`type_${activeFacility.type}` as DictKey)}</div>
          <div className="font-display text-lg">{facilityName(activeFacility, lang)}</div>
          {activeFacility.meta && <div className="mt-1 text-sm text-muted-foreground">{activeFacility.meta}</div>}
        </div>
      )}
      {/* legend */}
      <div className="flex flex-wrap gap-2 border-t bg-card px-3 py-2 text-xs">
        {TYPES.map((ty) => (
          <span key={ty} className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: typeColor[ty] }} />
            {t(`type_${ty}` as DictKey)}
          </span>
        ))}
      </div>
    </div>
  );
}
