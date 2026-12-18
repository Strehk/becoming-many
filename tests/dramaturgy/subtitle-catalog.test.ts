import { describe, expect, test } from "bun:test";
import {
  NARRATION_CUES,
  NARRATION_LANGUAGES,
  type NarrationCueId,
} from "../../src/dramaturgy/narration-catalog";
import {
  resolveSubtitleChoice,
  SUBTITLE_LANGUAGES,
  subtitlePresenceAt,
  subtitleTextAt,
} from "../../src/dramaturgy/subtitle-catalog";
import { DE_NARRATION_SUBTITLES } from "../../src/dramaturgy/subtitles-de-narration";
import { EN_NARRATION_SUBTITLES } from "../../src/dramaturgy/subtitles-en-narration";

const TRACKS = { en: EN_NARRATION_SUBTITLES, de: DE_NARRATION_SUBTITLES };
const CUE_IDS = Object.keys(NARRATION_CUES) as NarrationCueId[];

describe("subtitle lines", () => {
  for (const narration of NARRATION_LANGUAGES)
    for (const cueId of CUE_IDS)
      test(`${narration} ${cueId} runs forward inside its recording`, () => {
        const lines = TRACKS[narration][cueId];
        const recordingSeconds =
          NARRATION_CUES[cueId].durationSeconds[narration];
        expect(lines.length).toBeGreaterThan(0);
        lines.forEach((line, index) => {
          expect(line.atSeconds).toBeGreaterThanOrEqual(0);
          expect(line.untilSeconds).toBeGreaterThan(line.atSeconds);
          expect(line.untilSeconds).toBeLessThanOrEqual(recordingSeconds + 2);
          const next = lines[index + 1];
          if (next)
            expect(line.untilSeconds).toBeLessThanOrEqual(next.atSeconds);
          for (const language of SUBTITLE_LANGUAGES)
            expect(line.text[language].trim().length).toBeGreaterThan(0);
        });
      });
});

describe("subtitleTextAt", () => {
  const [first] = EN_NARRATION_SUBTITLES.prologue;
  if (!first) throw new Error("The prologue needs subtitle lines");
  const inside = { cueId: "prologue" as const, offsetSeconds: first.atSeconds };

  test("reads the chosen language over the narration's timing", () => {
    expect(subtitleTextAt(inside, "en", "en")).toBe(first.text.en);
    expect(subtitleTextAt(inside, "en", "fr")).toBe(first.text.fr);
  });

  test("shows nothing when off, outside a cue, or between lines", () => {
    expect(subtitleTextAt(inside, "en", "off")).toBeUndefined();
    expect(subtitleTextAt(undefined, "en", "en")).toBeUndefined();
    expect(
      subtitleTextAt({ cueId: "prologue", offsetSeconds: 0 }, "en", "en"),
    ).toBeUndefined();
    expect(
      subtitleTextAt({ cueId: "prologue", offsetSeconds: 500 }, "de", "de"),
    ).toBeUndefined();
  });

  test("a line ends where it says", () => {
    const end = {
      cueId: "prologue" as const,
      offsetSeconds: first.untilSeconds,
    };
    expect(subtitleTextAt(end, "en", "en")).not.toBe(first.text.en);
  });
});

describe("subtitlePresenceAt", () => {
  const [line] = EN_NARRATION_SUBTITLES.prologue;
  if (!line) throw new Error("The prologue needs subtitle lines");
  const at = (offsetSeconds: number) =>
    subtitlePresenceAt({ cueId: "prologue", offsetSeconds }, "en");

  test("fades in from the start and out to the end of a line", () => {
    expect(at(line.atSeconds)).toBe(0);
    expect(at(line.atSeconds + 0.1)).toBeCloseTo(0.5);
    expect(at((line.atSeconds + line.untilSeconds) / 2)).toBe(1);
    expect(at(line.untilSeconds - 0.1)).toBeCloseTo(0.5);
  });

  test("is zero outside every line", () => {
    expect(at(0)).toBe(0);
    expect(subtitlePresenceAt(undefined, "en")).toBe(0);
  });
});

describe("resolveSubtitleChoice", () => {
  test("accepts every subtitle language and falls back to off", () => {
    for (const language of SUBTITLE_LANGUAGES)
      expect(resolveSubtitleChoice(language)).toBe(language);
    expect(resolveSubtitleChoice(null)).toBe("off");
    expect(resolveSubtitleChoice("xx")).toBe("off");
  });
});
