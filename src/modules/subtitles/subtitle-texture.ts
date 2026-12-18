/**
 * Purpose: Paint one subtitle line into the panel's texture.
 * Context: There is no text renderer in the piece; a canvas repaint per line
 *   change is a few dozen uploads in a whole show.
 * Responsibility: Own the canvas, line wrapping, and the resulting texture.
 * Boundary: Which line shows is decided by the show; placement by the panel.
 */

import { CanvasTexture, SRGBColorSpace } from "three";
import { SUBTITLE_PANEL_SETTINGS } from "./subtitle-settings";

export interface SubtitleTexture {
  readonly texture: CanvasTexture;
  /** Repaint with this text and push it to the GPU. */
  readonly paint: (text: string) => void;
}

export function createSubtitleTexture(): SubtitleTexture {
  const settings = SUBTITLE_PANEL_SETTINGS;
  const canvas = document.createElement("canvas");
  canvas.width = settings.canvasWidthPixels;
  canvas.height = settings.canvasHeightPixels;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Subtitles need a 2D canvas context");

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = settings.textureAnisotropy;

  let painted = "";
  const paint = (text: string): void => {
    painted = text;
    paintLine(context, text);
    texture.needsUpdate = true;
  };
  // A line painted in the fallback face before Rubik resolves is repainted once.
  void ensureSubtitleFont().then(() => {
    if (painted) paint(painted);
  });
  return { texture, paint };
}

function paintLine(context: CanvasRenderingContext2D, text: string): void {
  const settings = SUBTITLE_PANEL_SETTINGS;
  context.clearRect(
    0,
    0,
    settings.canvasWidthPixels,
    settings.canvasHeightPixels,
  );
  context.font = `${settings.fontWeight} ${settings.typeSizePixels}px ${settings.fontFamily}`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.lineJoin = "round";
  context.lineWidth = settings.outlineWidthPixels;
  context.strokeStyle = settings.outlineColor;
  context.fillStyle = settings.textColor;

  const rows = wrapRows(context, text);
  const centerX = settings.canvasWidthPixels / 2;
  const firstY =
    settings.canvasHeightPixels / 2 -
    ((rows.length - 1) * settings.lineHeightPixels) / 2;
  rows.forEach((row, index) => {
    const y = firstY + index * settings.lineHeightPixels;
    context.strokeText(row, centerX, y);
    context.fillText(row, centerX, y);
  });
}

/** Greedy word wrap; a single overlong word keeps its own row. */
function wrapRows(context: CanvasRenderingContext2D, text: string): string[] {
  const rows: string[] = [];
  let row = "";
  for (const word of text.split(" ")) {
    const candidate = row ? `${row} ${word}` : word;
    if (
      row &&
      context.measureText(candidate).width >
        SUBTITLE_PANEL_SETTINGS.maxLineWidthPixels
    ) {
      rows.push(row);
      row = word;
    } else row = candidate;
  }
  if (row) rows.push(row);
  return rows;
}

let fontReady: Promise<void> | undefined;
function ensureSubtitleFont(): Promise<void> {
  const settings = SUBTITLE_PANEL_SETTINGS;
  fontReady ??= new FontFace(
    settings.fontFamilyName,
    `url(${settings.fontUrl})`,
    {
      weight: settings.fontWeight,
    },
  )
    .load()
    .then((loaded) => {
      document.fonts.add(loaded);
    })
    .catch((error: unknown) => {
      console.warn("[subtitles] Rubik failed to load — using fallback", error);
    });
  return fontReady;
}
