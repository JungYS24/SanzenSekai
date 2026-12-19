// 캐릭터 시트 — 인물 삽화, 가호, 기초 스탯, 레거시, 장비
import { store } from '../store.js';
import { EQUIP_SLOTS, STAT_KEYS } from '../config.js';
import { escapeHtml, rarityBadge, gradeColor } from '../utils.js';

function textPanel(value, label) {
  return `
    <div class="sub-panel">
      <h4 class="sub-panel-label">${label}</h4>
      <div class="record-text">${escapeHtml(value || '미등록')}</div>
    </div>`;
}

function equipSlot(slot, eq = {}, locked = false) {
  return `
    <div class="equip-slot ${locked ? 'equip-locked' : ''}"${eq.grade ? ` style="border-left-color:${gradeColor(eq.grade)};"` : ''}>
      <div class="equip-slot-head">
        <span>${escapeHtml(slot.label)}</span>
        ${locked ? '<span class="lock-label">🔒 잠김</span>' : eq.grade ? rarityBadge(eq.prefix, eq.grade) : ''}
      </div>
      <strong class="record-value">${escapeHtml(locked ? '잠금 상태' : eq.name || '미등록')}</strong>
      ${!locked && eq.effect ? `<div class="record-text">${escapeHtml(eq.effect)}</div>` : ''}
    </div>`;
}

function portrait(c, full = false) {
  return c.avatar
    ? `<img class="${full ? 'profile-portrait' : 'sheet-portrait'}" src="${escapeHtml(c.avatar)}" alt="${escapeHtml(c.name)} 프로필 삽화" />`
    : '<p class="empty">프로필 삽화 미등록</p>';
}

function legacyRecord(entry) {
  const labels = [entry.kind, entry.grade, entry.type ? '타입: ' + entry.type : ''].filter(Boolean);
  return `
    <article class="legacy-card">
      <div class="legacy-meta">${labels.map(label => `<span>${escapeHtml(label)}</span>`).join('')}${entry.locked ? '<span class="lock-label">🔒 잠김</span>' : ''}</div>
      <h4>${escapeHtml(entry.name)}</h4>
      ${entry.description ? `<div class="record-text">${escapeHtml(entry.description)}</div>` : ''}
    </article>`;
}

export function renderSheets(q) {
  const { characters, activeCharId } = store.state;
  const list = characters.filter(c =>
    !q || [c.name, c.alias, c.role, c.blessings].some(v => String(v || '').toLowerCase().includes(q))
  );

  document.getElementById('charList').innerHTML = list.map(c => `
    <button type="button" class="char-list-item record-select ${c.id === activeCharId ? 'active' : ''}" data-action="select-char" data-id="${escapeHtml(c.id)}" aria-pressed="${c.id === activeCharId}">
      ${c.avatar ? `<img class="roster-avatar" src="${escapeHtml(c.avatar)}" alt="" loading="lazy" />` : ''}
      <span class="roster-label">
        <span class="name">${escapeHtml(c.name)}</span>
        <span class="role">${escapeHtml(c.role)}</span>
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
  const hasSheetData = Object.values(c.stats || {}).some(v => v != null)
    || Boolean(c.blessings || c.purpose || c.skills || c.traits || c.inventory || c.legacy?.length || c.lockedSlots?.length)
    || Object.values(c.equipment || {}).some(eq => eq.name || eq.effect);
  if (!hasSheetData) {
    detail.innerHTML = `
      <article class="portrait-profile">
        <header class="portrait-heading">
          <h2>${escapeHtml(c.name)}</h2>
          <p>${escapeHtml(c.role)}</p>
        </header>
        ${portrait(c, true)}
        <p class="profile-pending">세부 정보 미등록</p>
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
            ${c.alias ? `<p class="sheet-alias">${escapeHtml(c.alias)}</p>` : ''}
          </header>
          <div class="sheet-facts">
            <div><span class="field-label">가호 / 신탁</span><strong class="record-value">${escapeHtml(c.blessings || '미등록')}</strong></div>
            <div><span class="field-label">주무기</span><strong class="record-value">${escapeHtml(c.equipment?.mainWeapon?.name || '미등록')}</strong></div>
          </div>
          <h3 class="section-subtitle stats-heading">기초 스탯${c.statMethod ? ` <small>${escapeHtml(c.statMethod)}</small>` : ''}</h3>
          <div class="stat-grid first-stats">
            ${STAT_KEYS.map(k => `
              <div class="stat-box">
                <span class="stat-label">${escapeHtml(k)}</span>
                <strong class="stat-value">${c.stats?.[k] == null ? '—' : escapeHtml(c.stats[k])}</strong>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="section-subtitle">목적</div>
      <div class="sub-panel record-text purpose-record">${escapeHtml(c.purpose || '미등록')}</div>

      ${c.legacy?.length ? `<div class="section-subtitle">레거시</div><div class="legacy-list">${c.legacy.map(legacyRecord).join('')}</div>` : ''}

      <div class="section-subtitle">보유 스킬 · 특성 · 보유 아이템</div>
      <div class="triple-grid">
        ${textPanel(c.skills, '보유 스킬')}
        ${textPanel(c.traits, '특성')}
        ${textPanel(c.inventory, '보유 아이템')}
      </div>

      <div class="section-subtitle">장비 세트 (12칸)</div>
      <div class="equip-grid">
        ${EQUIP_SLOTS.map(slot => equipSlot(slot, c.equipment?.[slot.key], c.lockedSlots?.includes(slot.key))).join('')}
      </div>
    </article>`;
}
