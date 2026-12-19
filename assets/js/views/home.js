// 대시보드 — 최근 로그 3개, 등록 캐릭터
import { store } from '../store.js';
import { escapeHtml } from '../utils.js';

export function renderHome() {
  const { logs, characters } = store.state;

  document.getElementById('homeLogList').innerHTML = logs.slice(0, 3).map(l => `
    <a class="timeline-item" href="#/logs">
      <div class="timeline-meta">${escapeHtml(l.date)}</div>
      <div class="timeline-title">${escapeHtml(l.session)}</div>
      <div class="timeline-desc">${escapeHtml(l.lines[0]?.text || '')}</div>
    </a>
  `).join('') || '<p class="empty">아직 기록된 세션이 없습니다.</p>';

  document.getElementById('homeCharList').innerHTML = characters.map(c => `
    <button type="button" class="timeline-item record-select" data-action="open-char" data-id="${escapeHtml(c.id)}">
      ${c.avatar ? `<img class="roster-avatar" src="${escapeHtml(c.avatar)}" alt="" loading="lazy" />` : ''}
      <span class="roster-label">
        <span class="timeline-title">${escapeHtml(c.name)}</span>
        <span class="timeline-desc">${escapeHtml(c.role)}${c.hp != null && c.maxHp != null ? ` · HP ${c.hp}/${c.maxHp}` : ''}${c.mp != null && c.maxMp != null ? ` · MP ${c.mp}/${c.maxMp}` : ''}</span>
      </span>
    </button>
  `).join('') || '<p class="empty">등록된 캐릭터가 없습니다.</p>';
}
