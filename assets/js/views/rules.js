// 규칙 설명 — 등급 서열표 + 하우스 룰 메모
import { store } from '../store.js';
import { BASE_GRADES, GRADE_PREFIXES } from '../config.js';
import { rarityBadge } from '../utils.js';

export function renderRules() {
  const ladder = document.getElementById('gradeLadder');
  if (ladder && !ladder.childElementCount) {
    ladder.innerHTML = BASE_GRADES.flatMap(g => GRADE_PREFIXES.map(p => rarityBadge(p, g))).join('<span class="dim">›</span>');
  }
  const memo = document.getElementById('rulesMemo');
  if (memo && document.activeElement !== memo) memo.value = store.state.rulesMemo || '';
}
