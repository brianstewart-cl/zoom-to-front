const HOST = "zoom_app_launcher";
const fallbackTabs = new Set();

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message?.launch || !sender.tab) return;
  const tabId = sender.tab.id;
  chrome.runtime
    .sendNativeMessage(HOST, { url: message.launch })
    .then((reply) => {
      if (!reply?.ok) throw new Error("helper refused the link");
      chrome.tabs.remove(tabId);
    })
    .catch(() => {
      fallbackTabs.add(tabId);
      sendResponse({ fallback: true });
    });
  return true;
});

// Without the helper, Chrome opens Zoom itself. WINDOW_ID_NONE means Chrome as a whole
// lost focus, such as to Zoom; Chrome's own "Open zoom.us.app?" prompt doesn't count.
chrome.windows.onFocusChanged.addListener((windowId) => {
  if (windowId !== chrome.windows.WINDOW_ID_NONE) return;
  for (const tabId of fallbackTabs) chrome.tabs.remove(tabId).catch(() => {});
  fallbackTabs.clear();
});
