// js/modules/dictionary.js
import { WORDS, CATEGORIES } from '../data/words.js';
import { speak } from './speech.js';

// Вспомогательная функция: убирает тоны (диакритику), пробелы и приводит к нижнему регистру
function normalizeSearchText(str) {
  return str
    .toLowerCase()
    .normalize("NFD") // Разбивает 'ǐ' на 'i' + модификатор
    .replace(/[\u0300-\u036f]/g, "") // Удаляет модификаторы (тоны)
    .replace(/\s+/g, ""); // Удаляет все пробелы
}

export function init(container) {
  let searchQuery = '';
  let currentCategory = 'all';

  function render() {
    container.innerHTML = `
      <div style="min-height: 80vh; padding: 20px; animation: fadeIn 0.4s ease-out;">
        
        <div style="text-align: center; margin-bottom: 30px; margin-top: 20px;">
          <h1 style="font-size: 48px; font-weight: 900; color: var(--gold); margin: 0; text-shadow: 0 0 30px var(--gold-glow); letter-spacing: 2px;">Словарь</h1>
          <p style="font-size: 16px; color: var(--text-muted); margin-top: 10px;">Все слова из ваших конспектов в одном месте</p>
        </div>

        <!-- Поиск и фильтры -->
        <div style="max-width: 900px; margin: 0 auto 30px;">
          <input type="text" id="dictSearch" class="fill-input" placeholder="Поиск по иероглифу, пиньиню (без тонов) или переводу..." value="${searchQuery}" style="margin-bottom: 15px; font-size: 16px; padding: 12px 16px;">
          
          <div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: center;">
            <button class="dict-cat-btn ${currentCategory === 'all' ? 'active' : ''}" data-cat="all">Все</button>
            ${Object.entries(CATEGORIES).map(([key, name]) => `
              <button class="dict-cat-btn ${currentCategory === key ? 'active' : ''}" data-cat="${key}">${name}</button>
            `).join('')}
          </div>
        </div>

        <!-- Сетка слов -->
        <div id="dictGrid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 15px; max-width: 1200px; margin: 0 auto;"></div>
      </div>
    `;

    // Обработчики
    const searchInput = container.querySelector('#dictSearch');
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      updateGrid();
    });

    container.querySelectorAll('.dict-cat-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        currentCategory = e.target.dataset.cat;
        // Обновляем активную кнопку
        container.querySelectorAll('.dict-cat-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        updateGrid();
      });
    });

    updateGrid(); // Первичная отрисовка
  }

  function updateGrid() {
    const grid = container.querySelector('#dictGrid');
    if (!grid) return;

    const normQuery = normalizeSearchText(searchQuery);

    // Фильтруем слова
    const filtered = WORDS.filter(w => {
      const matchCategory = currentCategory === 'all' || w.category === currentCategory;
      
      if (!normQuery) return matchCategory;

      // Иероглифы ищем как есть (без нормализации)
      const matchHanzi = w.hanzi.includes(searchQuery.trim());
      
      // Пиньинь нормализуем (убираем тоны и пробелы)
      const matchPinyin = normalizeSearchText(w.pinyin).includes(normQuery);
      
      // Перевод просто в нижнем регистре
      const matchTranslation = w.translation.toLowerCase().includes(searchQuery.toLowerCase().trim());
      
      return matchCategory && (matchHanzi || matchPinyin || matchTranslation);
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">Ничего не найдено. Попробуйте изменить запрос.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(word => `
      <div class="dict-card">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <div class="dict-hanzi">${word.hanzi}</div>
            <button class="speak-btn" data-text="${word.hanzi}" aria-label="Произнести ${word.hanzi}" title="Произнести" style="font-size: 18px; background: transparent; border: none; cursor: pointer; padding: 2px; transition: transform 0.15s;">🔊</button>
          </div>
          <div class="badge" style="background: var(--bg-hover); color: var(--text-muted); font-size: 11px;">
            ${CATEGORIES[word.category] || word.category}
          </div>
        </div>
        <div class="dict-pinyin">${word.pinyin}</div>
        <div class="dict-translation">${word.translation}</div>
      </div>
    `).join('');
  }

  render();
  return () => {};
}