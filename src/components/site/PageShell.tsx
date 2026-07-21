import { Header } from "./Header";
import { Footer } from "./Footer";
import { A11yFab } from "./A11yFab";
import { MobileTabBar } from "./MobileTabBar";
import { ReactNode } from "react";

export function PageShell({ children, wide = false }: { children: ReactNode; wide?: boolean; hideChatFab?: boolean }) {
  return (
    <div className="min-h-screen pb-16 lg:pb-0">
      <Header />
      <main className={wide ? "" : "mx-auto max-w-7xl px-4 py-8 sm:py-14"}>{children}</main>
      <Footer />
      <A11yFab />
      <MobileTabBar />
    </div>
  );
}
