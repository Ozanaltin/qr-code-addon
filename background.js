// Listener for the extension's action button click event
chrome.action.onClicked.addListener(function(tab) {
  chrome.tabs.create({ url: 'popup.html' });
});
