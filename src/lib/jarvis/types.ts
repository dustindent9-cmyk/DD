export type ViewId = "command" | "queues" | "schedule" | "permissions" | "dock" | "log";

export type PermissionRisk = "low" | "medium" | "high" | "never";
export type PermissionGrant = "pending" | "allowed" | "denied";

export type PermissionItem = {
  id: string;
  name: string;
  settingPath: string;
  why: string;
  required: boolean;
  risk: PermissionRisk;
  neverGrant?: boolean;
  oem?: string;
};

export type PermissionGroup = {
  id: string;
  title: string;
  blurb: string;
  items: PermissionItem[];
};

export type DockSlot = {
  id: string;
  zone: "status" | "grid" | "dock";
  row?: number;
  col?: number;
  app: string;
  why: string;
  required: boolean;
};

export type Complexity = "simple" | "follow";
export type MissionStatus =
  | "planning"
  | "blocked"
  | "running"
  | "follow"
  | "control"
  | "passback"
  | "complete"
  | "stopped";

export type StepActor = "dd" | "user";

export type MissionStep = {
  id: string;
  actor: StepActor;
  title: string;
  instruction: string;
  speak: string;
  waitFor?: string;
};

export type TaskPlan = {
  title: string;
  summary: string;
  complexity: Complexity;
  followRequired: boolean;
  risk: "low" | "confirm" | "blocked";
  apps: string[];
  permissionsNeeded: string[];
  ddBrief: string;
  controlTriggers: string[];
  steps: MissionStep[];
  speak: string;
};

export type LogLine = { t: number; text: string };

export type Mission = {
  id: string;
  createdAt: number;
  prompt: string;
  plan: TaskPlan | null;
  status: MissionStatus;
  currentStep: number;
  log: LogLine[];
};

export type HandoffKind = "control" | "passback";
export type HandoffStatus = "open" | "in_user_hands" | "passed" | "done";

export type Handoff = {
  id: string;
  kind: HandoffKind;
  missionId: string;
  reason: string;
  screen: string;
  learned?: string;
  createdAt: number;
  resolvedAt?: number;
  status: HandoffStatus;
};

export type Cadence = "daily" | "weekdays" | "hourly" | "once";

export type ScheduleJob = {
  id: string;
  name: string;
  prompt: string;
  cadence: Cadence;
  time: string;
  enabled: boolean;
  lastRunAt?: number;
  automationId?: string;
  note?: string;
};

export type LearnTrace = {
  id: string;
  app: string;
  situation: string;
  userAction: string;
  createdAt: number;
  timesUsed: number;
};

export type VoiceId =
  | "leo"
  | "orion"
  | "atlas"
  | "eve"
  | "rex"
  | "helix"
  | "luna"
  | "sirius";
