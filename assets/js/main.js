// 공개 열람 전용 앱: 데이터 수정/저장/삭제 경로를 제공하지 않습니다.
import { toast } from './utils.js';
import { store } from './store.js';
import { SHEET_TABS } from './config.js';
import { startRouter, navigate, currentView } from './router.js';
import { renderHome } from './views/home.js';
import { renderLogs } from './views/logs.js';
import { renderSheets } from './views/sheets.js';
import { renderItems } from './views/items.js';
import { renderShop } from './views/shop.js';
import { renderRules } from './views/rules.js';

const searchInput = document.getElementById('searchInput');
const query = () => searchInput.value.trim().toLowerCase();
const RENDERERS = { home: renderHome, logs: renderLogs, sheets: renderSheets, items: renderItems, shop: renderShop, rules: renderRules };

function render(view = currentView()) {
  const { logs, characters, items } = store.state;
  document.getElementById('logCountBadge').textContent = logs.length;
  document.getElementById('charCountBadge').textContent = characters.length;
  document.getElementById('itemCountBadge').textContent = items.length;
  RENDERERS[view]?.(query());
}

// 열람 화면의 탐색과 클립보드 복사 동작입니다.
function selectSheetTab(value) {
  if (store.selectSheetTab(value)) {
    render();
    document.getElementById('sheet-tab-' + value)?.focus();
  }
}
async function copyCombatStats(button) {
  const text = button.closest('.combat-statline')?.querySelector('[data-combat-stats]')?.textContent;
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    toast('전투 수치를 복사했어요.');
  } catch {
    toast('클립보드에 복사하지 못했어요.');
  }
}

const ACTIONS = new Map([
  ['copy-combat-stats', copyCombatStats],
  ['open-char', el => { if (store.selectCharacter(el.dataset.id)) navigate('sheets'); }],
  ['select-char', el => { if (store.selectCharacter(el.dataset.id)) render(); }],
  ['select-sheet-tab', el => selectSheetTab(el.dataset.value)],
  ['filter-items', el => { if (store.filterItems(el.dataset.value)) render(); }]
]);
document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const fn = ACTIONS.get(el.dataset.action);
  if (fn) { e.preventDefault(); fn(el); }
});
document.addEventListener('keydown', e => {
  const tab = e.target.closest('[data-action="select-sheet-tab"]');
  if (!tab) return;
  const i = SHEET_TABS.indexOf(tab.dataset.value);
  let next;
  if (e.key === 'ArrowRight') next = (i + 1) % SHEET_TABS.length;
  else if (e.key === 'ArrowLeft') next = (i + SHEET_TABS.length - 1) % SHEET_TABS.length;
  else if (e.key === 'Home') next = 0;
  else if (e.key === 'End') next = SHEET_TABS.length - 1;
  else return;
  e.preventDefault();
  selectSheetTab(SHEET_TABS[next]);
});
searchInput.addEventListener('input', () => render());
startRouter(view => render(view));
