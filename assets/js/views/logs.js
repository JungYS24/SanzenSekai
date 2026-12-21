// 세션 로그 아카이브 — 여신력 날짜 및 사건별 기록
import { store } from '../store.js';
import { escapeHtml, formatGoddessDate } from '../utils.js';

function castRow(label, names) {
  if (!names?.length) return '';
  return `<div class="log-cast-row"><span class="log-cast-label">${label}</span><div class="log-cast-names">${names.map(n => `<span>${escapeHtml(n)}</span>`).join('')}</div></div>`;
}

function renderLine(line) {
  const body = escapeHtml(line.text);
  if (line.type === 'heading') return `<h4 class="log-section-heading">${body}</h4>`;
  if (line.type === 'subheading') return `<h5 class="log-result-heading">${body}</h5>`;
  if (line.type === 'dialogue') return `<blockquote class="log-line dialogue">${body}</blockquote>`;
  if (line.type === 'narration') return `<p class="log-paragraph">${body}</p>`;
  if (line.type === 'closing') return `<p class="log-closing">${body}</p>`;
  if (line.type === 'combat' || line.type === 'result' || line.type === 'loot') return `<div class="log-line ${escapeHtml(line.type)}">${body}</div>`;
  return `<div class="log-line ${escapeHtml(line.type)}">${body}</div>`;
}

function renderLog(l) {
  return `
    <details class="log-entry chronicle-entry log-disclosure">
      <summary class="log-summary"><span class="log-title">${l.chapterNumber != null ? `<span class="log-chapter">${escapeHtml(l.chapterNumber)}장 · </span>` : ''}${escapeHtml(l.session)}</span></summary>
      <div class="log-expanded">
        <header class="log-entry-head">
          <div class="log-heading">
            ${l.chapter ? `<div class="log-chapter">${escapeHtml(l.chapter)}</div>` : ''}
            ${l.date ? `<div class="timeline-meta log-date">${escapeHtml(formatGoddessDate(l.date))}</div>` : ''}
          </div>
        </header>
        ${l.participants?.length || l.cast?.length ? `<div class="log-cast">${castRow('참여 귀인', l.participants)}${castRow('등장 인물', l.cast)}</div>` : ''}
        <div class="log-body">${l.lines.map(renderLine).join('')}</div>
      </div>
    </details>
  `;
}

const LOG_CATEGORIES = [
  { id: 'main', title: '메인스토리' },
  { id: 'side', title: '여담' }
];

function renderArchiveGroup(title, cards, open = false) {
  return `
    <details class="log-entry log-disclosure"${open ? ' open' : ''}>
      <summary class="log-summary"><span class="log-title">${escapeHtml(title)}</span></summary>
      <div class="log-expanded">${cards}</div>
    </details>
  `;
}

function actNumber(title) {
  return Number(/^(\d+)막/.exec(title)?.[1] ?? -1);
}

function renderLogGroups(logs, searching) {
  const groups = new Map();
  for (const log of logs) {
    const act = log.act || '';
    if (!groups.has(act)) groups.set(act, []);
    groups.get(act).push(log);
  }
  return [...groups].sort(([a], [b]) => actNumber(b) - actNumber(a))
    .map(([act, entries]) => {
      const cards = entries.map(renderLog).join('');
      if (!act) return cards;
      if (entries.some(log => log.actComplete)) {
        const number = actNumber(act);
        const label = number < 0 ? act : `${number}막`;
        const title = act.slice(label.length).trim() || act;
        return `<section class="completed-act">
          <h3 class="log-category-title">${escapeHtml(label)}</h3>
          ${renderArchiveGroup(title, cards, searching)}
        </section>`;
      }
      return `<section><h3 class="log-category-title">${escapeHtml(act)}</h3>${cards}</section>`;
    }).join('');
}

export function renderLogs(q = '') {
  const sections = LOG_CATEGORIES.map(({ id, title }) => {
    const logs = store.state.logs.filter(l =>
      (l.category || 'main') === id &&
      (!q || [title, l.act, l.chapterNumber != null && `${l.chapterNumber}장`, l.session, l.chapter, l.date, l.date && formatGoddessDate(l.date), l.summary,
        ...(l.participants || []), ...(l.cast || []), ...l.lines.map(x => x.text)]
        .some(value => String(value || '').toLowerCase().includes(q)))
    );
    if (!logs.length) return '';
    if (id === 'side') {
      return `<section class="log-category log-category-side">${renderArchiveGroup(title, logs.map(renderLog).join(''), Boolean(q))}</section>`;
    }
    return `
      <section class="log-category log-category-${id}" aria-labelledby="log-category-${id}">
        <h2 id="log-category-${id}" class="log-category-title">${title}</h2>
        ${renderLogGroups(logs, Boolean(q))}
      </section>
    `;
  }).join('');
  document.getElementById('logContainer').innerHTML = sections ||
    (q ? '<p class="empty">일치하는 로그가 없습니다.</p>' : '<p class="empty">아직 기록된 세션이 없습니다.</p>');
}
