import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { useState } from "react";
import { UserCog, Eye, PenLine, Building2, Shield, Check, X } from "lucide-react";

export const Route = createFileRoute("/admin/roles")({
  head: () => ({ meta: [{ title: "Admin CMS · Role-Based View" }, { name: "description", content: "Role-based visibility of CMS actions." }, { name: "robots", content: "noindex" }]}),
  component: Roles,
});

type Role = "admin" | "editor" | "officer" | "viewer";
const roleMeta: Record<Role, { label: string; icon: typeof Shield; desc: string }> = {
  admin: { label: "Super Admin", icon: Shield, desc: "Full control — approve, publish, delete, manage users" },
  editor: { label: "Editor", icon: PenLine, desc: "Draft & edit, submit for approval" },
  officer: { label: "Dept. Officer", icon: Building2, desc: "Manage own department's notices & alerts only" },
  viewer: { label: "Viewer", icon: Eye, desc: "Read-only access to dashboards & logs" },
};

const permissions = [
  { key: "Create notice", admin: true, editor: true, officer: true, viewer: false },
  { key: "Approve for publish", admin: true, editor: false, officer: false, viewer: false },
  { key: "Publish live alert", admin: true, editor: false, officer: true, viewer: false },
  { key: "Delete published item", admin: true, editor: false, officer: false, viewer: false },
  { key: "Manage users & roles", admin: true, editor: false, officer: false, viewer: false },
  { key: "Export MIS reports", admin: true, editor: true, officer: true, viewer: true },
  { key: "Read audit logs", admin: true, editor: false, officer: false, viewer: true },
];

const users = [
  { name: "Anjali Kulkarni", role: "admin" as Role, dept: "NMC HQ" },
  { name: "Rohit Bhat", role: "editor" as Role, dept: "Communications" },
  { name: "Dr. Prashant Salunkhe", role: "officer" as Role, dept: "Public Health" },
  { name: "IPS Mrunal Deshpande", role: "officer" as Role, dept: "Police" },
  { name: "Vinod Rao", role: "viewer" as Role, dept: "Audit" },
];

function Roles() {
  const [role, setRole] = useState<Role>("admin");
  return (
    <PageShell wide>
      <div className="mx-auto max-w-[1200px] px-4 py-10">
        <header className="mb-8">
          <div className="text-xs uppercase tracking-widest text-accent">Admin CMS · Role-Based View</div>
          <h1 className="mt-2 font-display text-4xl">See the CMS as your team sees it.</h1>
        </header>
        <div className="mb-6 flex flex-wrap gap-2">
          {(Object.keys(roleMeta) as Role[]).map((r) => {
            const M = roleMeta[r];
            return (
              <button key={r} onClick={() => setRole(r)} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm ${role === r ? "bg-primary text-primary-foreground" : "bg-card"}`}>
                <M.icon className="h-4 w-4" /> {M.label}
              </button>
            );
          })}
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <section className="rounded-2xl border bg-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <UserCog className="h-5 w-5 text-accent" />
              <h3 className="font-display text-xl">Permission matrix</h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b"><th className="py-2 text-left font-medium">Action</th>{(Object.keys(roleMeta) as Role[]).map((r) => <th key={r} className={`py-2 text-center font-medium ${role === r ? "text-accent" : "text-muted-foreground"}`}>{roleMeta[r].label.split(" ")[0]}</th>)}</tr>
              </thead>
              <tbody>
                {permissions.map((p) => (
                  <tr key={p.key} className="border-b last:border-0">
                    <td className="py-2.5">{p.key}</td>
                    {(["admin", "editor", "officer", "viewer"] as Role[]).map((r) => (
                      <td key={r} className={`py-2.5 text-center ${role === r ? "bg-accent/5" : ""}`}>{p[r] ? <Check className="mx-auto h-4 w-4 text-emerald-600" /> : <X className="mx-auto h-4 w-4 text-muted-foreground/40" />}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <section className="rounded-2xl border bg-card p-6">
            <h3 className="font-display text-xl">Team members</h3>
            <ul className="mt-4 divide-y">
              {users.map((u) => {
                const M = roleMeta[u.role];
                return (
                  <li key={u.name} className="flex items-center gap-3 py-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-semibold">{u.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}</div>
                    <div className="flex-1"><div className="font-medium">{u.name}</div><div className="text-xs text-muted-foreground">{u.dept}</div></div>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs ${u.role === role ? "bg-accent text-accent-foreground" : "bg-secondary"}`}><M.icon className="h-3 w-3" />{M.label}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
        <p className="mt-6 rounded-lg bg-secondary/60 p-4 text-sm text-muted-foreground">Currently viewing as <b>{roleMeta[role].label}</b> — {roleMeta[role].desc}.</p>
      </div>
    </PageShell>
  );
}
