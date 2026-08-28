import { playBase64Mp3, playCue, type CueName } from "./cues";
import { speakText } from "./ai";
import { useJarvis } from "./store";

export function speakCue(name: CueName) {
  if (!useJarvis.getState().voiceOn) return;
  playCue(name);
}

export async function speakLine(text: string) {
  const s = useJarvis.getState();
  if (!s.voiceOn || !text.trim()) return;
  const res = await speakText({ data: { text, voice: s.voiceId } });
  if (res.ok) playBase64Mp3(res.audio);
}
