const HOST = "zoom_to_front";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message?.launch || !sender.tab) return;
  chrome.runtime
    .sendNativeMessage(HOST, { url: message.launch })
    .then((reply) => {
      if (!reply?.ok) throw new Error("helper refused the link");
      sendResponse({ fallback: false });
    })
    .catch(() => sendResponse({ fallback: true }));
  return true;
});
