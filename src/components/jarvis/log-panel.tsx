import { Badge } from "@/components/ui/badge";
import { Panel } from "./panel";
import { useJarvis } from "@/lib/jarvis/store";

export function LogPanel() {
  const missions = useJarvis((s) => s.missions);

  if (missions.length === 0) {
    return (
      <Panel kicker="Log" title="No missions yet">
        <p className="text-sm text-muted">Dispatched work lands here with the full step log.</p>
      </Panel>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {missions.map((m) => (
        <Panel
          key={m.id}
          kicker={new Date(m.createdAt).toLocaleString()}
          title={m.plan?.title ?? m.prompt.slice(0, 60)}
          actions={
            <Badge
              tone={
                m.status === "complete" ? "ok" : m.status === "blocked" || m.status === "control" ? "danger" : "live"
              }
            >
              {m.status}
            </Badge>
          }
        >
          <p className="text-sm text-muted">{m.prompt}</p>
          <ol className="mt-3 space-y-1">
            {m.log.map((line, i) => (
              <li key={`${line.t}-${i}`} className="font-mono text-xs text-subtle">
                <span className="tabular-nums text-muted">
                  {new Date(line.t).toLocaleTimeString()}
                </span>{" "}
                {line.text}
              </li>
            ))}
          </ol>
        </Panel>
      ))}
    </div>
  );
}
