// 캐릭터 시트 — 인물 삽화, 가호, 기초 스탯, 레거시, 장비
import { store } from '../store.js';
import { EQUIP_SLOTS, STAT_KEYS, SHEET_TABS } from '../config.js';
import { escapeHtml, rarityBadge, gradeColor, percent, formatCombatStats, totalStatBonus } from '../utils.js';

function textPanel(value, label) {
  return `
    <div class="sub-panel">
      <h4 class="sub-panel-label">${label}</h4>
      <div class="record-text">${escapeHtml(value || '미등록')}</div>
    </div>`;
}

function equipSlot(slot, eq = {}, locked = false) {
  if (slot.key === 'stand' && !locked && eq.skills?.length) {
    return `
      <details class="equip-slot" style="border-left-color:#e25561;">
        <summary style="cursor:pointer;">
          <span class="field-label">${escapeHtml(slot.label)}</span>
          <strong class="record-value" style="color:#ff737e;">${escapeHtml(eq.name)}</strong>
        </summary>
        ${eq.skills.map(skill => `
          <div class="record-text">
            <strong>${escapeHtml(skill.name)}</strong>
            <p>${escapeHtml(skill.description)}</p>
          </div>`).join('')}
      </details>`;
  }
  return `
    <div class="equip-slot ${locked ? 'equip-locked' : ''}"${eq.grade ? ` style="border-left-color:${gradeColor(eq.grade)};"` : ''}>
      <div class="equip-slot-head">
        <span>${escapeHtml(slot.label)}${!locked && eq.bound ? ' · 귀속' : ''}</span>
        ${locked ? '<span class="lock-label">🔒 잠김</span>' : eq.grade ? rarityBadge(eq.prefix, eq.grade) : ''}
      </div>
      <strong class="record-value">${escapeHtml(locked ? '잠금 상태' : eq.name || '미등록')}</strong>
      ${!locked && eq.effect ? `<div class="record-text">${escapeHtml(eq.effect)}</div>` : ''}
    </div>`;
}

function portrait(c, full = false) {
  return c.avatar
    ? `<img class="${full ? 'profile-portrait' : 'sheet-portrait'}" width="640" height="800" src="${escapeHtml(c.avatar)}" alt="${escapeHtml(c.name)} 프로필 삽화" />`
    : '<p class="empty">프로필 삽화 미등록</p>';
}

function legacyRecord(entry) {
  const equippedLabel = EQUIP_SLOTS.find(slot => slot.key === entry.equippedSlot)?.label;
  const labels = [entry.kind, entry.grade, entry.type ? '타입: ' + entry.type : '', equippedLabel ? equippedLabel + ' 장착' : ''].filter(Boolean);
  return `
    <article class="legacy-card">
      <div class="legacy-meta">${labels.map(label => `<span>${escapeHtml(label)}</span>`).join('')}${entry.locked ? '<span class="lock-label">🔒 잠김</span>' : ''}</div>
      <h4>${escapeHtml(entry.name)}</h4>
      ${entry.description ? `<div class="record-text">${escapeHtml(entry.description)}</div>` : ''}
    </article>`;
}


const TAB_LABELS = { equipment: '장비', skills: '스킬', inventory: '아이템', bound: '귀속' };

function progression(c) {
  return `
    <div class="progression-box">
      <div class="progression-head"><strong>LV ${escapeHtml(c.level)}</strong><span>경험치 ${escapeHtml(c.experience)}/${escapeHtml(c.experienceMax)}</span></div>
      <div class="progress-track" role="progressbar" aria-label="경험치" aria-valuemin="0" aria-valuemax="${escapeHtml(c.experienceMax)}" aria-valuenow="${escapeHtml(c.experience)}">
        <div class="progress-fill" style="width:${percent(c.experience, c.experienceMax)}%"></div>
      </div>
    </div>`;
}

