import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  Cadence,
  Handoff,
  LearnTrace,
  Mission,
  PermissionGrant,
  ScheduleJob,
  TaskPlan,
  ViewId,
} from "./types";
import { ALL_PERMISSIONS, NEVER_GRANT_IDS, REQUIRED_PERMISSION_IDS } from "./permissions";
import { DOCK_SLOTS } from "./dock";

function nid() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function defaultGrants(): Record<string, PermissionGrant> {
  const g: Record<string, PermissionGrant> = {};
  for (const p of ALL_PERMISSIONS) {
    g[p.id] = p.neverGrant ? "denied" : "pending";
  }
  return g;
}

function defaultDock(): Record<string, boolean> {
  const d: Record<string, boolean> = {};
  for (const s of DOCK_SLOTS) d[s.id] = false;
  return d;
}

const SEED_JOBS: ScheduleJob[] = [
  {
    id: "job-morning",
    name: "Morning sweep",
    prompt:
      "Check DD status. If online, observe the home screen and confirm the dock map. Report badge counts you can see without opening private content. Do not send, pay, or type passwords.",
    cadence: "daily",
    time: "07:00",
    enabled: true,
    automationId: "5d22f1d7-da33-4f26-b409-3c37c03d5073",
    note: "Live Grok automation — 7:00 America/Chicago",
  },
  {
    id: "job-messages",
    name: "Unread Messages pass",
    prompt:
      "Open Messages. Count unread threads. Do not open banking or 2FA texts. Draft nothing. Report names and recency only.",
    cadence: "weekdays",
    time: "17:30",
    enabled: false,
    note: "Arm after the dock is confirmed",
  },
];

export type JarvisState = {
  hydrated: boolean;
  view: ViewId;
  voiceOn: boolean;
  voiceId: string;
  linkOnline: boolean;
  grants: Record<string, PermissionGrant>;
  dockChecks: Record<string, boolean>;
  dockConfirmed: boolean;
  missions: Mission[];
  activeMissionId: string | null;
  handoffs: Handoff[];
  jobs: ScheduleJob[];
  traces: LearnTrace[];
  setHydrated: () => void;
  setView: (v: ViewId) => void;
  setVoiceOn: (on: boolean) => void;
  setVoiceId: (id: string) => void;
  setLinkOnline: (on: boolean) => void;
  setGrant: (id: string, grant: PermissionGrant) => void;
  allowAllRequired: () => void;
  resetGrants: () => void;
  toggleDock: (id: string) => void;
  markAllDock: (on: boolean) => void;
  confirmDock: (on: boolean) => void;
  startMission: (prompt: string) => string;
  attachPlan: (id: string, plan: TaskPlan | null, blockedReason?: string) => void;
  setMissionStatus: (id: string, status: Mission["status"]) => void;
  addLog: (id: string, text: string) => void;
  advanceStep: (id: string) => void;
  stopMission: (id: string) => void;
  raiseControl: (missionId: string, reason: string, screen: string) => string;
  takeHands: (handoffId: string) => void;
  passBack: (handoffId: string, learned: string) => void;
  resolveHandoff: (handoffId: string) => void;
  addJob: (job: Omit<ScheduleJob, "id">) => void;
  toggleJob: (id: string) => void;
  removeJob: (id: string) => void;
  markJobRun: (id: string) => void;
  addTrace: (t: Omit<LearnTrace, "id" | "createdAt" | "timesUsed">) => void;
};

