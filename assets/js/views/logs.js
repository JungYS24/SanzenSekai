// 세션 로그 아카이브 — 여신력 날짜 및 사건별 기록
import { store } from '../store.js';
import { escapeHtml, formatGoddessDate } from '../utils.js';

function castRow(label, names) {
  if (!names?.length) return '';
  return `<div class="log-cast-row"><span class="log-cast-label">${label}</span><div class="log-cast-names">${names.map(n => `<span>${escapeHtml(n)}</span>`).join('')}</div></div>`;
}

function speakerColorOf(speaker) {
  return speaker === 'clovis' ? '#f5a4cf'
    : speaker === 'doran' ? '#91d6ff'
    : speaker === 'fragment-god' ? '#83baff'
    : speaker === 'finale' || speaker === 'high-king' || speaker === 'bien-salmosa' ? '#b5b5bf'
    : speaker === 'raid-finale' ? '#90d6a0'
    : speaker === 'heretici' || speaker === 'kun-mostix' ? '#f3d477'
    : speaker === 'covetgula' ? '#c6a0ff'
    : speaker === 'alexsus' ? '#83baff'
    : speaker === 'emprio' || speaker === 'phillips-apostles' ? '#fff'
    : speaker === 'kuring' ? '#d6baff'
    : speaker === 'beatrice' ? '#ffbed9'
    : speaker === 'bloesar' ? '#91d6ff'
    : speaker === 'oracle-jubin' || speaker === 'aslan-log' ? '#ddb994'
    : speaker === 'oracle-bloesar' ? '#c6a0ff'
    : speaker === 'undertaker-heart' ? '#ffad67'
    : speaker === 'raphaela' ? '#f5a4cf'
    : speaker === 'ren-six-eyes' ? '#d6baff'
    : speaker === 'full-moon-six-eyes' ? '#ff737e'
    : speaker === 'pig-jubin' ? '#c4976a'
    : speaker === 'pig-beatrice' ? '#91d6ff'
    : speaker === 'odon' ? '#ee5a9d'
    : speaker === 'mahara' ? '#b5b5bf'
    : speaker === 'pig-heart' || speaker === 'evil-afterimage' ? '#ff737e'
    : speaker === 'lapis-log' || speaker === 'vesgor-aquila' ? '#f3d477'
    : speaker === 'elunas' || speaker === 'gel-cipher' || speaker === 'imis-aquila' ? '#bce98c' : '';
}

// 지문 속에 섞인 대사(quotes)에 화자 색을 입힌다.
function renderNarration(line) {
  return (line.quotes || []).reduce((body, quote) => {
    const text = escapeHtml(quote.text);
    return body.replace(text, () => `<em style="color:${speakerColorOf(quote.speaker)}">${text}</em>`);
  }, escapeHtml(line.text));
}

function renderLine(line) {
  const body = escapeHtml(line.text);
  if (line.type === 'image') return `<img class="log-image" src="${escapeHtml(line.src)}" alt="${body}" loading="lazy">`;
  if (line.type === 'heading') return `<h4 class="log-section-heading">${body}</h4>`;
  if (line.type === 'subheading') return `<h5 class="log-result-heading">${body}</h5>`;
  if (line.type === 'dialogue') {
    const speaker = line.speaker === 'yaldabaoth' ? ' speaker-yaldabaoth'
      : line.speaker === 'clockmaker' ? ' speaker-clockmaker'
      : line.speaker === 'joker' ? ' speaker-joker' : '';
    const speakerColor = speakerColorOf(line.speaker);
    const colorStyle = speakerColor ? ` style="color:${speakerColor}"` : '';
    return `<blockquote class="log-line dialogue${speaker}"${colorStyle}>${body}</blockquote>`;
  }
  if (line.type === 'narration') return `<p class="log-paragraph">${renderNarration(line)}</p>`;
  if (line.type === 'closing') return `<p class="log-closing">${body}</p>`;
  if (line.type === 'combat' || line.type === 'result' || line.type === 'loot') return `<div class="log-line ${escapeHtml(line.type)}">${body}</div>`;
  return `<div class="log-line ${escapeHtml(line.type)}">${body}</div>`;
}

function renderLog(l) {
  return `
    <details class="log-entry chronicle-entry log-disclosure">
      <summary class="log-summary"><span class="log-title"${l.titleTone === 'red' ? ' style="color:#ff6b76"' : ''}>${l.chapterNumber != null ? `<span class="log-chapter">${escapeHtml(l.chapterNumber)}장 · </span>` : ''}${escapeHtml(l.session)}</span></summary>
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

function renderMainActs(logs) {
  const acts = new Map();
  for (const log of logs) {
    const title = log.act || '기타 기록';
    if (!acts.has(title)) acts.set(title, []);
    acts.get(title).push(log);
  }
  return [...acts].sort(([a], [b]) => actNumber(b) - actNumber(a))
    .map(([title, chapters]) => `
      <section aria-label="${escapeHtml(title)}">
        <h3 class="log-category-title">${escapeHtml(title)}</h3>
        ${chapters.map(renderLog).join('')}
      </section>
    `).join('');
}

const SIDE_SERIES = [
  { category: 'crescent-company', title: '초승달 컴퍼니', color: '#eac96e' },
  { category: 'evening-primrose', title: '달맞이꽃', color: '#f5a4cf' },
  { category: 'special-committee', title: '화신 부활 특위', color: '#83baff' }
];

function renderSideSeries(logs) {
  return SIDE_SERIES.map(series => {
    const entries = logs.filter(log => log.category === series.category);
    if (!entries.length) return '';
    return `
      <section class="log-series-${series.category}" aria-label="${escapeHtml(series.title)}" style="--log-series-color:${series.color};--log-category-accent:${series.color}">
        <h3 class="log-category-title" style="color:var(--log-series-color)">${escapeHtml(series.title)}</h3>
        ${entries.map(renderLog).join('')}
      </section>
    `;
  }).join('');
}

export function renderLogs(q = '') {
  const groups = [
    { title: '메인', label: '메인', category: 'main' },
    { title: '사이드', label: '사이드', category: 'side-series', series: SIDE_SERIES },
    { title: '여담', label: '여담', category: 'side' },
    { title: '비차원', label: '비차원', category: 'extra-dimensional' }
  ];

  const visibleGroups = groups.map(group => ({
    ...group,
    logs: store.state.logs.filter(l => {
      const series = group.series?.find(entry => entry.category === l.category);
      return (series || (l.category || 'main') === group.category) &&
        (!q || [group.title, series?.title, l.act, group.category === 'main' ? '메인스토리' : '',
          l.session, l.chapter, l.chapterNumber != null && `${l.chapterNumber}장`, l.date,
          l.date && formatGoddessDate(l.date), l.summary, ...(l.participants || []),
          ...(l.cast || []), ...l.lines.map(x => x.text)]
          .some(value => String(value || '').toLowerCase().includes(q)));
    })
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
        ${group.series ? renderSideSeries(group.logs) : group.category === 'main' ? renderMainActs(group.logs) : group.logs.map(renderLog).join('')}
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
