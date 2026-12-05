// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import { CuePreview } from "./CuePreview";

describe("CuePreview", () => {
  it("shows the cue text and its start time", () => {
    render(<CuePreview cue={{ start: 2, end: 4, text: "Hi there" }} />);
    expect(screen.getByText("Hi there")).toBeTruthy();
    expect(screen.getByText("00:00:02,000")).toBeTruthy();
  });
});
