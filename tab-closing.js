/**
 * Decide when to close the tab that launched a Zoom link.
 *
 * When the helper did not open Zoom, the tab's page falls back to Chrome's own
 * zoommtg: prompt, so the tab must stay open until focus leaves Chrome.
 *
 * @returns {"never" | "now" | "when-chrome-loses-focus"}
 */
function whenToCloseTab({ closeTab, helperOpenedZoom }) {
  if (!closeTab) return "never";
  return helperOpenedZoom ? "now" : "when-chrome-loses-focus";
}

// The service worker loads this with importScripts, where `module` is undefined;
// the export is for the Node tests.
if (typeof module !== "undefined") module.exports = { whenToCloseTab };
