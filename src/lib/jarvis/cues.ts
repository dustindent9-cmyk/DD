export const CUE_FILES = {
  online: "/voice/online.mp3",
  offline: "/voice/offline.mp3",
  armed: "/voice/armed.mp3",
  control: "/voice/control.mp3",
  passback: "/voice/passback.mp3",
  follow: "/voice/follow.mp3",
  dispatch: "/voice/dispatch.mp3",
  complete: "/voice/complete.mp3",
  blocked: "/voice/blocked.mp3",
} as const;

export type CueName = keyof typeof CUE_FILES;

let current: HTMLAudioElement | null = null;

export function stopVoice() {
  if (!current) return;
  current.pause();
  current.src = "";
  current = null;
}

export function playCue(name: CueName) {
  if (typeof window === "undefined") return;
  stopVoice();
  const audio = new Audio(CUE_FILES[name]);
  current = audio;
  void audio.play().catch(() => {
    /* autoplay may be blocked until a tap */
  });
}

export function playBase64Mp3(b64: string) {
  if (typeof window === "undefined") return;
  stopVoice();
  const audio = new Audio(`data:audio/mpeg;base64,${b64}`);
  current = audio;
  void audio.play().catch(() => {});
}

export const GROK_VOICES: { id: string; label: string; note: string }[] = [
  { id: "leo", label: "Leo", note: "Default Grok voice for DD" },
  { id: "orion", label: "Orion", note: "Low, measured" },
  { id: "atlas", label: "Atlas", note: "Steady operator" },
  { id: "helix", label: "Helix", note: "Crisp" },
  { id: "rex", label: "Rex", note: "Short and direct" },
  { id: "sirius", label: "Sirius", note: "Clear" },
  { id: "eve", label: "Eve", note: "xAI default" },
  { id: "luna", label: "Luna", note: "Calm" },
];
