import { useEffect, useState } from "react";
import {
  CalendarClock,
  LayoutGrid,
  Radio,
  ScrollText,
  Shield,
  Terminal,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Toaster, toast } from "sonner";
import { CommandDeck } from "./command-deck";
import { Queues } from "./queues";
import { PermissionsPanel } from "./permissions-panel";
import { DockPanel } from "./dock-panel";
import { SchedulePanel } from "./schedule-panel";
import { LogPanel } from "./log-panel";
import { Badge } from "@/components/ui/badge";
import { Led } from "./panel";
import { GROK_VOICES } from "@/lib/jarvis/cues";
import { council } from "@/lib/jarvis/council";
import { isArmed, openControl, openPassback, useJarvis } from "@/lib/jarvis/store";
import type { ViewId } from "@/lib/jarvis/types";
import { planTask } from "@/lib/jarvis/ai";
import { speakCue } from "@/lib/jarvis/use-voice";
import { cn } from "@/lib/utils";

const NAV: { id: ViewId; label: string; icon: typeof Terminal }[] = [
  { id: "command", label: "Command", icon: Terminal },
  { id: "queues", label: "Queues", icon: Radio },
  { id: "schedule", label: "Schedule", icon: CalendarClock },
  { id: "permissions", label: "Perms", icon: Shield },
  { id: "dock", label: "Dock", icon: LayoutGrid },
  { id: "log", label: "Log", icon: ScrollText },
];

