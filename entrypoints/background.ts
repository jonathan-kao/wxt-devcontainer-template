export default defineBackground(() => {
  console.log('Hello background!', { id: browser.runtime.id });

  // Set up side panel configuration
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
  chrome.sidePanel.setOptions({ path: 'sidepanel.html' });
});
