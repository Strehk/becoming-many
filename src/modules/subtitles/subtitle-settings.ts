/**
 * Purpose: Hold the tunable look and placement values of the subtitle panel.
 * Context: The line must read in a headset and on a screen, over white and
 *   over the dark sense worlds alike.
 * Responsibility: Own the canvas, type, and world-space panel values.
 * Boundary: What the lines say and when is authored under `src/dramaturgy`.
 */

export const SUBTITLE_PANEL_SETTINGS = {
  distanceMeters: 2.4, // How far ahead of the eye the line rides; larger reads smaller.
  dropRadians: 0.32, // How far below the gaze the line sits, so it never covers the centre.
  followRate: 2.5, // How quickly the line catches up with a turned head, per second.
  widthMeters: 2.2, // Panel width in the world; the height follows the canvas aspect.
  canvasWidthPixels: 1536, // Texture width; raising it sharpens the glyphs and costs memory.
  canvasHeightPixels: 320, // Texture height; room for three wrapped lines.
  textureAnisotropy: 8, // Sharpness when the panel is read at an angle.
  textColor: "#ffffff",
  // A dark rim keeps white glyphs legible against White World.
  outlineColor: "rgba(0, 0, 0, 0.85)",
  outlineWidthPixels: 9,
  // Registered with the FontFace below; the same file the end credits use.
  fontFamilyName: "Rubik",
  fontFamily: "Rubik, system-ui, sans-serif",
  fontWeight: "700",
  fontUrl: "/fonts/rubik/rubik-bold.ttf",
  typeSizePixels: 54,
  lineHeightPixels: 70,
  maxLineWidthPixels: 1440, // Wrapping width; a line wraps at word gaps before this.
  // Drawn last and through everything, so terrain never cuts into the line.
  renderOrder: 1000,
} as const;
