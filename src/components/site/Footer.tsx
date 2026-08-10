import { Link } from "@tanstack/react-router";
import { useT } from "@/i18n";

export function Footer() {
  const { t } = useT();
  const cols = [
    { title: t("nav_snan"), links: [["/snan-calendar", t("nav_snan")], ["/heritage", t("nav_heritage")], ["/darshan", t("nav_darshan")]] },
    { title: t("nav_facilities"), links: [["/facilities", t("nav_facilities")], ["/routes", t("nav_routes")], ["/booking", t("nav_booking")]] },
    { title: t("nav_alerts"), links: [["/alerts", t("nav_alerts")], ["/lost-found", t("nav_lostfound")], ["/sos", t("nav_sos")]] },
    { title: t("nav_departments"), links: [["/media", t("nav_media")], ["/notices", t("nav_notices")], ["/departments", t("nav_departments")], ["/faq", t("nav_faq")]] },
  ] as const;
  return (
    <footer className="mt-24 border-t bg-indigo-night text-primary-foreground">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 sm:grid-cols-4">
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-brass">{c.title}</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              {c.links.map(([href, label]) => (
                <li key={href}><Link to={href} className="hover:text-brass">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-2 px-4 py-5 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <div>© 2027 {t("footer_rights")}</div>
          <div className="flex gap-4">
            <Link to="/admin/cms" className="hover:text-brass">Admin</Link>
            <Link to="/mobile" className="hover:text-brass">{t("nav_mobile")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
