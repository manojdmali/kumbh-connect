import { ReactNode } from "react";

export function PhoneFrame({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-[320px] h-[660px] rounded-[42px] bg-indigo-night p-3 shadow-elegant" style={{ boxShadow: "var(--shadow-elegant)" }}>
        <div className="absolute top-2 left-1/2 -translate-x-1/2 h-6 w-32 rounded-full bg-black z-10" />
        <div className="relative h-full w-full overflow-hidden rounded-[32px] bg-background">
          <div className="h-full w-full overflow-y-auto">{children}</div>
        </div>
      </div>
      {label && <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>}
    </div>
  );
}
