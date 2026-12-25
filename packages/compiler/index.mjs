import { actionSpecs } from './specs/actions.mjs';
import { formSpecs } from './specs/forms.mjs';
import { displaySpecs } from './specs/display.mjs';
import { feedbackSpecs } from './specs/feedback.mjs';
import { navigationSpecs } from './specs/navigation.mjs';
import { overlaySpecs } from './specs/overlay.mjs';
import { layoutSpecs } from './specs/layout.mjs';

export const SPECS = [
  ...actionSpecs,
  ...formSpecs,
  ...displaySpecs,
  ...feedbackSpecs,
  ...navigationSpecs,
  ...overlaySpecs,
  ...layoutSpecs,
];

export const GROUPS = [...new Set(SPECS.map((s) => s.group))];

export { buildCatalog, renderSpec, componentClass, entryId } from './core.mjs';
export { tokenCss, toneRules, RESET_CSS, TONE_KEYS, TONES } from './tokens.mjs';