function inventoryCard(item) {
  return `
    <article class="inventory-card"${item.whiteCard ? ' style="background:#fff;color:#24212a;border-color:#ddd"' : ''}>
      <div class="inventory-card-head">
        <strong class="inventory-name"${item.whiteCard ? ' style="color:inherit"' : ''}>${escapeHtml(item.name)}</strong>
        <span class="item-quantity">×${escapeHtml(item.quantity)}</span>
      </div>
      <div class="inventory-meta">
        ${item.whiteCard ? '<span class="inventory-tag" style="color:inherit">등급 ??</span>' : item.grade ? rarityBadge(item.prefix, item.grade) : ''}
        ${item.slot ? `<span class="inventory-tag">${escapeHtml(item.slot)}</span>` : ''}
        ${item.source ? `<span class="inventory-tag">${escapeHtml(item.source)}</span>` : ''}
      </div>
      ${item.desc ? `<p class="record-text"${item.whiteCard ? ' style="color:inherit"' : ''}>${escapeHtml(item.desc)}</p>` : ''}
    </article>`;
}

function inventoryPanel(c) {
  const inventory = Array.isArray(c.inventory) ? c.inventory : [];
  const legacyItems = (c.legacy || []).filter(e => e.kind === '아이템' && !e.equippedSlot);
  const count = inventory.reduce((sum, item) => sum + item.quantity, 0) + legacyItems.length;
  return `
    <div class="inventory-summary">
      <div class="coin-balance"><span class="field-label">소지금</span><strong>${escapeHtml(c.shillings)} <small>실링</small></strong></div>
      <div class="inventory-capacity"><div class="progression-head"><span>인벤토리</span><strong>${count}/${escapeHtml(c.inventoryCapacity)}개</strong></div>
        <div class="progress-track" role="progressbar" aria-label="인벤토리 사용량" aria-valuemin="0" aria-valuemax="${escapeHtml(c.inventoryCapacity)}" aria-valuenow="${count}"><div class="progress-fill inventory-fill" style="width:${percent(count, c.inventoryCapacity)}%"></div></div>
      </div>
    </div>
    ${inventory.length ? `<div class="inventory-grid">${inventory.map(inventoryCard).join('')}</div>` : ''}
    ${legacyItems.length ? `<h3 class="section-subtitle">레거시 아이템</h3><div class="legacy-list">${legacyItems.map(legacyRecord).join('')}</div>` : ''}
    ${!count ? '<p class="empty">보유 아이템이 없습니다.</p>' : ''}`;
}

const SKILL_RANK_COLORS = {
  '성급': '#7ab8ff', '왕급': '#c4a0ff', '제급': '#ffae6b', '신급': '#ffa6cf'
};

const SKILL_ELEMENTS = [
  [/현자의 해부학/, '해부학', '#ef737b'],
  [/주력 마호진/, '주력', '#bc8cf2'],
  [/빙속|빙결/, '빙', '#8de0f5'],
  [/풍속성|풍검류/, '바람', '#72d2b1'],
  [/화염|화상|불꽃 로드/, '화염', '#ff8a65'],
  [/혈속성/, '혈', '#ed7891'],
  [/월속|월계속성|월검류/, '월', '#a8a6ff'],
  [/차원이동형/, '차원 이동', '#bf9ded'],
  [/천사의 노래|스타더스트/, '천상', '#e4c786'],
  [/엑스트라 힐링/, '회복', '#81ce94']
];

function skillCard({ name, description = '', grade, type, exclusive }) {
  const record = name + '\n' + description;
  const rank = grade || record.match(/(?:초급|하급|중급|상급|성급|왕급|제급|신급)/)?.[0];
  const elements = SKILL_ELEMENTS.filter(([pattern]) => pattern.test(record));
  const primary = elements[0];
  const color = SKILL_RANK_COLORS[rank] || '#fff';
  const labels = [rank, type, ...elements.map(([, label]) => label)].filter(Boolean);
  return `
    <article class="legacy-card skill-card" style="--skill-rank:${color};--skill-element:${primary?.[2] || '#a5a0af'}">
      <h4>${escapeHtml(name)}</h4>
      ${labels.length || exclusive ? `<div class="legacy-meta">${labels.map(label => `<span>${escapeHtml(label)}</span>`).join('')}${exclusive ? '<span style="color:#dcc4ff;border-color:#9069c7">[전용술식]</span>' : ''}</div>` : ''}
      ${description ? `<div class="record-text">${escapeHtml(description)}</div>` : ''}
    </article>`;
}

