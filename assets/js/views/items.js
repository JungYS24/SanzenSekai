// 아이템 위키 — 등급 필터 + 카드 그리드
import { store } from '../store.js';
import { BASE_GRADES } from '../config.js';
import { escapeHtml, rarityBadge, gradeColor } from '../utils.js';

export function renderItems(q) {
  const { items, itemFilter } = store.state;

  document.getElementById('itemFilterBar').innerHTML = ['전체', ...BASE_GRADES].map(f => `
    <button class="filter-chip ${itemFilter === f ? 'active' : ''}" data-action="filter-items" data-value="${f}">${f}</button>
  `).join('');

  const filtered = items.filter(item =>
    (itemFilter === '전체' || item.grade === itemFilter) &&
    (!q || [item.name, item.desc, item.slot, item.prefix + item.grade].some(t => String(t).toLowerCase().includes(q)))
  );

  document.getElementById('itemWikiGrid').innerHTML = filtered.map(item => `
    <article class="wiki-card" style="border-top-color:${gradeColor(item.grade)};">
      <div class="wiki-card-head">
        ${rarityBadge(item.prefix, item.grade)}
        <span class="dim" style="font-size:11.5px;">${escapeHtml(item.slot)}</span>
      </div>
      <div class="wiki-card-name">${escapeHtml(item.name)}</div>
      <div class="wiki-card-desc">${escapeHtml(item.desc)}</div>
      <div class="wiki-card-foot">
        <button class="btn btn-danger" data-action="delete-item" data-id="${escapeHtml(item.id)}">삭제</button>
      </div>
    </article>
  `).join('') || '<p class="empty">해당 조건의 아이템이 없습니다.</p>';
}
