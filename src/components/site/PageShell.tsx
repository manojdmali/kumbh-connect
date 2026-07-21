import { Header } from "./Header";
import { Footer } from "./Footer";
import { A11yFab } from "./A11yFab";
import { ReactNode } from "react";

// KumbhDootFab is mounted globally in __root.tsx so it appears on every page.
// The `hideChatFab` prop is kept for API compatibility but no longer needed here.
export function PageShell({ children, wide = false }: { children: ReactNode; wide?: boolean; hideChatFab?: boolean }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main className={wide ? "" : "mx-auto max-w-7xl px-4 py-10 sm:py-14"}>{children}</main>
      <Footer />
      <A11yFab />
    </div>
  );
}
