const test = require("node:test");
const assert = require("node:assert/strict");
const { toZoomAppUrl } = require("../zoom-url.js");

test("meeting link with passcode opens in the app", () => {
  assert.equal(
    toZoomAppUrl("https://zoom.us/j/1234567890?pwd=abcDEF123"),
    "zoommtg://zoom.us/join?action=join&confno=1234567890&pwd=abcDEF123",
  );
});

test("pages that are not meeting links are left alone", () => {
  assert.equal(toZoomAppUrl("https://zoom.us/wc/join/1234567890"), null);
  assert.equal(toZoomAppUrl("https://zoom.us/j/"), null);
  assert.equal(toZoomAppUrl("https://zoom.us/profile"), null);
});
