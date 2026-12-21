importScripts("tab-closing.js");

const HOST = "zoom_to_front";
// Held in memory only: if Chrome stops the service worker, pending tabs stay open.
const tabsToCloseOnBlur = new Set();

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message?.launch || !sender.tab) return;
  const tabId = sender.tab.id;
  const settings = chrome.storage.sync
    .get({ closeTab: false })
    .catch(() => ({ closeTab: false }));
  chrome.runtime
    .sendNativeMessage(HOST, { url: message.launch })
    .then((reply) => {
      if (!reply?.ok) throw new Error("helper refused the link");
      return true;
    })
    .catch(() => false)
    .then(async (helperOpenedZoom) => {
      const { closeTab } = await settings;
      const when = whenToCloseTab({ closeTab, helperOpenedZoom });
      if (when === "when-chrome-loses-focus") tabsToCloseOnBlur.add(tabId);
      sendResponse({ fallback: !helperOpenedZoom });
      if (when === "now") chrome.tabs.remove(tabId).catch(() => {});
    });
  return true;
});

chrome.windows.onFocusChanged.addListener((windowId) => {
  // WINDOW_ID_NONE: focus moved out of Chrome, such as to Zoom.
  if (windowId !== chrome.windows.WINDOW_ID_NONE) return;
  for (const tabId of tabsToCloseOnBlur) chrome.tabs.remove(tabId).catch(() => {});
  tabsToCloseOnBlur.clear();
});
