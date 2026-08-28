import { ALL_PERMISSIONS, PERMISSION_GROUPS } from "@/lib/jarvis/permissions";
import { missingRequired, useJarvis } from "@/lib/jarvis/store";
import type { PermissionGrant, PermissionRisk } from "@/lib/jarvis/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Panel } from "./panel";
import { speakCue } from "@/lib/jarvis/use-voice";
import { isArmed } from "@/lib/jarvis/store";

const RISK: Record<PermissionRisk, "mute" | "ok" | "warn" | "danger"> = {
  low: "ok",
  medium: "warn",
  high: "danger",
  never: "danger",
};

export function PermissionsPanel() {
  const s = useJarvis();
  const missing = missingRequired(s.grants);
  const allowed = ALL_PERMISSIONS.filter((p) => s.grants[p.id] === "allowed").length;

  function cycle(id: string, neverGrant?: boolean) {
    if (neverGrant) return;
    const cur = s.grants[id] ?? "pending";
    const next: PermissionGrant = cur === "pending" ? "allowed" : cur === "allowed" ? "denied" : "pending";
    s.setGrant(id, next);
  }

  return (
    <div className="flex flex-col gap-4">
      <Panel
        kicker="Allow list"
        title={`${allowed} on · ${missing.length} required still off`}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              onClick={() => {
                s.allowAllRequired();
                if (s.dockConfirmed) speakCue("armed");
              }}
            >
              Allow required
            </Button>
            <Button size="sm" variant="ghost" onClick={() => s.resetGrants()}>
              Reset
            </Button>
          </div>
        }
      >
        <p className="text-sm leading-relaxed text-muted">
          These are the actual Android / OEM / accessibility gates DD needs. Tap a row to cycle
          pending → allowed → denied. Red NEVER items stay denied — passwords, sends, and default
          SMS are not ours. Dispatch stays locked until every required row is allowed and the dock
          is confirmed.
          {isArmed(s) ? " Council is armed." : ""}
        </p>
      </Panel>

      {PERMISSION_GROUPS.map((g) => (
        <Panel key={g.id} kicker={g.id} title={g.title}>
          <p className="mb-3 text-sm leading-relaxed text-muted">{g.blurb}</p>
          <ul className="flex flex-col gap-2">
            {g.items.map((p) => {
              const grant = s.grants[p.id] ?? "pending";
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => cycle(p.id, p.neverGrant)}
                    disabled={p.neverGrant}
                    className="flex w-full flex-col gap-1 rounded-md bg-card-2 p-3 text-left shadow-[0_0_0_1px_rgba(255,255,255,0.06)] transition-[background-color] duration-150 hover:bg-card-2/80 disabled:opacity-80"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{p.name}</span>
                      <Badge tone={grant === "allowed" ? "ok" : grant === "denied" ? "danger" : "mute"}>
                        {p.neverGrant ? "never" : grant}
                      </Badge>
                      {p.required && !p.neverGrant ? <Badge tone="live">required</Badge> : null}
                      <Badge tone={RISK[p.risk]}>{p.risk}</Badge>
                      {p.oem ? <Badge>{p.oem}</Badge> : null}
                    </div>
                    <p className="text-xs leading-relaxed text-muted">{p.why}</p>
                    <p className="font-mono text-[11px] leading-relaxed text-subtle">{p.settingPath}</p>
                  </button>
                </li>
              );
            })}
          </ul>
        </Panel>
      ))}
    </div>
  );
}
