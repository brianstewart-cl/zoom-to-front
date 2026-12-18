const launchedTabs = new Set();

chrome.runtime.onMessage.addListener((message, sender) => {
  if (message === "launched" && sender.tab) launchedTabs.add(sender.tab.id);
});

// WINDOW_ID_NONE means Chrome as a whole lost focus, such as to the Zoom app.
// Chrome's own "Open zoom.us.app?" prompt sits inside the window, so it doesn't count.
chrome.windows.onFocusChanged.addListener((windowId) => {
  if (windowId !== chrome.windows.WINDOW_ID_NONE) return;
  for (const tabId of launchedTabs) chrome.tabs.remove(tabId).catch(() => {});
  launchedTabs.clear();
});
