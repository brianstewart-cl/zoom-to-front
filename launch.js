const appUrl = toZoomAppUrl(location.href);
if (appUrl) {
  // The window loses focus once Zoom comes to the front; only then is the tab safe to close.
  window.addEventListener("blur", () => chrome.runtime.sendMessage("close-tab"), { once: true });
  location.href = appUrl;
}
