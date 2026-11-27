import { api } from './api.js';

export function initVoice() {
  const micBtn = document.getElementById('voice-trigger-btn');
  if (!micBtn) return;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.warn('[Voice] SpeechRecognition not supported in this browser.');
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'hi-IN';
  recognition.interimResults = false;

  recognition.onresult = async (event) => {
    const transcript = event.results[0][0].transcript;
    console.log('[Voice] Transcript:', transcript);
    try {
      const parsed = await api.parseVoice(transcript, recognition.lang);
      console.log('[Voice] Parsed result:', parsed);
    } catch (err) {
      console.error('[Voice] Error parsing voice:', err);
    }
  };

  micBtn.addEventListener('click', () => {
    try {
      recognition.start();
    } catch (e) {
      console.warn('[Voice] Recognition already active');
    }
  });
}
