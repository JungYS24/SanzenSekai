// 세션 로그 아카이브
import { store } from '../store.js';
import { escapeHtml } from '../utils.js';

export function renderLogs(q) {
  const filtered = store.state.logs.filter(l =>
    !q || l.session.toLowerCase().includes(q) || l.lines.some(x => x.text.toLowerCase().includes(q))
  );

  document.getElementById('logContainer').innerHTML = filtered.map(l => `
    <article class="log-entry">
      <div class="log-entry-head">
        <div>
          <div class="timeline-meta">${escapeHtml(l.date)}</div>
          <h3>${escapeHtml(l.session)}</h3>
        </div>
      </div>
      ${l.lines.map(x => `<div class="log-line ${escapeHtml(x.type)}">${escapeHtml(x.text)}</div>`).join('')}
    </article>
  `).join('') || (q ? '<p class="empty">일치하는 로그가 없습니다.</p>' : '<p class="empty">아직 기록된 세션이 없습니다.</p>');
}
