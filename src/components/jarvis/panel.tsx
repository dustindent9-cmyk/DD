import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Panel({
  title,
  kicker,
  actions,
  children,
  className,
}: {
  title: string;
  kicker?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-xl bg-card p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]",
        className,
      )}
    >
      <header className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          {kicker ? (
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">{kicker}</p>
          ) : null}
          <h2 className="text-base font-medium leading-snug text-foreground">{title}</h2>
        </div>
        {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
      </header>
      {children}
    </section>
  );
}

export function Led({ on, tone = "live" }: { on: boolean; tone?: "live" | "danger" | "ok" | "warn" }) {
  const color =
    tone === "danger" ? "bg-danger" : tone === "ok" ? "bg-ok" : tone === "warn" ? "bg-warn" : "bg-primary";
  return (
    <span
      className={`inline-block size-1.5 rounded-full ${color} ${on ? "led" : "opacity-30"}`}
      aria-hidden
    />
  );
}
