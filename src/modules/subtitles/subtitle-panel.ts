/**
 * Purpose: Show the current subtitle line on one plane inside the world.
 * Context: A DOM overlay is invisible in an immersive session, so the line is
 *   3D and the headset, desktop and phone read it from the same code path.
 * Responsibility: Own the panel's resources, its lazy gaze follow, and repaints.
 * Boundary: Which line shows, and whether any, is the show driver's decision.
 */

import {
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  type Scene,
  Vector3,
} from "three";
import type { WorldModule } from "../../world/module-runtime";
import type { Viewpoint } from "../../world/viewpoint";
import { SUBTITLE_PANEL_SETTINGS } from "./subtitle-settings";
import {
  createSubtitleTexture,
  type SubtitleTexture,
} from "./subtitle-texture";

interface SubtitlePanelOptions {
  readonly scene: Scene;
  readonly viewpoint: Viewpoint;
}

/** The module beside the one driver a show steers the panel through. */
interface SubtitlePanelHandle {
  readonly module: WorldModule;
  /**
   * Called every frame; repaints only when the text changes. Presence (0 to 1)
   * is the material's opacity, which fades the line without a repaint.
   */
  readonly show: (text: string | undefined, presence: number) => void;
}

interface SubtitleResources {
  readonly panel: Mesh<PlaneGeometry, MeshBasicMaterial>;
  readonly canvas: SubtitleTexture;
}

/**
 * One plane, one material, one texture, and one draw call while a line shows;
 * none between lines. Each line fades in and out through the material's
 * opacity, which multiplies the alpha already painted. The line trails the
 * gaze instead of being bolted to it, which is calmer in a headset and still
 * never lost behind the visitor.
 */
export function createSubtitlePanel(
  options: SubtitlePanelOptions,
): SubtitlePanelHandle {
  const settings = SUBTITLE_PANEL_SETTINGS;
  const followDirection = new Vector3();
  let resources: SubtitleResources | undefined;
  let text: string | undefined;
  let presence = 0;
  let isActive = false;
  let needsSnap = true;

  function applyText(): void {
    if (!resources) return;
    resources.panel.material.opacity = presence;
    // Hidden rather than drawn at zero, so a faded-out line costs no draw.
    const visible = isActive && text !== undefined && presence > 0;
    if (visible && !resources.panel.visible) needsSnap = true;
    resources.panel.visible = visible;
  }

  function place(deltaSeconds: number): void {
    if (!resources) return;
    const { viewpoint } = options;
    const blend = needsSnap
      ? 1
      : 1 - Math.exp(-settings.followRate * deltaSeconds);
    needsSnap = false;
    followDirection.lerp(viewpoint.worldDirection, blend).normalize();
    const { panel } = resources;
    panel.position
      .copy(viewpoint.worldPosition)
      .addScaledVector(followDirection, settings.distanceMeters)
      .addScaledVector(
        viewpoint.worldUp,
        -Math.tan(settings.dropRadians) * settings.distanceMeters,
      );
    panel.up.copy(viewpoint.worldUp);
    panel.lookAt(viewpoint.worldPosition);
  }

  return {
    show: (next, nextPresence): void => {
      if (next === text && nextPresence === presence) return;
      if (next !== text && next !== undefined) resources?.canvas.paint(next);
      text = next;
      presence = nextPresence;
      applyText();
    },

    module: {
      load: (): void => {
        const canvas = createSubtitleTexture();
        const heightMeters =
          (settings.widthMeters * settings.canvasHeightPixels) /
          settings.canvasWidthPixels;
        const material = new MeshBasicMaterial({
          map: canvas.texture,
          transparent: true,
          depthTest: false,
          depthWrite: false,
          toneMapped: false,
        });
        const panel = new Mesh(
          new PlaneGeometry(settings.widthMeters, heightMeters),
          material,
        );
        panel.name = "SubtitlePanel";
        panel.frustumCulled = false;
        panel.renderOrder = settings.renderOrder;
        panel.visible = false;
        options.scene.add(panel);
        resources = { panel, canvas };
        if (text !== undefined) canvas.paint(text);
        applyText();
      },

      activate: (): void => {
        isActive = true;
        applyText();
      },

      update: (deltaSeconds): void => {
        if (resources?.panel.visible) place(deltaSeconds);
      },

      deactivate: (): void => {
        isActive = false;
        applyText();
      },

      unload: (): void => {
        if (!resources) return;
        const { panel } = resources;
        resources = undefined;
        options.scene.remove(panel);
        panel.geometry.dispose();
        panel.material.map?.dispose();
        panel.material.dispose();
      },
    },
  };
}
