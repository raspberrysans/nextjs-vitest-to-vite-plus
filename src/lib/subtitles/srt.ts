import { srtTime } from "@/lib/subtitles/timing";
import type { Cue } from "@/lib/subtitles/types";

export function buildSrt(cues: Cue[]): string {
  return cues
    .map((cue, i) => `${i + 1}\n${srtTime(cue.start)} --> ${srtTime(cue.end)}\n${cue.text}\n`)
    .join("\n");
}
