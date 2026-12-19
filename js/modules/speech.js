// js/modules/speech.js — озвучка китайских слов через Web Speech API

import { getSpeechRate } from '../core/theme.js';

let cachedVoice = null;

/**
 * Найти китайский голос (с кэшированием).
 */
function pickVoice() {
  if (cachedVoice) return cachedVoice;
  const voices = window.speechSynthesis.getVoices();
  cachedVoice =
    voices.find(v => v.lang === 'zh-CN') ||
    voices.find(v => v.lang === 'zh-TW') ||
    voices.find(v => v.lang && v.lang.toLowerCase().startsWith('zh')) ||
    null;
  return cachedVoice;
}

// Сброс кэша, когда голоса подгрузятся асинхронно
if ('speechSynthesis' in window) {
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    cachedVoice = null;
  });
}

/**
 * Произнести текст.
 * @param {string} text — текст для озвучки (ханзи)
 * @param {number} [rate] — скорость; если не передано — берётся из настроек
 */
export function speak(text, rate) {
  if (!text) return;
  if (!('speechSynthesis' in window)) {
    console.warn('[speech] Web Speech API не поддерживается');
    return;
  }

  // Останавливаем предыдущее произнесение, чтобы не было наложений
  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'zh-CN';
  utter.rate = rate !== undefined ? rate : getSpeechRate();

  const voice = pickVoice();
  if (voice) utter.voice = voice;

  window.speechSynthesis.speak(utter);
}

/**
 * Создать кнопку озвучки.
 * @param {string} text — текст для произнесения
 * @param {number} [rate] — скорость (опционально)
 * @returns {HTMLButtonElement}
 */
export function createSpeakButton(text, rate) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'speak-btn';
  btn.dataset.text = text;
  if (rate !== undefined) btn.dataset.rate = String(rate);
  btn.setAttribute('aria-label', `Произнести ${text}`);
  btn.title = 'Произнести';
  btn.textContent = '🔊';
  return btn;
}

// Делегированный обработчик кликов на .speak-btn
document.addEventListener('click', (event) => {
  const btn = event.target.closest('.speak-btn');
  if (!btn) return;
  event.preventDefault();
  const text = btn.dataset.text;
  if (text) speak(text, btn.dataset.rate ? parseFloat(btn.dataset.rate) : undefined);
});