function parseSkillRecords(value) {
  return (value || '').split(/\n\s*\n/).filter(block => block.trim()).map(block => {
    const lines = block.trim().split('\n');
    const requirement = lines[0].startsWith('[') && lines.length > 1 ? lines.shift() : '';
    const name = lines.shift();
    const exclusive = lines[0] === '[전용술식]';
    if (exclusive) lines.shift();
    return { name, exclusive, description: [requirement, ...lines].filter(Boolean).join('\n') };
  });
}

function sheetTabs(c, tab) {
  const legacy = c.legacy || [];
  let content;
  if (tab === 'skills') {
    const skills = legacy.filter(e => e.kind === '스킬');
    const records = parseSkillRecords(c.skills);
    content = `
      ${records.length ? `<h3 class="section-subtitle first">보유 스킬</h3><div class="legacy-list skill-list">${records.map(skillCard).join('')}</div>` : ''}
      ${skills.length ? `<h3 class="section-subtitle first">레거시 스킬</h3><div class="legacy-list">${skills.map(skillCard).join('')}</div>` : ''}
      ${c.traits ? textPanel(c.traits, '특성') : ''}
      ${!c.skills && !skills.length && !c.traits ? '<p class="empty">등록된 스킬이 없습니다.</p>' : ''}`;
  } else if (tab === 'inventory') {
    content = inventoryPanel(c);
  } else if (tab === 'bound') {
    const equipped = EQUIP_SLOTS.filter(slot => c.equipment?.[slot.key]?.bound && !c.lockedSlots?.includes(slot.key));
    const inventory = (c.inventory || []).filter(item => item.bound);
    content = equipped.length || inventory.length
      ? `<div class="equip-grid">${equipped.map(slot => equipSlot(slot, c.equipment[slot.key])).join('')}</div>${inventory.length ? `<div class="inventory-grid">${inventory.map(inventoryCard).join('')}</div>` : ''}`
      : '<p class="empty">귀속 아이템이 없습니다.</p>';
  } else {
    const equippedLegacy = legacy.filter(e => e.equippedSlot || (e.kind !== '스킬' && e.kind !== '아이템'));
    content = `
      <h3 class="section-subtitle first">장비 세트 (12칸)</h3>
      <div class="equip-grid">
        ${EQUIP_SLOTS.map(slot => equipSlot(slot, c.equipment?.[slot.key], c.lockedSlots?.includes(slot.key))).join('')}
      </div>
      ${equippedLegacy.length ? `<h3 class="section-subtitle">레거시</h3><div class="legacy-list">${equippedLegacy.map(legacyRecord).join('')}</div>` : ''}`;
  }
  return `
    <div class="sheet-tablist" role="tablist" aria-label="캐릭터 세부 정보">
      ${SHEET_TABS.map(t => `
        <button type="button" class="sheet-tab ${t === tab ? 'active' : ''}" role="tab" id="sheet-tab-${t}"
          aria-selected="${t === tab}" aria-controls="sheet-tabpanel" tabindex="${t === tab ? 0 : -1}" data-action="select-sheet-tab" data-value="${t}">${TAB_LABELS[t]}</button>
      `).join('')}
    </div>
    <section class="sheet-tabpanel" role="tabpanel" id="sheet-tabpanel" aria-labelledby="sheet-tab-${tab}" tabindex="0">${content}</section>`;
}

