import { ALL_PERMISSIONS } from "./permissions";
import { missingRequired, openControl, type JarvisState } from "./store";

export type Seat = {
  id: string;
  title: string;
  role: string;
  ok: boolean;
  blocking: boolean;
  detail: string;
};

export function council(s: JarvisState): Seat[] {
  const missing = missingRequired(s.grants);
  const neverAllowed = ALL_PERMISSIONS.filter(
    (p) => p.neverGrant && s.grants[p.id] === "allowed",
  );
  const controls = openControl(s.handoffs);
  return [
    {
      id: "marshal",
      title: "Dock marshal",
      role: "Apps where the operator can reach them",
      ok: s.dockConfirmed,
      blocking: true,
      detail: s.dockConfirmed
        ? "Page-1 map confirmed."
        : "Confirm the home-screen map before dispatch.",
    },
    {
      id: "counsel",
      title: "Permission counsel",
      role: "Required grants only — never secrets",
      ok: missing.length === 0,
      blocking: true,
      detail:
        missing.length === 0
          ? "Required set is on."
          : `${missing.length} required still off.`,
    },
    {
      id: "hands",
      title: "Hands protocol",
      role: "Passwords, sends, pays stay on your glass",
      ok: neverAllowed.length === 0,
      blocking: true,
      detail:
        neverAllowed.length === 0
          ? "Confirm-on-phone rules intact."
          : "A never-grant was flipped on. Turn it back.",
    },
    {
      id: "voice",
      title: "Voice",
      role: "Grok Leo speaks every cue",
      ok: s.voiceOn,
      blocking: false,
      detail: s.voiceOn ? "Grok voice live." : "Muted — cues are visual only.",
    },
    {
      id: "link",
      title: "Link watch",
      role: "DD running on the handset",
      ok: s.linkOnline,
      blocking: false,
      detail: s.linkOnline
        ? "Phone link marked live."
        : "Link dark. Start DD and leave it on.",
    },
    {
      id: "bosun",
      title: "Queue bosun",
      role: "Nobody leaves a stuck step hanging",
      ok: controls.length === 0,
      blocking: false,
      detail:
        controls.length === 0
          ? "No open control cues."
          : `${controls.length} control cue${controls.length === 1 ? "" : "s"} waiting on you.`,
    },
  ];
}