function Clock() {
  const [t, setT] = useState<Date | null>(null);
  useEffect(() => {
    setT(new Date());
    const id = setInterval(() => setT(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  if (!t) {
    return <span className="font-mono text-xs tabular-nums text-muted">--:--:--</span>;
  }
  return (
    <time className="font-mono text-xs tabular-nums text-muted" dateTime={t.toISOString()}>
      {t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
    </time>
  );
}

function shouldFire(
  cadence: string,
  time: string,
  lastRunAt: number | undefined,
  now: Date,
) {
  if (lastRunAt && now.getTime() - lastRunAt < 90_000) return false;
  if (cadence === "hourly") {
    return now.getMinutes() === 0 && (!lastRunAt || now.getTime() - lastRunAt > 45 * 60_000);
  }
  const [hh, mm] = time.split(":").map(Number);
  if (now.getHours() !== hh || now.getMinutes() !== mm) return false;
  if (cadence === "weekdays" && (now.getDay() === 0 || now.getDay() === 6)) return false;
  if (cadence === "once" && lastRunAt) return false;
  return true;
}

export function JarvisShell() {
  const s = useJarvis();
  const [greeted, setGreeted] = useState(false);
  const armed = isArmed(s);
  const controls = openControl(s.handoffs);
  const passbacks = openPassback(s.handoffs);
  const seats = council(s);
  const blockers = seats.filter((x) => x.blocking && !x.ok);

  useEffect(() => {
    void Promise.resolve(useJarvis.persist.rehydrate()).then(() =>
      useJarvis.getState().setHydrated(),
    );
  }, []);

  useEffect(() => {
    if (!s.hydrated || greeted) return;
    setGreeted(true);
    speakCue(s.linkOnline ? "online" : "offline");
  }, [s.hydrated, s.linkOnline, greeted]);

  useEffect(() => {
    const id = setInterval(() => {
      const st = useJarvis.getState();
      if (!isArmed(st)) return;
      const now = new Date();
      for (const job of st.jobs) {
        if (!job.enabled) continue;
        if (!shouldFire(job.cadence, job.time, job.lastRunAt, now)) continue;
        st.markJobRun(job.id);
        const mid = st.startMission(`[schedule] ${job.prompt}`);
        void planTask({ data: { prompt: job.prompt, traces: st.traces } }).then((res) => {
          st.attachPlan(mid, res.plan);
          speakCue(res.plan.followRequired ? "follow" : "dispatch");
          toast.message(`Standing order: ${job.name}`);
        });
      }
    }, 15000);
    return () => clearInterval(id);
  }, []);

  const view = s.view;

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <Toaster theme="dark" position="bottom-right" />
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 px-4 py-3 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-md bg-card shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
              <Radio className="size-4 text-primary" strokeWidth={1.6} />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-subtle">Grok voice · DD</p>
              <h1 className="truncate text-lg font-medium leading-tight tracking-tight">Jarvis</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock />
            <Badge tone={armed ? "ok" : "warn"}>{armed ? "Armed" : "Hold"}</Badge>
            <button
              type="button"
              onClick={() => {
                const next = !s.linkOnline;
                s.setLinkOnline(next);
                speakCue(next ? "online" : "offline");
              }}
              className="hidden min-h-10 items-center gap-2 rounded-full bg-card px-3 text-xs text-muted shadow-[0_0_0_1px_rgba(255,255,255,0.08)] sm:inline-flex"
            >
              <Led on={s.linkOnline} tone={s.linkOnline ? "ok" : "danger"} />
              {s.linkOnline ? "Link live" : "Link dark"}
            </button>
            <button
              type="button"
              aria-label={s.voiceOn ? "Mute Grok voice" : "Unmute Grok voice"}
              onClick={() => s.setVoiceOn(!s.voiceOn)}
              className="inline-flex size-11 items-center justify-center rounded-md bg-card shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
            >
              {s.voiceOn ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
            </button>
          </div>
        </div>
      </header>

      {controls.length > 0 ? (
        <div className="border-b border-danger/40 bg-danger/10 px-4 py-2">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <p className="text-sm text-foreground">
              <Led on tone="danger" /> Control needed — take the phone, then pass it back.
            </p>
            <button
              type="button"
              onClick={() => s.setView("queues")}
              className="min-h-10 text-sm text-danger underline-offset-2 hover:underline"
            >
              Open queues
            </button>
          </div>
        </div>
      ) : null}

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col md:grid md:grid-cols-[200px_minmax(0,1fr)]">
        <nav
          aria-label="Deck"
          className="hidden flex-col gap-1 border-r border-border p-3 md:flex"
        >
          {NAV.map((n) => {
            const Icon = n.icon;
            const badge =
              n.id === "queues" && (controls.length || passbacks.length)
                ? controls.length + passbacks.length
                : 0;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => s.setView(n.id)}
                className={cn(
                  "flex min-h-11 items-center gap-2 rounded-md px-3 text-sm transition-[background-color,color] duration-150",
                  view === n.id ? "bg-card text-foreground" : "text-muted hover:text-foreground",
                )}
              >
                <Icon className="size-4" strokeWidth={1.6} />
                {n.label}
                {badge ? (
                  <span className="ml-auto font-mono text-[11px] text-danger">{badge}</span>
                ) : null}
              </button>
            );
          })}
          <div className="mt-auto space-y-2 px-1 pt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">Voice</p>
            <select
              aria-label="Grok voice"
              value={s.voiceId}
              onChange={(e) => s.setVoiceId(e.target.value)}
              className="min-h-11 w-full rounded-md bg-card px-2 text-sm shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
            >
              {GROK_VOICES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                const next = !s.linkOnline;
                s.setLinkOnline(next);
                speakCue(next ? "online" : "offline");
              }}
              className="flex min-h-11 w-full items-center gap-2 rounded-md px-2 text-left text-sm text-muted"
            >
              <Led on={s.linkOnline} tone={s.linkOnline ? "ok" : "danger"} />
              {s.linkOnline ? "Mark link dark" : "Mark DD running"}
            </button>
          </div>
        </nav>

        <main className="flex-1 px-4 py-4 pb-28 md:pb-6">
          <div className="jarvis-enter">
            {blockers.length > 0 && view === "command" ? (
              <p className="mb-4 text-sm text-warn">
                {blockers.map((b) => b.title).join(" · ")} still veto dispatch.
              </p>
            ) : null}
            {view === "command" ? <CommandDeck /> : null}
            {view === "queues" ? <Queues /> : null}
            {view === "schedule" ? <SchedulePanel /> : null}
            {view === "permissions" ? <PermissionsPanel /> : null}
            {view === "dock" ? <DockPanel /> : null}
            {view === "log" ? <LogPanel /> : null}
          </div>
        </main>
      </div>

      <nav
        aria-label="Deck mobile"
        className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background/95 px-1 pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-1 md:hidden"
      >
        <ul className="grid grid-cols-6">
          {NAV.map((n) => {
            const Icon = n.icon;
            return (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => s.setView(n.id)}
                  className={cn(
                    "flex min-h-12 w-full flex-col items-center justify-center gap-0.5 text-[10px]",
                    view === n.id ? "text-foreground" : "text-subtle",
                  )}
                >
                  <Icon className="size-4" strokeWidth={1.6} />
                  {n.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
