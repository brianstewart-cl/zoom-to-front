const closeTab = document.getElementById("closeTab");

chrome.storage.sync.get({ closeTab: false }).then((settings) => {
  closeTab.checked = settings.closeTab;
});

closeTab.addEventListener("change", () => {
  chrome.storage.sync.set({ closeTab: closeTab.checked });
});