export function renderSheets(q) {
  const { characters, activeCharId, sheetTab } = store.state;
  const list = characters.filter(c =>
    !q || [c.name, c.alias, c.role, c.blessings].some(v => String(v || '').toLowerCase().includes(q))
  );

  document.getElementById('charList').innerHTML = list.map(c => `
    <button type="button" class="char-list-item record-select ${c.id === activeCharId ? 'active' : ''}" data-action="select-char" data-id="${escapeHtml(c.id)}" aria-pressed="${c.id === activeCharId}" aria-label="${escapeHtml(c.name + ' · ' + c.role + ' · ' + (c.soulDestroyed ? '혼멸상태' : formatCombatStats(c)))}">
      ${c.avatar ? `<span class="roster-art"><img class="roster-avatar" src="${escapeHtml(c.avatar)}" alt="" loading="lazy" />${c.symbol ? `<span class="roster-symbol" aria-hidden="true">${escapeHtml(c.symbol)}</span>` : ''}</span>` : ''}
      <span class="roster-label">
        <span class="name">${escapeHtml(c.name)}</span>
        <span class="role">${c.soulDestroyed ? '🔒 혼멸상태' : escapeHtml(c.role)}</span>
      </span>
    </button>
  `).join('') || '<p class="empty">캐릭터가 없습니다.</p>';

  const detail = document.getElementById('charDetail');
  const c = store.activeCharacter();
  if (!c) {
    detail.innerHTML = '<p class="empty">등록된 캐릭터가 없습니다.</p>';
    return;
  }
  detail.dataset.charId = c.id;
  if (c.soulDestroyed) {
    detail.innerHTML = `
      <article class="character-record">
        <div class="sheet-identity">
          <div class="sheet-art" style="position:relative">
            <div style="filter:grayscale(1) brightness(.42)">${portrait(c)}</div>
            <strong style="position:absolute;inset:0;display:grid;place-items:center;color:#ff9ca5;text-shadow:0 2px 8px #000;font-size:clamp(1rem,4vw,1.6rem)">[ 혼멸상태 ]</strong>
          </div>
          <div class="sheet-summary">
            <header class="sheet-heading"><h2>${escapeHtml(c.name)}</h2></header>
            <p class="lock-label">🔒 캐릭터 시트 잠김</p>
          </div>
        </div>
      </article>`;
    return;
  }
  detail.innerHTML = `
    <article class="character-record">
      <div class="sheet-identity">
        <div class="sheet-art">${portrait(c)}</div>
        <div class="sheet-summary">
          <header class="sheet-heading">
            <p class="sheet-role">${escapeHtml(c.role)}</p>
            <h2>${escapeHtml(c.name)}</h2>
            <p class="combat-statline">${escapeHtml(formatCombatStats(c))}</p>
            ${c.alias ? `<p class="sheet-alias">${escapeHtml(c.alias)}</p>` : ''}
          </header>
          ${progression(c)}
          <div class="sheet-facts">
            <div><span class="field-label">가호 / 신탁</span><strong class="record-value"${c.blessings === '[ 사신 신탁 ]' ? ' style="color:#ff737e"' : ''}>${escapeHtml(c.blessings || '미등록')}</strong>${c.blessings === '[ 사신 신탁 ]' ? '<small style="display:block;color:#aaa;font-size:0.75rem;margin-top:4px">전투 중 주사위 최소치 4</small>' : ''}</div>
            <div><span class="field-label">주무기</span><strong class="record-value">${escapeHtml(c.equipment?.mainWeapon?.name || '미등록')}</strong></div>
            ${c.leftEye ? `<div><span class="field-label">좌안</span><strong class="record-value">${escapeHtml(c.leftEye)}</strong></div>` : ''}
            ${c.rightEye ? `<div><span class="field-label">우안</span><strong class="record-value">${escapeHtml(c.rightEye)}</strong></div>` : ''}
          </div>
          <h3 class="section-subtitle stats-heading">기초 스탯${c.remainingStatPoints > 0 ? ` <small>잔여 스탯 ${escapeHtml(c.remainingStatPoints)}</small>` : ''}</h3>
          <div class="stat-grid first-stats">
            ${STAT_KEYS.map(k => {
              const base = c.stats?.[k];
              const bonus = totalStatBonus(c, k);
              const total = base == null && bonus === 0 ? '—' : (base ?? 0) + bonus;
              return `
                <div class="stat-box">
                  <span class="stat-label">${escapeHtml(c.resonanceAwakened && k === '마력' ? '렌(練)' : k)}</span>
                  <strong class="stat-value">${escapeHtml(total)}</strong>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>

      <div class="section-subtitle">목적</div>
      <div class="sub-panel record-text purpose-record">${escapeHtml(c.purpose || '미등록')}</div>

      ${sheetTabs(c, sheetTab)}
    </article>`;
}
