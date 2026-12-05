import { srtTime, type Cue } from "@/lib/subtitleConverters";

export function CuePreview({ cue }: { cue: Cue }) {
  return (
    <figure>
      <figcaption>{srtTime(cue.start)}</figcaption>
      <p>{cue.text}</p>
    </figure>
  );
}
