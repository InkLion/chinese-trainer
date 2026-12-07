// js/modules/reading.js
import { READINGS } from '../data/readings.js';

let currentReading = null;
let showPinyin = false;

export function init(container) {
  renderCatalog(container);
  return () => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  };
}

// === КАТАЛОГ ТЕКСТОВ ===
function renderCatalog(container) {
  container.innerHTML = `
    <div style="min-height: 80vh; padding: 20px; animation: fadeIn 0.4s ease-out;">
      <div style="text-align: center; margin-bottom: 40px; margin-top: 20px;">
        <h1 style="font-size: 48px; font-weight: 900; color: var(--gold); margin: 0; text-shadow: 0 0 30px var(--gold-glow); letter-spacing: 2px;">Чтение</h1>
        <p style="font-size: 16px; color: var(--text-muted); margin-top: 10px;">Интерактивные тексты с переводом и словарем</p>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; max-width: 1000px; margin: 0 auto;">
        ${READINGS.map(r => `
          <div class="reading-card" onclick="window.openReading('${r.id}')">
            <div class="reading-cover" style="background-image: url('${r.cover}')"></div>
            <div class="reading-info">
              <div style="display: flex; gap: 8px; margin-bottom: 8px;">
                ${r.tags.map(t => `<span class="badge" style="background: var(--gold-glow); color: var(--gold); font-size: 11px;">${t}</span>`).join('')}
              </div>
              <div style="font-weight: 800; font-size: 20px; color: var(--text-main);">${r.titleRu}</div>
              <div style="font-size: 16px; color: var(--text-muted); margin-top: 4px;">${r.titleZh}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  window.openReading = (id) => {
    currentReading = READINGS.find(r => r.id === id);
    showPinyin = false;
    renderReader(container);
  };
}

// === ИНТЕРФЕЙС ЧТЕНИЯ ===
function renderReader(container) {
  const r = currentReading;

  container.innerHTML = `
    <div class="reader-container">
      <div style="margin-bottom: 20px;">
        <button id="backToCatalog" style="background: transparent; border: 1px solid var(--border-color); color: var(--text-main); padding: 8px 16px; border-radius: 8px; cursor: pointer;">← Назад к списку</button>
      </div>

      <div style="margin-bottom: 30px;">
        <div style="display: flex; gap: 8px; margin-bottom: 10px;">
          ${r.tags.map(t => `<span class="badge" style="background: var(--bg-hover); color: var(--text-muted);">${t}</span>`).join('')}
        </div>
        <h1 style="font-size: 36px; color: var(--text-main); margin: 0;">${r.titleRu}</h1>
        <h2 style="font-size: 24px; color: var(--gold); margin-top: 5px;">${r.titleZh}</h2>
      </div>

      <div class="reader-controls">
        <button id="togglePinyinBtn" class="primary" style="width: auto; padding: 8px 20px; font-size: 14px;">
          ${showPinyin ? 'Скрыть пиньинь' : 'Показать пиньинь'}
        </button>
        <button id="playAudioBtn" style="background: var(--bg-card); border: 1px solid var(--border-color); color: var(--text-main); padding: 8px 20px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 8px;">
          ▶ Озвучить текст
        </button>
      </div>

      <div class="reader-text-box ${showPinyin ? 'show-pinyin' : ''}" id="readerTextBox">
        ${r.text.map((line, idx) => `
          <div class="reader-line">
            <span class="reader-speaker">${line.speaker}:</span>
            <span class="reader-text" data-line="${idx}">
              ${tokenizeText(line.text, r.dictionary)}
            </span>
          </div>
        `).join('')}
      </div>

      <div class="reader-tabs">
        <button class="reader-tab-btn active" data-tab="notes">Заметки</button>
        <button class="reader-tab-btn" data-tab="translation">Перевод</button>
      </div>

      <div id="tabContent" class="reader-tab-content"></div>
    </div>
  `;

  const textBox = container.querySelector('#readerTextBox');
  const toggleBtn = container.querySelector('#togglePinyinBtn');
  const playBtn = container.querySelector('#playAudioBtn');
  const tabContent = container.querySelector('#tabContent');

  container.querySelector('#backToCatalog').onclick = () => renderCatalog(container);

  // Переключение пиньиня
  toggleBtn.onclick = () => {
    showPinyin = !showPinyin;
    toggleBtn.textContent = showPinyin ? 'Скрыть пиньинь' : 'Показать пиньинь';
    textBox.classList.toggle('show-pinyin', showPinyin);
  };

  // Озвучка
  playBtn.onclick = () => {
    if (!window.speechSynthesis) {
      alert('Ваш браузер не поддерживает озвучку.');
      return;
    }
    window.speechSynthesis.cancel();

    const speakNow = () => {
      const fullText = r.text.map(l => l.text).join('。');
      const utterance = new SpeechSynthesisUtterance(fullText);
      utterance.lang = 'zh-CN';
      utterance.rate = 0.85;

      const voices = window.speechSynthesis.getVoices();
      const zhVoice = voices.find(v => v.lang.includes('zh') || v.lang.includes('CN'));
      if (zhVoice) utterance.voice = zhVoice;
      else alert('Китайский голос не найден. Установите языковой пакет в системе.');

      utterance.onend = () => { playBtn.innerHTML = '▶ Озвучить текст'; playBtn.disabled = false; };
      utterance.onerror = (e) => { console.error(e); playBtn.innerHTML = '▶ Озвучить текст'; playBtn.disabled = false; };
      window.speechSynthesis.speak(utterance);
    };

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      speakNow();
    } else {
      playBtn.innerHTML = 'Загрузка голосов...';
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.onvoiceschanged = null;
        speakNow();
      };
    }
  };

  // Вкладки
  const renderTab = (tabName) => {
    if (tabName === 'notes') {
      tabContent.innerHTML = `
        <div class="vocab-list">
          ${r.vocabulary.map(v => `
            <div class="vocab-item">
              <div style="font-size: 20px; font-weight: bold; color: var(--text-main);">${v.word}</div>
              <div style="color: #3a86ff; margin: 2px 0;">[${v.pinyin}]</div>
              <div style="color: var(--text-muted);">${v.translation}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      tabContent.innerHTML = `
        <div class="translation-list">
          ${r.translation.map(line => `
            <div class="translation-line">
              <span class="reader-speaker">${line.speaker}:</span>
              <span>${line.text}</span>
            </div>
          `).join('')}
        </div>
      `;
    }
  };

  container.querySelectorAll('.reader-tab-btn').forEach(btn => {
    btn.onclick = (e) => {
      container.querySelectorAll('.reader-tab-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      renderTab(e.target.dataset.tab);
    };
  });

  renderTab('notes');

  // Тултипы (делегирование событий)
  textBox.addEventListener('click', (e) => {
    const token = e.target.closest('.token');
    if (!token) return;
    
    const word = token.dataset.word;
    const dictEntry = r.dictionary[word];
    
    if (dictEntry) {
      showTooltip(e.clientX, e.clientY, dictEntry, word);
    }
  });
}

// === ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ===

// Надежный токенизатор (разбивает текст и вставляет пиньинь)
function tokenizeText(text, dict) {
  const words = Object.keys(dict).sort((a, b) => b.length - a.length); // Сначала длинные
  if (words.length === 0) return text;

  // Создаем регулярку из всех слов словаря
  const regex = new RegExp(`(${words.join('|')})`, 'g');
  
  return text.replace(regex, (match) => {
    const entry = dict[match];
    if (entry) {
      // Возвращаем обертку для слова и спан с пиньинем
      return `<span class="token" data-word="${match}">${match}<span class="pinyin">${entry.pinyin}</span></span>`;
    }
    return match;
  });
}

// Показ тултипа
function showTooltip(x, y, dictEntry, word) {
  let tooltip = document.getElementById('wordTooltip');
  if (!tooltip) {
    tooltip = document.createElement('div');
    tooltip.id = 'wordTooltip';
    tooltip.className = 'word-tooltip';
    document.body.appendChild(tooltip);
  }

  tooltip.innerHTML = `
    <div style="font-size: 18px; font-weight: bold; color: var(--gold); margin-bottom: 4px;">${word}</div>
    <div style="color: #3a86ff; font-size: 14px;">${dictEntry.pinyin}</div>
    <div style="color: var(--text-main); font-size: 14px;">${dictEntry.ru}</div>
  `;

  tooltip.style.display = 'block';
  tooltip.style.left = '-9999px'; // Временно скрываем для расчета размеров
  
  const rect = tooltip.getBoundingClientRect();
  let left = x + 15;
  let top = y + 15;
  
  if (left + rect.width > window.innerWidth) left = x - rect.width - 15;
  if (top + rect.height > window.innerHeight) top = y - rect.height - 15;

  tooltip.style.left = left + 'px';
  tooltip.style.top = top + 'px';

  const hideTooltip = (e) => {
    if (!tooltip.contains(e.target) && !e.target.closest('.token')) {
      tooltip.style.display = 'none';
      document.removeEventListener('click', hideTooltip);
    }
  };
  setTimeout(() => document.addEventListener('click', hideTooltip), 10);
}