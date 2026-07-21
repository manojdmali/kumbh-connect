import { Link } from "@tanstack/react-router";
import { useT, type Lang } from "@/i18n";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import kumbhMark from "@/assets/kumbhdoot-mark.png";

const langs: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "mr", label: "मर" },
  { code: "hi", label: "हि" },
];

export function Header() {
  const { t, lang, setLang } = useT();
  const [open, setOpen] = useState(false);
  const nav = [
    { to: "/", label: t("nav_home") },
    { to: "/heritage", label: t("nav_heritage") },
    { to: "/snan-calendar", label: t("nav_snan") },
    { to: "/facilities", label: t("nav_facilities") },
    { to: "/routes", label: t("nav_routes") },
    { to: "/alerts", label: t("nav_alerts") },
    { to: "/kumbhdoot", label: t("nav_kumbhdoot") },
  ];
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img src={kumbhMark} alt="" width={36} height={36} className="rounded-full ring-1 ring-brass/40" />
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold tracking-tight">{t("brand")}</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">2027</div>
          </div>
        </Link>
        <nav className="ml-6 hidden lg:flex items-center gap-1 text-sm">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground [&.active]:text-foreground [&.active]:bg-secondary"
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden sm:flex items-center rounded-full border border-border bg-card p-0.5 text-xs">
            {langs.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`rounded-full px-2.5 py-1 transition-colors ${lang === l.code ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {l.label}
              </button>
            ))}
          </div>
          <Link
            to="/sos"
            className="hidden sm:inline-flex items-center rounded-full bg-destructive px-3 py-1.5 text-xs font-semibold text-destructive-foreground shadow-sm hover:opacity-90"
          >
            SOS
          </Link>
          <button
            className="lg:hidden inline-flex items-center justify-center rounded-md p-2 hover:bg-secondary"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t bg-background">
          <div className="mx-auto max-w-7xl grid grid-cols-2 gap-1 p-3 text-sm">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 hover:bg-secondary">
                {n.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
