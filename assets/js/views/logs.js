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

let activeLogGroup;

function actNumber(title) {
  return Number(/^(\d+)막/.exec(title)?.[1] ?? -1);
}

export function renderLogs(q = '') {
  const main = new Map();
  const side = [];
  const extraDimensional = [];
  const specialCommittee = [];
  for (const log of store.state.logs) {
    if (log.category === 'special-committee') {
      specialCommittee.push(log);
      continue;
    }
    if (log.category === 'extra-dimensional') {
      extraDimensional.push(log);
      continue;
    }
    if (log.category === 'side') {
      side.push(log);
      continue;
    }
    const act = log.act || '기타 기록';
    if (!main.has(act)) main.set(act, []);
    main.get(act).push(log);
  }

  const groups = [...main].sort(([a], [b]) => actNumber(b) - actNumber(a))
    .map(([title, logs]) => ({ title, label: /^\d+막/.exec(title)?.[0] || title, logs, category: 'main' }));
  if (side.length) groups.push({ title: '여담', label: '여담', logs: side, category: 'side' });

  if (extraDimensional.length) groups.push({
    title: '비차원', label: '비차원', logs: extraDimensional, category: 'extra-dimensional'
  });

  if (specialCommittee.length) groups.push({
    title: '특위', label: '특위', logs: specialCommittee, category: 'special-committee'
  });

  const visibleGroups = groups.map(group => ({
    ...group,
    logs: group.logs.filter(l =>
      !q || [group.title, group.label, group.category === 'main' ? '메인스토리' : '',
        l.session, l.chapter, l.chapterNumber != null && `${l.chapterNumber}장`, l.date,
        l.date && formatGoddessDate(l.date), l.summary, ...(l.participants || []),
        ...(l.cast || []), ...l.lines.map(x => x.text)]
        .some(value => String(value || '').toLowerCase().includes(q)))
  })).filter(group => group.logs.length);

  const container = document.getElementById('logContainer');
  if (!visibleGroups.length) {
    container.innerHTML = q ? '<p class="empty">일치하는 로그가 없습니다.</p>' : '<p class="empty">아직 기록된 세션이 없습니다.</p>';
    return;
  }

  const selected = visibleGroups.find(group => group.title === activeLogGroup) || visibleGroups[0];
  container.innerHTML = `
    <div class="log-tabs" role="group" aria-label="세션 로그 분류">
      ${visibleGroups.map((group, index) => `
        <button type="button" class="log-tab log-tab-${group.category}" aria-pressed="${group === selected}"
          aria-controls="log-group-${index}">${escapeHtml(group.label)}</button>
      `).join('')}
    </div>
    ${visibleGroups.map((group, index) => `
      <section id="log-group-${index}" class="log-category log-category-${group.category}"
        aria-label="${escapeHtml(group.title)}"${group === selected ? '' : ' hidden'}>
        ${group.category === 'main' ? `<h3 class="log-category-title">${escapeHtml(group.title)}</h3>` : ''}
        ${group.logs.map(renderLog).join('')}
      </section>
    `).join('')}
  `;

  const buttons = container.querySelectorAll('.log-tab');
  const panels = container.querySelectorAll('.log-category');
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      activeLogGroup = visibleGroups[index].title;
      buttons.forEach((tab, i) => {
        tab.setAttribute('aria-pressed', String(i === index));
        panels[i].hidden = i !== index;
      });
    });
  });
}
