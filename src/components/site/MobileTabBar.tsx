import { Link, useRouterState } from "@tanstack/react-router";
import { Home, CalendarDays, MapPin, Bot, Siren } from "lucide-react";
import { useT } from "@/i18n";
import { openKumbhDoot } from "./KumbhDootFab";

export function MobileTabBar() {
  const { t } = useT();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const tabs = [
    { to: "/", label: t("nav_home"), icon: Home, exact: true },
    { to: "/snan-calendar", label: t("nav_snan"), icon: CalendarDays },
    { to: "#kumbhdoot", label: "KumbhDoot", icon: Bot, primary: true, action: "chat" as const },
    { to: "/facilities", label: t("nav_facilities"), icon: MapPin },
    { to: "/sos", label: t("nav_sos"), icon: Siren, danger: true },
  ];

  const isActive = (to: string, exact?: boolean) => (exact ? path === to : path === to || path.startsWith(to + "/"));

  return (
    <nav
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Primary mobile navigation"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = isActive(tab.to, tab.exact);
          const tone = tab.danger
            ? active ? "text-destructive" : "text-destructive/80"
            : tab.primary
              ? "text-primary"
              : active ? "text-foreground" : "text-muted-foreground";
          return (
            <li key={tab.to}>
              {tab.action === "chat" ? (
                <button
                  type="button"
                  onClick={openKumbhDoot}
                  aria-label="Open KumbhDoot assistant"
                  className={`w-full flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 text-[10px] font-medium ${tone}`}
                >
                  <span className="-mt-5 grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-primary to-saffron text-primary-foreground shadow-lg ring-4 ring-background">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="truncate max-w-[64px] mt-0.5">{tab.label}</span>
                </button>
              ) : (
                <Link
                  to={tab.to}
                  className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 text-[10px] font-medium ${tone}`}
                >
                  <Icon className={`h-5 w-5 ${active ? "" : "opacity-80"}`} />
                  <span className="truncate max-w-[64px]">{tab.label}</span>
                </Link>
              )}
            </li>

          );
        })}
      </ul>
    </nav>
  );
}