export const useJarvis = create<JarvisState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      view: "command",
      voiceOn: true,
      voiceId: "leo",
      linkOnline: false,
      grants: defaultGrants(),
      dockChecks: defaultDock(),
      dockConfirmed: false,
      missions: [],
      activeMissionId: null,
      handoffs: [],
      jobs: SEED_JOBS,
      traces: [],
      setHydrated: () => set({ hydrated: true }),
      setView: (view) => set({ view }),
      setVoiceOn: (voiceOn) => set({ voiceOn }),
      setVoiceId: (voiceId) => set({ voiceId }),
      setLinkOnline: (linkOnline) => set({ linkOnline }),
      setGrant: (id, grant) => {
        if (NEVER_GRANT_IDS.includes(id) && grant === "allowed") return;
        set({ grants: { ...get().grants, [id]: grant } });
      },
      allowAllRequired: () => {
        const grants = { ...get().grants };
        for (const id of REQUIRED_PERMISSION_IDS) grants[id] = "allowed";
        for (const id of NEVER_GRANT_IDS) grants[id] = "denied";
        set({ grants });
      },
      resetGrants: () => set({ grants: defaultGrants() }),
      toggleDock: (id) => {
        const dockChecks = { ...get().dockChecks, [id]: !get().dockChecks[id] };
        const required = DOCK_SLOTS.filter((s) => s.required);
        const allOn = required.every((s) => dockChecks[s.id]);
        set({ dockChecks, dockConfirmed: allOn ? get().dockConfirmed : false });
      },
      markAllDock: (on) => {
        const dockChecks: Record<string, boolean> = {};
        for (const s of DOCK_SLOTS) dockChecks[s.id] = on ? true : false;
        set({ dockChecks, dockConfirmed: on ? get().dockConfirmed : false });
      },
      confirmDock: (on) => set({ dockConfirmed: on }),
      startMission: (prompt) => {
        const id = nid();
        const mission: Mission = {
          id,
          createdAt: Date.now(),
          prompt,
          plan: null,
          status: "planning",
          currentStep: 0,
          log: [{ t: Date.now(), text: "Direction received." }],
        };
        set({ missions: [mission, ...get().missions], activeMissionId: id });
        return id;
      },
      attachPlan: (id, plan, blockedReason) => {
        set({
          missions: get().missions.map((m) =>
            m.id !== id
              ? m
              : {
                  ...m,
                  plan,
                  status: blockedReason ? "blocked" : plan?.followRequired ? "follow" : "running",
                  log: [
                    ...m.log,
                    {
                      t: Date.now(),
                      text: blockedReason
                        ? `Blocked: ${blockedReason}`
                        : plan
                          ? `Plan ready — ${plan.complexity === "follow" ? "follow-along" : "auto"}.`
                          : "No plan.",
                    },
                  ],
                },
          ),
        });
      },
      setMissionStatus: (id, status) => {
        set({
          missions: get().missions.map((m) => (m.id === id ? { ...m, status } : m)),
        });
      },
      addLog: (id, text) => {
        set({
          missions: get().missions.map((m) =>
            m.id === id ? { ...m, log: [...m.log, { t: Date.now(), text }] } : m,
          ),
        });
      },
      advanceStep: (id) => {
        const m = get().missions.find((x) => x.id === id);
        if (!m?.plan) return;
        const next = m.currentStep + 1;
        if (next >= m.plan.steps.length) {
          set({
            missions: get().missions.map((x) =>
              x.id === id
                ? {
                    ...x,
                    currentStep: next,
                    status: "complete",
                    log: [...x.log, { t: Date.now(), text: "Task complete." }],
                  }
                : x,
            ),
          });
          return;
        }
        set({
          missions: get().missions.map((x) =>
            x.id === id
              ? {
                  ...x,
                  currentStep: next,
                  log: [...x.log, { t: Date.now(), text: `Step ${next + 1}: ${x.plan?.steps[next]?.title}` }],
                }
              : x,
          ),
        });
      },
      stopMission: (id) => {
        set({
          missions: get().missions.map((m) =>
            m.id === id
              ? { ...m, status: "stopped", log: [...m.log, { t: Date.now(), text: "Stopped." }] }
              : m,
          ),
        });
      },
      raiseControl: (missionId, reason, screen) => {
        const id = nid();
        const h: Handoff = {
          id,
          kind: "control",
          missionId,
          reason,
          screen,
          createdAt: Date.now(),
          status: "open",
        };
        set({
          handoffs: [h, ...get().handoffs],
          view: "queues",
          missions: get().missions.map((m) =>
            m.id === missionId
              ? {
                  ...m,
                  status: "control",
                  log: [...m.log, { t: Date.now(), text: `CONTROL NEEDED — ${reason}` }],
                }
              : m,
          ),
        });
        return id;
      },
      takeHands: (handoffId) => {
        set({
          handoffs: get().handoffs.map((h) =>
            h.id === handoffId ? { ...h, status: "in_user_hands" } : h,
          ),
        });
      },
      passBack: (handoffId, learned) => {
        const h = get().handoffs.find((x) => x.id === handoffId);
        if (!h) return;
        const pb: Handoff = {
          id: nid(),
          kind: "passback",
          missionId: h.missionId,
          reason: "User finished the stuck step.",
          screen: h.screen,
          learned,
          createdAt: Date.now(),
          status: "open",
        };
        set({
          handoffs: [
            pb,
            ...get().handoffs.map((x) =>
              x.id === handoffId
                ? { ...x, status: "passed" as const, learned, resolvedAt: Date.now() }
                : x,
            ),
          ],
          missions: get().missions.map((m) =>
            m.id === h.missionId
              ? {
                  ...m,
                  status: "passback",
                  log: [...m.log, { t: Date.now(), text: `PASS BACK — learned: ${learned}` }],
                }
              : m,
          ),
        });
        if (learned.trim()) {
          get().addTrace({
            app: h.screen || "phone",
            situation: h.reason,
            userAction: learned.trim(),
          });
        }
      },
      resolveHandoff: (handoffId) => {
        const h = get().handoffs.find((x) => x.id === handoffId);
        set({
          handoffs: get().handoffs.map((x) =>
            x.id === handoffId ? { ...x, status: "done", resolvedAt: Date.now() } : x,
          ),
        });
        if (h) {
          const m = get().missions.find((x) => x.id === h.missionId);
          if (m && (m.status === "passback" || m.status === "control")) {
            get().setMissionStatus(h.missionId, m.plan?.followRequired ? "follow" : "running");
            get().advanceStep(h.missionId);
          }
        }
      },
      addJob: (job) => set({ jobs: [{ ...job, id: nid() }, ...get().jobs] }),
      toggleJob: (id) =>
        set({ jobs: get().jobs.map((j) => (j.id === id ? { ...j, enabled: !j.enabled } : j)) }),
      removeJob: (id) => set({ jobs: get().jobs.filter((j) => j.id !== id) }),
      markJobRun: (id) =>
        set({ jobs: get().jobs.map((j) => (j.id === id ? { ...j, lastRunAt: Date.now() } : j)) }),
      addTrace: (t) =>
        set({
          traces: [
            { ...t, id: nid(), createdAt: Date.now(), timesUsed: 1 },
            ...get().traces,
          ].slice(0, 40),
        }),
    }),
    {
      name: "dd-jarvis-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (s) => ({
        view: s.view,
        voiceOn: s.voiceOn,
        voiceId: s.voiceId,
        grants: s.grants,
        dockChecks: s.dockChecks,
        dockConfirmed: s.dockConfirmed,
        missions: s.missions.slice(0, 24),
        activeMissionId: s.activeMissionId,
        handoffs: s.handoffs.slice(0, 40),
        jobs: s.jobs,
        traces: s.traces,
      }),
    },
  ),
);

export function missingRequired(grants: Record<string, PermissionGrant>) {
  return REQUIRED_PERMISSION_IDS.filter((id) => grants[id] !== "allowed");
}

export function isArmed(s: Pick<JarvisState, "grants" | "dockConfirmed">) {
  return missingRequired(s.grants).length === 0 && s.dockConfirmed;
}

export function openControl(handoffs: Handoff[]) {
  return handoffs.filter((h) => h.kind === "control" && (h.status === "open" || h.status === "in_user_hands"));
}

export function openPassback(handoffs: Handoff[]) {
  return handoffs.filter((h) => h.kind === "passback" && h.status === "open");
}

export type CadenceLabel = Cadence;
