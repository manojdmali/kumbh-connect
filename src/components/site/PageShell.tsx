import { Header } from "./Header";
import { Footer } from "./Footer";
import { A11yFab } from "./A11yFab";
import { KumbhDootFab } from "./KumbhDootFab";
import { ReactNode } from "react";

export function PageShell({ children, wide = false, hideChatFab = false }: { children: ReactNode; wide?: boolean; hideChatFab?: boolean }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main className={wide ? "" : "mx-auto max-w-7xl px-4 py-10 sm:py-14"}>{children}</main>
      <Footer />
      <A11yFab />
      {!hideChatFab && <KumbhDootFab />}
    </div>
  );
}
