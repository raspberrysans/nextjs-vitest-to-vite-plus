import { CuePreview } from "@/components/CuePreview";
import { buildSrt } from "@/lib/subtitleConverters";

const cues = [
  { start: 0, end: 1.5, text: "Hello" },
  { start: 1.5, end: 3, text: "world" },
];

export default function Home() {
  return (
    <main>
      {cues.map((cue) => (
        <CuePreview key={cue.start} cue={cue} />
      ))}
      <pre>{buildSrt(cues)}</pre>
    </main>
  );
}
