import { describe, expect, it } from "vite-plus/test";
import { buildSrt, srtTime } from "./subtitleConverters";

describe("srtTime", () => {
  it("formats hours, minutes, seconds and milliseconds", () => {
    expect(srtTime(3661.5)).toBe("01:01:01,500");
  });

  it("rounds to the nearest millisecond", () => {
    expect(srtTime(1.2345)).toBe("00:00:01,235");
  });
});

describe("buildSrt", () => {
  it("numbers cues from 1", () => {
    const srt = buildSrt([
      { start: 0, end: 1.5, text: "Hello" },
      { start: 1.5, end: 3, text: "world" },
    ]);
    expect(srt).toBe(
      "1\n00:00:00,000 --> 00:00:01,500\nHello\n\n2\n00:00:01,500 --> 00:00:03,000\nworld\n",
    );
  });
});
