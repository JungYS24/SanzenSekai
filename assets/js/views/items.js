// 아이템 위키 — 등급 필터 + 카드 그리드
import { store } from '../store.js';
import { BASE_GRADES } from '../config.js';
import { escapeHtml, rarityBadge, gradeColor } from '../utils.js';

const ITEM_GRADES = BASE_GRADES.flatMap(grade =>
  grade === '일반' ? [grade] : [`준${grade}`, grade, `초${grade}`]
);

function itemGrade(item) {
  const grade = (item.grade ?? '').trim();
  const fullGrade = `${item.prefix ?? ''}${grade}`.replace(/\s+/g, '');
  if (fullGrade === '준일반' || fullGrade === '초일반') return '일반';
  if (ITEM_GRADES.includes(grade) && !BASE_GRADES.includes(grade)) return grade;
  return ITEM_GRADES.includes(fullGrade) ? fullGrade : grade;
}

export function renderItems(q) {
  const { items, itemFilter } = store.state;

  document.getElementById('itemFilterBar').innerHTML = ['전체', ...ITEM_GRADES].map(f => `
    <button class="filter-chip ${itemFilter === f ? 'active' : ''}" data-action="filter-items" data-value="${f}" aria-pressed="${itemFilter === f}">${f}</button>
  `).join('');

  const filtered = items.filter(item =>
    (itemFilter === '전체' || itemGrade(item) === itemFilter) &&
    (!q || [item.name, item.desc, item.slot, itemGrade(item)].some(t => String(t).toLowerCase().includes(q)))
  );

  document.getElementById('itemWikiGrid').innerHTML = filtered.map(item => `
    <article class="wiki-card" style="border-top-color:${gradeColor(item.grade)};">
      <div class="wiki-card-head">
        ${item.grade ? rarityBadge(item.prefix, item.grade) : '<span class="rarity-badge dim">등급 미등록</span>'}
        <span class="dim" style="font-size:11.5px;">${escapeHtml(item.slot)}</span>
      </div>
      <div class="wiki-card-name">${escapeHtml(item.name)}</div>
      <div class="wiki-card-desc">${escapeHtml(item.desc)}</div>
    </article>
  `).join('') || '<p class="empty">해당 조건의 아이템이 없습니다.</p>';
}
