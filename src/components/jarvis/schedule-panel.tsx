import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Panel } from "./panel";
import { planTask } from "@/lib/jarvis/ai";
import { isArmed, useJarvis } from "@/lib/jarvis/store";
import type { Cadence } from "@/lib/jarvis/types";
import { speakCue } from "@/lib/jarvis/use-voice";
import { toast } from "sonner";

export function SchedulePanel() {
  const s = useJarvis();
  const [name, setName] = useState("");
  const [prompt, setPrompt] = useState("");
  const [time, setTime] = useState("07:00");
  const [cadence, setCadence] = useState<Cadence>("daily");

  async function runNow(id: string) {
    const job = s.jobs.find((j) => j.id === id);
    if (!job) return;
    if (!isArmed(s)) {
      speakCue("blocked");
      toast.error("Arm permissions and dock first.");
      return;
    }
    s.markJobRun(id);
    const mid = s.startMission(`[schedule] ${job.prompt}`);
    const res = await planTask({ data: { prompt: job.prompt, traces: s.traces } });
    s.attachPlan(mid, res.plan);
    speakCue(res.plan.followRequired ? "follow" : "dispatch");
    s.setView("command");
    toast.message(`Fired ${job.name}`);
  }

  return (
    <div className="flex flex-col gap-4">
      <Panel kicker="Standing orders" title="Grok runs the clock. DD is the hands.">
        <p className="text-sm leading-relaxed text-muted">
          Morning sweep is already a live Grok automation at 7:00 America/Chicago — it checks DD,
          reads the home screen, and stops on secrets or sends. Jobs below also fire in this deck
          while it is open. Use Run now to drill one.
        </p>
      </Panel>

      <ul className="flex flex-col gap-2">
        {s.jobs.map((job) => (
          <li key={job.id} className="rounded-xl bg-card p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-sm font-medium">{job.name}</p>
                <p className="font-mono text-xs tabular-nums text-subtle">
                  {job.cadence} · {job.time}
                  {job.automationId ? " · live automation" : ""}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone={job.enabled ? "ok" : "mute"}>{job.enabled ? "on" : "off"}</Badge>
                <Button size="sm" variant="quiet" onClick={() => s.toggleJob(job.id)}>
                  {job.enabled ? "Pause" : "Resume"}
                </Button>
                <Button size="sm" onClick={() => void runNow(job.id)}>
                  Run now
                </Button>
              </div>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{job.prompt}</p>
            {job.note ? <p className="mt-1 text-xs text-subtle">{job.note}</p> : null}
            {job.lastRunAt ? (
              <p className="mt-1 font-mono text-[11px] text-subtle">
                Last in-deck run {new Date(job.lastRunAt).toLocaleString()}
              </p>
            ) : null}
          </li>
        ))}
      </ul>

      <Panel kicker="New order" title="Add a timed job">
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim() || !prompt.trim()) return;
            s.addJob({
              name: name.trim(),
              prompt: prompt.trim(),
              cadence,
              time,
              enabled: true,
            });
            setName("");
            setPrompt("");
            toast.message("Standing order saved.");
          }}
        >
          <label className="text-xs text-muted" htmlFor="job-name">
            Name
          </label>
          <input
            id="job-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="min-h-11 rounded-md bg-background px-3 text-sm shadow-[0_0_0_1px_rgba(255,255,255,0.08)] focus:outline-none focus:ring-2 focus:ring-ring/60"
          />
          <label className="text-xs text-muted" htmlFor="job-prompt">
            Direction for DD
          </label>
          <textarea
            id="job-prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
            className="rounded-md bg-background px-3 py-2 text-sm shadow-[0_0_0_1px_rgba(255,255,255,0.08)] focus:outline-none focus:ring-2 focus:ring-ring/60"
          />
          <div className="flex flex-wrap gap-2">
            <label className="text-xs text-muted" htmlFor="job-time">
              Time
              <input
                id="job-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="mt-1 block min-h-11 rounded-md bg-background px-3 text-sm shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
              />
            </label>
            <label className="text-xs text-muted" htmlFor="job-cadence">
              Cadence
              <select
                id="job-cadence"
                value={cadence}
                onChange={(e) => setCadence(e.target.value as Cadence)}
                className="mt-1 block min-h-11 rounded-md bg-background px-3 text-sm shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
              >
                <option value="daily">Daily</option>
                <option value="weekdays">Weekdays</option>
                <option value="hourly">Hourly</option>
                <option value="once">Once</option>
              </select>
            </label>
          </div>
          <Button type="submit">Save order</Button>
        </form>
      </Panel>
    </div>
  );
}
