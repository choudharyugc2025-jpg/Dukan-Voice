import { initRouter } from './router.js';
import { initVoice } from './voice.js';

window.addEventListener('DOMContentLoaded', () => {
  console.log('[DukaanVoice] App booting...');
  initRouter();
  initVoice();
});
