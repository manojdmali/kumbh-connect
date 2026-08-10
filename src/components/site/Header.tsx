import { Link, useRouterState } from "@tanstack/react-router";
import { useT, type Lang } from "@/i18n";
import {
  Menu,
  Home,
  Landmark,
  CalendarDays,
  MapPin,
  Route as RouteIcon,
  Sparkles,
  Bell,
  Bot,
  Ticket,
  Search as SearchIcon,
  HelpCircle,
  Newspaper,
  FileText,
  Building2,
  Smartphone,
  LifeBuoy,
  Siren,
  Languages,
  ChevronRight,
} from "lucide-react";
import { useState, type ComponentType } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import kumbhMark from "@/assets/kumbhdoot-bot.png";

const langs: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "mr", label: "मर" },
  { code: "hi", label: "हि" },
];

type NavItem = { to: string; label: string; icon: ComponentType<{ className?: string }>; tone?: string };

export function Header() {
  const { t, lang, setLang } = useT();
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  const primary: NavItem[] = [
    { to: "/", label: t("nav_home"), icon: Home },
    { to: "/heritage", label: t("nav_heritage"), icon: Landmark },
    { to: "/snan-calendar", label: t("nav_snan"), icon: CalendarDays },
    { to: "/facilities", label: t("nav_facilities"), icon: MapPin },
    { to: "/routes", label: t("nav_routes"), icon: RouteIcon },
    { to: "/kumbhdoot", label: t("nav_kumbhdoot"), icon: Bot, tone: "primary" },
  ];

  const groups: { title: string; items: NavItem[] }[] = [
    {
      title: t("nav_home"),
      items: [
        { to: "/", label: t("nav_home"), icon: Home },
        { to: "/heritage", label: t("nav_heritage"), icon: Landmark },
        { to: "/snan-calendar", label: t("nav_snan"), icon: CalendarDays },
        { to: "/darshan", label: t("nav_darshan"), icon: Sparkles },
      ],
    },
    {
      title: t("nav_facilities"),
      items: [
        { to: "/facilities", label: t("nav_facilities"), icon: MapPin },
        { to: "/routes", label: t("nav_routes"), icon: RouteIcon },
        { to: "/booking", label: t("nav_booking"), icon: Ticket },
        { to: "/lost-found", label: t("nav_lostfound"), icon: LifeBuoy },
      ],
    },
    {
      title: t("nav_alerts"),
      items: [
        { to: "/alerts", label: t("nav_alerts"), icon: Bell },
        { to: "/sos", label: t("nav_sos"), icon: Siren, tone: "danger" },
        { to: "/kumbhdoot", label: t("nav_kumbhdoot"), icon: Bot, tone: "primary" },
      ],
    },
    {
      title: "Info",
      items: [
        { to: "/media", label: t("nav_media"), icon: Newspaper },
        { to: "/notices", label: t("nav_notices"), icon: FileText },
        { to: "/departments", label: t("nav_departments"), icon: Building2 },
        { to: "/faq", label: t("nav_faq"), icon: HelpCircle },
        { to: "/search", label: t("nav_search"), icon: SearchIcon },
        { to: "/mobile", label: t("nav_mobile"), icon: Smartphone },
      ],
    },
  ];

  const isActive = (to: string) => (to === "/" ? path === "/" : path.startsWith(to));

  return (
    <header
      className="sticky top-0 z-30 border-b border-white/10 bg-gradient-to-b from-indigo-night/70 via-indigo-night/40 to-transparent text-primary-foreground backdrop-blur-md supports-[backdrop-filter]:bg-indigo-night/30"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >

      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center gap-3 px-3 sm:px-4">
        <Link to="/" className="flex items-center gap-2 shrink-0 min-w-0">
          <img src={kumbhMark} alt="" width={36} height={36} className="h-9 w-9 rounded-full ring-1 ring-brass/40" />
          <div className="leading-tight min-w-0">
            <div className="font-display text-base sm:text-lg font-semibold tracking-tight truncate">{t("brand")}</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">2027</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="ml-4 hidden lg:flex items-center gap-1 text-sm">
          {primary.map((n) => {
            const Icon = n.icon;
            const active = isActive(n.to);
            return (
              <Link
                key={n.to}
                to={n.to}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 transition-colors ${
                  active
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{n.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <div className="hidden sm:flex items-center rounded-full border border-border bg-card p-0.5 text-xs">
            {langs.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                aria-label={`Language ${l.label}`}
                className={`rounded-full px-2 py-1 transition-colors ${
                  lang === l.code ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <Link
            to="/sos"
            aria-label="Emergency SOS"
            className="inline-flex items-center gap-1.5 rounded-full bg-destructive px-2.5 py-1.5 text-xs font-semibold text-destructive-foreground shadow-sm hover:opacity-90"
          >
            <Siren className="h-4 w-4" />
            <span className="hidden sm:inline">SOS</span>
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-secondary"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[86%] max-w-sm p-0 flex flex-col">
              <SheetHeader className="border-b bg-gradient-to-br from-indigo-night to-indigo-night/90 text-primary-foreground p-4">
                <div className="flex items-center gap-3">
                  <img src={kumbhMark} alt="" className="h-10 w-10 rounded-full ring-1 ring-brass/40" />
                  <div>
                    <SheetTitle className="text-primary-foreground text-base font-display">{t("brand")}</SheetTitle>
                    <div className="text-[11px] uppercase tracking-widest text-brass/90">Simhastha 2027</div>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs">
                  <Languages className="h-4 w-4 opacity-70" />
                  <div className="flex items-center rounded-full bg-white/10 p-0.5">
                    {langs.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => setLang(l.code)}
                        className={`rounded-full px-2.5 py-1 transition-colors ${
                          lang === l.code ? "bg-brass text-indigo-night" : "text-primary-foreground/80"
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto p-3 pb-[calc(env(safe-area-inset-bottom)+16px)]">
                {groups.map((g) => (
                  <div key={g.title} className="mb-4">
                    <div className="px-2 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {g.title}
                    </div>
                    <div className="rounded-xl border border-border bg-card overflow-hidden">
                      {g.items.map((n, i) => {
                        const Icon = n.icon;
                        const active = isActive(n.to);
                        const tone =
                          n.tone === "danger"
                            ? "text-destructive"
                            : n.tone === "primary"
                              ? "text-primary"
                              : "text-foreground";
                        return (
                          <Link
                            key={n.to + i}
                            to={n.to}
                            onClick={() => setOpen(false)}
                            className={`flex items-center gap-3 px-3 py-3 text-sm border-b border-border/60 last:border-b-0 transition-colors ${
                              active ? "bg-secondary" : "hover:bg-secondary/60"
                            }`}
                          >
                            <span
                              className={`grid h-9 w-9 place-items-center rounded-lg bg-secondary ${tone}`}
                            >
                              <Icon className="h-4.5 w-4.5" />
                            </span>
                            <span className="flex-1 font-medium">{n.label}</span>
                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
