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

// 여신력: 현실의 2023-06-10(한국 기준 날짜) = 여신력 500년 1월 1일.
// 현실의 날짜가 하루 지날 때마다 여신력의 새해가 시작됩니다.
const GODDESS_ANCHOR = Date.UTC(2023, 5, 10);
const GODDESS_YEAR = 500;
export function formatGoddessDate(date) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date || ''));
  if (!match) return String(date || '');
  const [, y, m, d] = match;
  const value = Date.UTC(Number(y), Number(m) - 1, Number(d));
  const parsed = new Date(value);
  if (parsed.getUTCFullYear() !== Number(y) || parsed.getUTCMonth() !== Number(m) - 1 || parsed.getUTCDate() !== Number(d)) return String(date);
  const years = (value - GODDESS_ANCHOR) / 86400000;
  return `여신력 ${GODDESS_YEAR + years}년 1월 1일`;
}

// 공개 캐릭터 시트의 현재 전투 상태. HP·MP 최대치는 기초 스탯을 참조합니다.
export function equipmentStatBonus(character, stat) {
  return Object.values(character.equipment || {}).reduce(
    (total, item) => total + (item?.statBonuses?.[stat] ?? 0), 0
  );
}

export function totalStatBonus(character, stat) {
  return equipmentStatBonus(character, stat) + (character.passiveStatBonuses?.[stat] ?? 0);
}

export function formatCombatStats(c) {
  const value = n => n == null ? '—' : String(n);
  const hpBonus = totalStatBonus(c, '체력');
  const baseHP = c.maxHP ?? c.stats?.['체력'];
  const currentHP = c.currentHP == null ? c.currentHP : c.currentHP + hpBonus;
  const maxHP = baseHP == null ? baseHP : baseHP + hpBonus;
  const hp = value(currentHP) + '/' + value(maxHP);
  const mpBonus = totalStatBonus(c, '마력');
  const baseMP = c.stats?.['마력'];
  const currentMP = c.currentMP == null ? c.currentMP : c.currentMP + mpBonus;
  const maxMP = baseMP == null ? baseMP : baseMP + mpBonus;
  const mp = value(currentMP) + '/' + value(maxMP);
  if (c.resonanceAwakened) {
    const stats = ['공격력', '체력', '민첩'].map(key => {
      const bonus = totalStatBonus(c, key);
      const base = c.stats?.[key];
      return base == null && bonus === 0 ? null : (base ?? 0) + bonus;
    });
    const khpBonus = c.khpBonus ?? 0;
    const maxKHP = stats.some(stat => stat == null)
      ? null : Math.round(stats.reduce((sum, stat) => sum + stat, 0) / 3) + khpBonus;
    const currentKHP = c.currentKHP == null ? maxKHP : Math.round(c.currentKHP) + khpBonus;
    const khp = value(currentKHP) + '/' + value(maxKHP);
    const ren = value(currentMP ?? maxMP) + '/' + value(maxMP);
    return [c.symbol, 'KHP ' + khp + ' R:' + ren].filter(Boolean).join(' ');
  }
  const baseAttack = c.combatAttack ?? c.stats?.['공격력'];
  const attack = baseAttack == null ? baseAttack : baseAttack + totalStatBonus(c, '공격력');
  return [c.symbol, 'HP' + hp + ' · A' + value(attack) + ' · M' + mp].filter(Boolean).join(' ');
}
