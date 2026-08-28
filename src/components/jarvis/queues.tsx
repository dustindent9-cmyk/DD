import { useState } from "react";
import { Hand, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Panel } from "./panel";
import { openControl, openPassback, useJarvis } from "@/lib/jarvis/store";
import { speakCue, speakLine } from "@/lib/jarvis/use-voice";

const LEARN_CHIPS = [
  "I typed the password",
  "I solved the CAPTCHA",
  "I tapped Send",
  "I tapped Pay",
  "I dismissed a system dialog",
  "I switched accounts",
  "I granted a one-time permission",
];

export function Queues() {
  const s = useJarvis();
  const control = openControl(s.handoffs);
  const passback = openPassback(s.handoffs);
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Panel
        kicker="Queue A"
        title="Control — you take the phone"
        actions={<Badge tone={control.length ? "danger" : "mute"}>{control.length} open</Badge>}
      >
        <p className="mb-3 text-sm leading-relaxed text-muted">
          Raised when DD hits a wall other apps stop at: secrets, CAPTCHA, send, pay, unknown UI. You
          do the step. I watch and learn the path — not the secret.
        </p>
        {control.length === 0 ? (
          <p className="text-sm text-subtle">Clear. No one is waiting on your hands.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {control.map((h) => (
              <li key={h.id} className="rounded-md bg-card-2 p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-danger">
                  Control needed
                </p>
                <p className="mt-1 text-sm font-medium">{h.reason}</p>
                <p className="text-xs text-muted">Screen: {h.screen}</p>
                {h.status === "open" ? (
                  <Button
                    className="mt-3"
                    variant="danger"
                    onClick={() => {
                      s.takeHands(h.id);
                      speakCue("control");
                    }}
                  >
                    <Hand className="size-4" />I have the phone
                  </Button>
                ) : (
                  <div className="mt-3 space-y-2">
                    <label className="text-xs text-muted" htmlFor={`learn-${h.id}`}>
                      What did you do? (the path, not the PIN)
                    </label>
                    <textarea
                      id={`learn-${h.id}`}
                      value={notes[h.id] ?? ""}
                      onChange={(e) => setNotes((n) => ({ ...n, [h.id]: e.target.value }))}
                      rows={2}
                      className="w-full rounded-md bg-background px-3 py-2 text-sm shadow-[0_0_0_1px_rgba(255,255,255,0.08)] focus:outline-none focus:ring-2 focus:ring-ring/60"
                    />
                    <div className="flex flex-wrap gap-1.5">
                      {LEARN_CHIPS.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setNotes((n) => ({ ...n, [h.id]: c }))}
                          className="min-h-9 rounded-full bg-background px-2.5 text-xs text-muted shadow-[0_0_0_1px_rgba(255,255,255,0.06)]"
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                    <Button
                      variant="ok"
                      onClick={() => {
                        const learned = (notes[h.id] ?? "").trim() || "Cleared the stuck sheet";
                        s.passBack(h.id, learned);
                        speakCue("passback");
                      }}
                    >
                      <Undo2 className="size-4" />
                      Pass back
                    </Button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Panel
        kicker="Queue B"
        title="Pass back — DD finishes"
        actions={<Badge tone={passback.length ? "ok" : "mute"}>{passback.length} open</Badge>}
      >
        <p className="mb-3 text-sm leading-relaxed text-muted">
          After you clear the wall, pass the glass back. I resume from the next step and store what
          you taught me for the next time that screen appears.
        </p>
        {passback.length === 0 ? (
          <p className="text-sm text-subtle">Nothing to resume.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {passback.map((h) => (
              <li key={h.id} className="rounded-md bg-card-2 p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ok">Pass back</p>
                <p className="mt-1 text-sm font-medium">{h.reason}</p>
                {h.learned ? <p className="text-xs text-muted">Learned: {h.learned}</p> : null}
                <Button
                  className="mt-3"
                  variant="ok"
                  onClick={() => {
                    s.resolveHandoff(h.id);
                    speakCue("dispatch");
                    void speakLine("Resuming from where you left it.");
                  }}
                >
                  Resume DD
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      {s.traces.length > 0 ? (
        <Panel kicker="Memory" title="Paths you taught" className="lg:col-span-2">
          <ul className="space-y-2">
            {s.traces.map((t) => (
              <li key={t.id} className="flex flex-col gap-0.5 rounded-md bg-card-2 px-3 py-2 text-sm">
                <span className="font-medium">{t.app}</span>
                <span className="text-muted">{t.situation}</span>
                <span className="text-subtle">{t.userAction}</span>
              </li>
            ))}
          </ul>
        </Panel>
      ) : null}
    </div>
  );
}
