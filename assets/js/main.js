// 공개 열람 전용 앱: 데이터 수정/저장/삭제 경로를 제공하지 않습니다.
import { store } from './store.js';
import { startRouter, navigate, currentView } from './router.js';
import { renderHome } from './views/home.js';
import { renderLogs } from './views/logs.js';
import { renderSheets } from './views/sheets.js';
import { renderItems } from './views/items.js';
import { renderRules } from './views/rules.js';

const searchInput = document.getElementById('searchInput');
const query = () => searchInput.value.trim().toLowerCase();
const RENDERERS = { home: renderHome, logs: renderLogs, sheets: renderSheets, items: renderItems, rules: renderRules };

function render(view = currentView()) {
  const { logs, characters, items } = store.state;
  document.getElementById('logCountBadge').textContent = logs.length;
  document.getElementById('charCountBadge').textContent = characters.length;
  document.getElementById('itemCountBadge').textContent = items.length;
  RENDERERS[view]?.(query());
}

// 허용되는 동작은 화면 이동, 캐릭터 선택, 필터뿐입니다.
const ACTIONS = new Map([
  ['open-char', el => { if (store.selectCharacter(el.dataset.id)) navigate('sheets'); }],
  ['select-char', el => { if (store.selectCharacter(el.dataset.id)) render(); }],
  ['filter-items', el => { if (store.filterItems(el.dataset.value)) render(); }]
]);
document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const fn = ACTIONS.get(el.dataset.action);
  if (fn) { e.preventDefault(); fn(el); }
});
searchInput.addEventListener('input', () => render());
startRouter(view => render(view));
