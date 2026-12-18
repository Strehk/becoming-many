/**
 * Purpose: Answer which subtitle line shows at a narration position.
 * Context: Subtitles follow the audible recording, so their timing belongs to
 *   the narration language while their text can be any subtitle language.
 * Responsibility: Own subtitle languages, the visitor's choice, and the lookup.
 * Boundary: When a cue plays is schedule data; drawing the line is a module's.
 */

import type { NarrationCueId, NarrationLanguage } from "./narration-catalog";
import type { NarrationCuePosition } from "./narration-schedule";
import { DE_NARRATION_SUBTITLES } from "./subtitles-de-narration";
import { EN_NARRATION_SUBTITLES } from "./subtitles-en-narration";

/**
 * Every language a subtitle line is written in. A language without narration
 * of its own (French) is read over either recording. Adding one is a new entry
 * here; the line type then asks for its text on every line.
 */
export const SUBTITLE_LANGUAGES = ["en", "de", "fr"] as const;

type SubtitleLanguage = (typeof SUBTITLE_LANGUAGES)[number];

/** What the visitor reads: one language, or no subtitles at all. */
export type SubtitleChoice = SubtitleLanguage | "off";

/** One line on screen, timed to one recording. */
interface SubtitleLine {
  /** Recording-local seconds the line appears. */
  readonly atSeconds: number;
  /** Recording-local seconds the line goes; never past the next line's start. */
  readonly untilSeconds: number;
  readonly text: Readonly<Record<SubtitleLanguage, string>>;
}

/** All lines of one narration language, per recording, in time order. */
export type NarrationSubtitles = Readonly<
  Record<NarrationCueId, readonly SubtitleLine[]>
>;

const NARRATION_SUBTITLES: Readonly<
  Record<NarrationLanguage, NarrationSubtitles>
> = {
  en: EN_NARRATION_SUBTITLES,
  de: DE_NARRATION_SUBTITLES,
};

/** Unknown or absent requests mean no subtitles. */
export function resolveSubtitleChoice(
  requested: string | null,
): SubtitleChoice {
  return SUBTITLE_LANGUAGES.find((language) => language === requested) ?? "off";
}

/** Seconds each line takes to fade in after it starts and out before it ends. */
const SUBTITLE_FADE_SECONDS = 0.2;

/** The authored line, not a copy, so following it every frame allocates nothing. */
function subtitleLineAt(
  position: NarrationCuePosition,
  narrationLanguage: NarrationLanguage,
): SubtitleLine | undefined {
  return NARRATION_SUBTITLES[narrationLanguage][position.cueId].find(
    (candidate) =>
      position.offsetSeconds >= candidate.atSeconds &&
      position.offsetSeconds < candidate.untilSeconds,
  );
}

/**
 * The text on screen at this narration position, or undefined between lines,
 * outside every cue, and when subtitles are off. The position's offset is
 * slot time, which may run past the recording; no line reaches there.
 */
export function subtitleTextAt(
  position: NarrationCuePosition | undefined,
  narrationLanguage: NarrationLanguage,
  choice: SubtitleChoice,
): string | undefined {
  if (!position || choice === "off") return undefined;
  return subtitleLineAt(position, narrationLanguage)?.text[choice];
}

/**
 * How present the line at this position is, 0 to 1: a quick ramp in from its
 * start and out to its end, derived from show time alone, so a seek or a
 * pause lands mid-fade exactly where playing through would have.
 */
export function subtitlePresenceAt(
  position: NarrationCuePosition | undefined,
  narrationLanguage: NarrationLanguage,
): number {
  if (!position) return 0;
  const line = subtitleLineAt(position, narrationLanguage);
  if (!line) return 0;
  const sinceStart = position.offsetSeconds - line.atSeconds;
  const untilEnd = line.untilSeconds - position.offsetSeconds;
  return Math.min(
    1,
    sinceStart / SUBTITLE_FADE_SECONDS,
    untilEnd / SUBTITLE_FADE_SECONDS,
  );
}
