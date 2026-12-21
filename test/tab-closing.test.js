const test = require("node:test");
const assert = require("node:assert/strict");
const { whenToCloseTab } = require("../tab-closing.js");

test("with the option off, the tab is never closed", () => {
  assert.equal(whenToCloseTab({ closeTab: false, helperOpenedZoom: true }), "never");
  assert.equal(whenToCloseTab({ closeTab: false, helperOpenedZoom: false }), "never");
});

test("with the option on, the tab closes as soon as the helper opens Zoom", () => {
  assert.equal(whenToCloseTab({ closeTab: true, helperOpenedZoom: true }), "now");
});

test("with the option on and no helper, the tab waits for Chrome to lose focus", () => {
  assert.equal(
    whenToCloseTab({ closeTab: true, helperOpenedZoom: false }),
    "when-chrome-loses-focus",
  );
});
