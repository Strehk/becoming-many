import { NARRATION_LANGUAGES } from "../../dramaturgy/narration-catalog";
import {
  SUBTITLE_LANGUAGES,
  type SubtitleChoice,
} from "../../dramaturgy/subtitle-catalog";
import type { Run } from "../../levels/run-contract";
import { requireElement } from "../shared/dom";
import type { ConductorPanel } from "./view-state";

export interface LanguagePanelOptions {
  readonly parent: HTMLElement;
  readonly signal: AbortSignal;
  readonly run: Pick<Run, "setLanguage" | "setSubtitles">;
}

const SUBTITLE_CHOICES: readonly SubtitleChoice[] = [
  "off",
  ...SUBTITLE_LANGUAGES,
];

/** Narration language and the independent subtitle choice, side by side. */
export function createLanguagePanel({
  parent,
  signal,
  run,
}: LanguagePanelOptions): ConductorPanel {
  const root = requireElement(parent, ".conductor__language", HTMLElement);
  const languageButtons = NARRATION_LANGUAGES.map((language) => {
    const button = requireElement(
      root,
      `[data-language="${language}"]`,
      HTMLButtonElement,
    );
    button.addEventListener("click", () => run.setLanguage(language), {
      signal,
    });
    return button;
  });
  const subtitlesRoot = requireElement(
    parent,
    "[data-subtitles-group]",
    HTMLElement,
  );
  const subtitleButtons = SUBTITLE_CHOICES.map((choice) => {
    const button = requireElement(
      subtitlesRoot,
      `[data-subtitles="${choice}"]`,
      HTMLButtonElement,
    );
    button.addEventListener("click", () => run.setSubtitles(choice), {
      signal,
    });
    return button;
  });

  return {
    update(state): void {
      markChoice(languageButtons, NARRATION_LANGUAGES, state.language);
      markChoice(subtitleButtons, SUBTITLE_CHOICES, state.subtitles);
    },
  };
}

/** Disabled while the Run cannot answer; otherwise the current one pressed. */
function markChoice<Choice extends string>(
  buttons: readonly HTMLButtonElement[],
  choices: readonly Choice[],
  current: Choice | undefined,
): void {
  buttons.forEach((button, index) => {
    button.disabled = current === undefined;
    if (current === undefined) button.removeAttribute("aria-pressed");
    else
      button.setAttribute("aria-pressed", String(choices[index] === current));
  });
}
