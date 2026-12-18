const appUrl = toZoomAppUrl(location.href);
if (appUrl) {
  chrome.runtime.sendMessage({ launch: appUrl }).then((reply) => {
    if (reply?.fallback) location.href = appUrl;
  });
}
