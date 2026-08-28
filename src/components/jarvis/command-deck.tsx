import { useState } from "react";
import { ArrowRight, LoaderCircle, OctagonX, ShieldAlert, Volume2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Panel, Led } from "./panel";
import { council } from "@/lib/jarvis/council";
import { planTask } from "@/lib/jarvis/ai";
import { isArmed, missingRequired, useJarvis } from "@/lib/jarvis/store";
import { speakCue, speakLine } from "@/lib/jarvis/use-voice";

const SUGGEST = [
  "Read unread Messages. Do not send.",
  "Open Calendar and list today.",
  "Take a photo of the job and save it.",
  "Set a 6:30 alarm.",
  "Draft a text — wait for me to send.",
  "Confirm the home screen still matches the dock map.",
];

export function CommandDeck() {
  const s = useJarvis();
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const seats = council(s);
  const armed = isArmed(s);
  const mission = s.missions.find((m) => m.id === s.activeMissionId) ?? s.missions[0];
  const step = mission?.plan?.steps[mission.currentStep];

  async function dispatch(raw?: string) {
    const prompt = (raw ?? draft).trim();
    if (!prompt) return;
    if (!armed) {
      speakCue("blocked");
      toast.error("Council veto — grant required permissions and confirm the dock.");
      s.setView(missingRequired(s.grants).length ? "permissions" : "dock");
      return;
    }
    setBusy(true);
    const id = s.startMission(prompt);
    try {
      const res = await planTask({ data: { prompt, traces: s.traces } });
      s.attachPlan(id, res.plan);
      const plan = res.plan;
      if (plan.followRequired) {
        speakCue("follow");
        toast.message("Follow-along. Stay on the glass.");
      } else {
        speakCue("dispatch");
        toast.message("Dispatched.");
      }
      setDraft("");
    } catch (err) {
      s.attachPlan(id, null, err instanceof Error ? err.message : "Planner failed");
      toast.error("Could not plan that direction.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Panel
        kicker="Council"
        title="Six advocates have to let this through"
        actions={
          <Badge tone={armed ? "ok" : "warn"}>{armed ? "Armed" : "Not armed"}</Badge>
        }
      >
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {seats.map((seat) => (
            <li
              key={seat.id}
              className="flex gap-3 rounded-md bg-card-2 p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]"
            >
              <Led
                on
                tone={seat.ok ? "ok" : seat.blocking ? "danger" : "warn"}
              />
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">{seat.title}</p>
                <p className="text-xs leading-snug text-muted">{seat.role}</p>
                <p className="mt-1 text-xs text-subtle">{seat.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel kicker="Direction" title="Tell DD what to do">
        <label className="sr-only" htmlFor="direction">
          Task direction
        </label>
        <textarea
          id="direction"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) void dispatch();
          }}
          rows={4}
          placeholder="Example: Open Messages, draft a reply to the property manager about the balcony mock-up, then stop and wait for me to send."
          className="w-full resize-y rounded-md bg-background px-3 py-3 text-sm leading-relaxed text-foreground shadow-[0_0_0_1px_rgba(255,255,255,0.08)] placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-ring/60"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <Button onClick={() => void dispatch()} disabled={busy || !draft.trim()}>
            {busy ? <LoaderCircle className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
            Dispatch
          </Button>
          <Button
            variant="ghost"
            disabled={busy || !draft.trim()}
            onClick={() => {
              const next = draft.trim();
              if (!next.toLowerCase().includes("stay with me")) {
                setDraft(`${next}${next.endsWith(".") ? "" : "."} Stay with me — follow-along.`);
              }
              void dispatch(
                `${draft.trim()}${draft.trim().endsWith(".") ? "" : "."} Stay with me — follow-along.`,
              );
            }}
          >
            Force follow-along
          </Button>
        </div>
        <ul className="mt-3 flex flex-wrap gap-2">
          {SUGGEST.map((g) => (
            <li key={g}>
              <button
                type="button"
                onClick={() => setDraft(g)}
                className="min-h-10 rounded-full bg-card-2 px-3 text-left text-xs text-muted shadow-[0_0_0_1px_rgba(255,255,255,0.06)] transition-[background-color,color] duration-150 hover:text-foreground"
              >
                {g}
              </button>
            </li>
          ))}
        </ul>
      </Panel>

      {mission ? (
        <Panel
          kicker="Active"
          title={mission.plan?.title ?? "Planning…"}
          actions={
            <Badge
              tone={
                mission.status === "complete"
                  ? "ok"
                  : mission.status === "control" || mission.status === "blocked"
                    ? "danger"
                    : mission.status === "follow"
                      ? "warn"
                      : "live"
              }
            >
              {mission.status}
            </Badge>
          }
        >
          <p className="text-sm leading-relaxed text-muted">{mission.prompt}</p>
          {mission.plan ? (
            <>
              <p className="mt-2 text-sm text-foreground">{mission.plan.summary}</p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                DD brief
              </p>
              <pre className="mt-1 overflow-x-auto whitespace-pre-wrap rounded-md bg-background p-3 font-mono text-xs leading-relaxed text-muted">
                {mission.plan.ddBrief}
              </pre>
            </>
          ) : null}

          {step && mission.status !== "complete" && mission.status !== "stopped" ? (
            <div className="mt-4 rounded-md bg-card-2 p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                  Step {mission.currentStep + 1} of {mission.plan?.steps.length} · {step.actor === "user" ? "You" : "DD"}
                </p>
                <Button
                  size="icon"
                  variant="quiet"
                  aria-label="Speak this step"
                  onClick={() => void speakLine(step.speak)}
                >
                  <Volume2 className="size-4" />
                </Button>
              </div>
              <h3 className="mt-1 text-sm font-medium">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{step.instruction}</p>
              {step.waitFor ? (
                <p className="mt-2 text-xs text-warn">Wait for: {step.waitFor}</p>
              ) : null}
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  onClick={() => {
                    s.advanceStep(mission.id);
                    const st = useJarvis.getState();
                    const m = st.missions.find((x) => x.id === mission.id);
                    if (m?.status === "complete") speakCue("complete");
                  }}
                >
                  {step.actor === "user" ? "I did this" : "DD did this"}
                </Button>
                <Button
                  variant="danger"
                  onClick={() => {
                    s.raiseControl(
                      mission.id,
                      step.title,
                      mission.plan?.apps[0] ?? "phone",
                    );
                    speakCue("control");
                  }}
                >
                  <ShieldAlert className="size-4" />
                  Stuck — take control
                </Button>
                <Button variant="ghost" onClick={() => s.stopMission(mission.id)}>
                  <OctagonX className="size-4" />
                  Stop
                </Button>
              </div>
            </div>
          ) : null}

          <ol className="mt-4 space-y-1.5">
            {mission.plan?.steps.map((st, i) => (
              <li
                key={st.id}
                className={`flex gap-2 text-sm ${
                  i === mission.currentStep ? "text-foreground" : "text-subtle"
                }`}
              >
                <span className="font-mono text-xs tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  {st.title}
                  <span className="text-subtle"> · {st.actor === "user" ? "you" : "dd"}</span>
                </span>
              </li>
            ))}
          </ol>
        </Panel>
      ) : (
        <Panel kicker="Active" title="No mission">
          <p className="text-sm text-muted">
            Arm the council, then give a direction. Complicated work stays follow-along. If I hit a
            wall, I cue CONTROL. You do that step. You pass it back.
          </p>
        </Panel>
      )}
    </div>
  );
}
