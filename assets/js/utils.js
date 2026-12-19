// ==========================================================
// utils.js — 순수 유틸리티 함수
// ==========================================================
import { GRADE_COLORS } from './config.js';

export function escapeHtml(str = '') {
  return String(str).replace(/[&<>"']/g, s => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[s]));
}

export const formatGrade = (prefix, grade) => `${prefix || ''}${grade}`;

export const gradeColor = grade => GRADE_COLORS[grade] || GRADE_COLORS['일반'];

export function rarityBadge(prefix, grade) {
  return `<span class="rarity-badge r-${escapeHtml(grade)}">${escapeHtml(formatGrade(prefix, grade))}</span>`;
}

export const uid = prefix => prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export const today = () => {
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const percent = (v, max) => (max > 0 ? Math.max(0, Math.min(100, (v / max) * 100)) : 0);

/**
 * 로그 본문을 줄 단위로 분류한다.
 *  - [판정] / [주사위] 로 시작 → dice
 *  - "이름: 대사" (콜론이 앞쪽 12자 이내) → dialogue
 *  - 그 외 → narration
 */
export function parseLogBody(raw) {
  return raw.split('\n').map(l => l.trim()).filter(Boolean).map(text => {
    if (text.startsWith('[판정]') || text.startsWith('[주사위]')) return { type: 'dice', text };
    const colonIdx = text.indexOf(':');
    if (colonIdx > 0 && colonIdx <= 12) return { type: 'dialogue', text };
    return { type: 'narration', text };
  });
}

let toastTimer;
export function toast(message) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}
