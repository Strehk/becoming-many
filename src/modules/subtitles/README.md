<!--
Purpose: Document the Subtitles module.
Context: The narration needs readable text for visitors who cannot follow the
spoken language, in a headset as well as on a screen.
Responsibility: Explain the panel, its placement, its cost, and ownership.
Boundary: The lines, their timing and the language choice live in src/dramaturgy.
-->

# Subtitles

This module shows the current narration line inside the world. A DOM overlay
is invisible in an immersive WebXR session, so, like the end credits, the line
is one plane in the scene, and headset, desktop and phone share one path.

`subtitle-panel.ts` owns one `PlaneGeometry`, one `MeshBasicMaterial` and one
`CanvasTexture`, created on load and disposed on unload. `show(text)` is the
single driver: Show calls it every frame with the line from
`src/dramaturgy/subtitle-catalog.ts`, and the panel repaints only when the
text changes. A presence from 0 to 1 travels with it: each line fades in
over its first 0.2 seconds and out over its last, derived from show time, and
the panel applies it as the material's opacity, so the fade needs no repaint.
`undefined` or a presence of zero hides the panel.

The line trails the gaze (`worldDirection`) at a fixed distance, a little below
its centre, and turns with the head's up axis. It is drawn last without depth
testing, so terrain and grass never cut into it.

`subtitle-texture.ts` wraps the line at word gaps and paints white Rubik
(the end credits' file, `public/fonts/rubik/rubik-bold.ttf`) with a dark rim,
which reads over White World and the dark sense worlds alike.

## Cost

One transparent plane and one draw call while a line shows, nothing between
lines. A line change uploads one 1536×320 texture; a show has about 90 line
changes per language. Composition builds the panel only for a show.
