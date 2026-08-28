import { DOCK_RULES, DOCK_SLOTS, GRID_COLS, GRID_ROWS } from "@/lib/jarvis/dock";
import { useJarvis } from "@/lib/jarvis/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Panel } from "./panel";
import { AppGlyph } from "./glyphs";
import { speakCue } from "@/lib/jarvis/use-voice";
import { isArmed, missingRequired } from "@/lib/jarvis/store";

export function DockPanel() {
  const s = useJarvis();
  const required = DOCK_SLOTS.filter((x) => x.required);
  const placed = required.filter((x) => s.dockChecks[x.id]).length;
  const grid = DOCK_SLOTS.filter((x) => x.zone === "grid");
  const dock = DOCK_SLOTS.filter((x) => x.zone === "dock").sort((a, b) => (a.col ?? 0) - (b.col ?? 0));
  const allRequired = placed === required.length;

  return (
    <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:items-start">
      <Panel kicker="Handset" title="Page 1 — put them here">
        <div className="mx-auto w-full max-w-[280px]">
          <div className="rounded-[2rem] bg-card-2 p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.1)]">
            <div className="rounded-[1.35rem] bg-background px-3 pb-3 pt-2">
              <div className="mb-3 flex items-center justify-between px-1 font-mono text-[10px] text-subtle">
                <span>Carrier</span>
                <span className="tabular-nums">9:41</span>
                <span>100</span>
              </div>
              <div
                className="grid gap-2"
                style={{ gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: GRID_ROWS * GRID_COLS }).map((_, i) => {
                  const row = Math.floor(i / GRID_COLS);
                  const col = i % GRID_COLS;
                  const slot = grid.find((g) => g.row === row && g.col === col);
                  if (!slot) return <div key={i} className="aspect-square" />;
                  const on = s.dockChecks[slot.id];
                  const empty = slot.app === "—";
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => s.toggleDock(slot.id)}
                      className={`flex aspect-square flex-col items-center justify-center gap-1 rounded-lg text-[10px] leading-tight ${
                        empty
                          ? "text-subtle"
                          : on
                            ? "bg-card-2 text-foreground shadow-[0_0_0_1px_rgba(200,204,212,0.35)]"
                            : "bg-card text-muted shadow-[0_0_0_1px_rgba(255,255,255,0.06)]"
                      }`}
                    >
                      {empty ? null : <AppGlyph name={slot.app} className="size-4" />}
                      <span className="max-w-full truncate px-0.5">{slot.app}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 grid grid-cols-5 gap-1.5 rounded-2xl bg-card px-2 py-2 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
                {dock.map((slot) => {
                  const on = s.dockChecks[slot.id];
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => s.toggleDock(slot.id)}
                      className={`flex flex-col items-center gap-1 rounded-lg py-1 text-[10px] ${
                        on ? "text-foreground" : "text-muted"
                      }`}
                    >
                      <span
                        className={`flex size-8 items-center justify-center rounded-lg ${
                          on ? "bg-primary text-primary-foreground" : "bg-card-2"
                        }`}
                      >
                        <AppGlyph name={slot.app} className="size-3.5" />
                      </span>
                      {slot.app}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button size="sm" variant="quiet" onClick={() => s.markAllDock(true)}>
            Mark all placed
          </Button>
          <Button
            size="sm"
            disabled={!allRequired}
            onClick={() => {
              s.confirmDock(true);
              if (missingRequired(s.grants).length === 0) speakCue("armed");
            }}
          >
            Confirm this is my phone
          </Button>
        </div>
        <p className="mt-2 text-xs text-muted">
          {placed}/{required.length} required icons placed.
          {s.dockConfirmed ? " Map confirmed." : " Confirm after the glass matches."}
        </p>
      </Panel>

      <div className="flex flex-col gap-4">
        <Panel
          kicker="Rules"
          title="DD cannot hunt the drawer"
          actions={<Badge tone={s.dockConfirmed ? "ok" : "warn"}>{s.dockConfirmed ? "Confirmed" : "Unconfirmed"}</Badge>}
        >
          <ol className="space-y-2 text-sm leading-relaxed text-muted">
            {DOCK_RULES.map((r) => (
              <li key={r} className="flex gap-2">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                <span>{r}</span>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel kicker="Why this slot" title="Reachability">
          <ul className="space-y-2">
            {DOCK_SLOTS.filter((x) => x.app !== "—").map((slot) => (
              <li key={slot.id} className="rounded-md bg-card-2 px-3 py-2">
                <p className="text-sm font-medium">
                  {slot.app}
                  <span className="ml-2 font-mono text-[11px] uppercase tracking-wider text-subtle">
                    {slot.zone}
                    {slot.row !== undefined ? ` r${slot.row + 1}` : ""}c{(slot.col ?? 0) + 1}
                  </span>
                </p>
                <p className="text-xs leading-relaxed text-muted">{slot.why}</p>
              </li>
            ))}
          </ul>
        </Panel>
        {isArmed(s) ? (
          <p className="text-sm text-ok">Dock and permissions are both green. Dispatch is open.</p>
        ) : null}
      </div>
    </div>
  );
}
