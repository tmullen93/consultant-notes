const noteText = document.getElementById('note-text');
const tagField = document.getElementById('tag-field');
const micBtn = document.getElementById('mic-btn');
const saveBtn = document.getElementById('save-btn');
const status = document.getElementById('status');

let recognition = null;
let isListening = false;

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === 'save-result') {
    if (message.success) {
      status.textContent = 'Saved: ' + message.filename;
      noteText.value = '';
      tagField.value = '';
    } else {
      status.textContent = 'Save failed: ' + message.error;
    }
  }
});

if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = 'en-US';

  recognition.onresult = (event) => {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    noteText.value = transcript;
  };

  recognition.onerror = (event) => {
    if (event.error === 'not-allowed') {
      status.textContent = 'Mic blocked. Allow at chrome://settings/content/microphone.';
    } else if (event.error === 'no-speech') {
      status.textContent = 'No speech detected. Try again.';
    } else {
      status.textContent = 'Mic error: ' + event.error;
    }
    micBtn.textContent = 'Record';
    micBtn.classList.remove('listening');
    isListening = false;
  };

  recognition.onend = () => {
    if (isListening) {
      recognition.start();
    }
  };
} else {
  micBtn.disabled = true;
  status.textContent = 'Speech recognition not supported.';
}

async function requestMicPermission() {
  try {
    const result = await navigator.permissions.query({ name: 'microphone' });
    if (result.state === 'denied') {
      status.textContent = 'Mic denied. Allow at chrome://settings/content/microphone.';
      return false;
    }
    return true;
  } catch (e) {
    return true;
  }
}

micBtn.addEventListener('click', async () => {
  if (!recognition) return;
  if (isListening) {
    recognition.stop();
    micBtn.textContent = 'Record';
    micBtn.classList.remove('listening');
    isListening = false;
    status.textContent = 'Stopped.';
  } else {
    const allowed = await requestMicPermission();
    if (!allowed) return;
    status.textContent = 'Listening...';
    recognition.start();
    micBtn.textContent = 'Stop';
    micBtn.classList.add('listening');
    isListening = true;
  }
});

saveBtn.addEventListener('click', () => {
  const text = noteText.value.trim();
  if (!text) {
    status.textContent = 'No note to save.';
    return;
  }
  const tag = tagField.value.trim().replace(/^#/, '').replace(/\//g, '-');
  status.textContent = 'Saving...';
  chrome.runtime.sendMessage({ type: 'save-note', text: text, tag: tag });
});
