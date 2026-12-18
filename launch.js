const appUrl = toZoomAppUrl(location.href);
if (appUrl) {
  chrome.runtime.sendMessage("launched");
  location.href = appUrl;
}
