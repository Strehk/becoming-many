/**
 * Purpose: Name every narration recording and resolve it to a served file.
 * Context: Cue times are shared between languages; only the audio files switch.
 * Responsibility: Own cue identity, recording lengths, and URL construction.
 * Boundary: When a cue plays is schedule data, not catalogue knowledge.
 */

/** Both languages ship and can be selected throughout a live session. */
export const NARRATION_LANGUAGES = ["en", "de"] as const;

export type NarrationLanguage = (typeof NARRATION_LANGUAGES)[number];

const DEFAULT_NARRATION_LANGUAGE: NarrationLanguage = "en";

/** One narration recording as it ships under `public/audio/narration/<language>/`. */
interface NarrationAsset {
  /**
   * Measured with ffprobe. A cue's slot is sized for the longer language, so
   * the player needs both lengths to know when a recording has run out.
   */
  readonly durationSeconds: Readonly<Record<NarrationLanguage, number>>;
}

/**
 * The script's nine sections (`script/README.md`) across eight recordings:
 * finale.mp3 (originally file 7) carries Finale and Overload as a single take, so nothing is
 * unrecorded. Reconstructed from delivery rate — sections 1-6 run at 78-96
 * words per minute in both languages, and only the merged reading of file 7
 * lands in that band (85.6 EN, 83.6 DE), where Finale alone would need an
 * implausible 32.5. A transcription of the recordings (`script/transcripts.md`)
 * confirms it: both finale takes read Finale and Overload.
 *
 * Cue ids reuse the sense vocabulary the levels already use, so a cue and the
 * sense it introduces are named the same thing.
 */
export const NARRATION_CUES = {
  prologue: { durationSeconds: { en: 72.37, de: 71.92 } },
  scent: { durationSeconds: { en: 45.0, de: 47.02 } },
  echo: { durationSeconds: { en: 27.01, de: 28.56 } },
  motion: { durationSeconds: { en: 49.46, de: 58.38 } },
  thermal: { durationSeconds: { en: 41.17, de: 44.63 } },
  magnetic: { durationSeconds: { en: 51.0, de: 49.51 } },
  finale: { durationSeconds: { en: 105.14, de: 106.89 } },
  return: { durationSeconds: { en: 69.56, de: 73.85 } },
} as const satisfies Record<string, NarrationAsset>;

export type NarrationCueId = keyof typeof NARRATION_CUES;

/** Falls back to the default rather than failing on an unknown request. */
export function resolveNarrationLanguage(
  requested: string | null,
): NarrationLanguage {
  const match = NARRATION_LANGUAGES.find((language) => language === requested);
  return match ?? DEFAULT_NARRATION_LANGUAGE;
}

/** Vite serves `public/audio/narration` at `/audio/narration/`. */
export function narrationUrl(
  cueId: NarrationCueId,
  language: NarrationLanguage,
): string {
  return `/audio/narration/${language}/${cueId}.mp3`;
}

/** How long this recording runs in the session's language. */
export function narrationDurationSeconds(
  cueId: NarrationCueId,
  language: NarrationLanguage,
): number {
  return NARRATION_CUES[cueId].durationSeconds[language];
}
