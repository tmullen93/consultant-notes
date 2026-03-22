chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'save-note') {
    const { text, tag } = message;
    const filename = `note-${Date.now()}.txt`;
    const content = `${text}\n\nTags: #${tag || 'untagged'}`;
    const blob = new Blob([content], { type: 'text/plain' });

    const reader = new FileReader();
    reader.onloadend = () => {
      chrome.downloads.download({
        url: reader.result,
        filename: filename,
        saveAs: true
      }, (downloadId) => {
        if (chrome.runtime.lastError) {
          chrome.runtime.sendMessage({ type: 'save-result', success: false, error: chrome.runtime.lastError.message });
        } else {
          chrome.runtime.sendMessage({ type: 'save-result', success: true, filename: filename });
        }
      });
    };
    reader.readAsDataURL(blob);

    return true;
  }
});
