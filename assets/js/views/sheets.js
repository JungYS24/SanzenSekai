// 캐릭터 시트 — 목록 + 상세(프로필, HP/MP, 능력치, 스킬/특성/소지품, 장비 12칸)
import { store } from '../store.js';
import { EQUIP_SLOTS } from '../config.js';
import { escapeHtml, rarityBadge, gradeColor, percent } from '../utils.js';

function gaugeBlock(c, field, label, fillClass) {
  const maxField = field === 'hp' ? 'maxHp' : 'maxMp';
  return `
    <div>
      <div class="bar-row">
        <span>${label}</span>
        <div class="bar-track"><div class="${fillClass}" style="width:${percent(c[field], c[maxField])}%"></div></div>
        <span>${c[field]}/${c[maxField]}</span>
      </div>
    </div>`;
}

function textPanel(c, key, label) {
  return `
    <div class="sub-panel">
      <h4 class="sub-panel-label">${label}</h4>
      <div class="record-text">${escapeHtml(c[key] || '미등록')}</div>
    </div>`;
}

function equipSlot(slot, eq) {
  return `
    <div class="equip-slot" style="border-left-color:${gradeColor(eq.grade)};">
      <div class="equip-slot-head">
        <span>${escapeHtml(slot.label)}</span>
        ${rarityBadge(eq.prefix, eq.grade)}
      </div>
      <strong class="record-value">${escapeHtml(eq.name || '미착용')}</strong>
      ${eq.effect ? `<div class="record-text">${escapeHtml(eq.effect)}</div>` : ''}
    </div>`;
}

export function renderSheets(q) {
  const { characters, activeCharId } = store.state;
  const list = characters.filter(c =>
    !q || c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q)
  );

  document.getElementById('charList').innerHTML = list.map(c => `
    <button type="button" class="char-list-item record-select ${c.id === activeCharId ? 'active' : ''}" data-action="select-char" data-id="${escapeHtml(c.id)}" aria-pressed="${c.id === activeCharId}">
      <span class="name">${escapeHtml(c.name)}</span>
      <span class="role">${escapeHtml(c.role)}</span>
    </button>
  `).join('') || '<p class="empty">캐릭터가 없습니다.</p>';

  const detail = document.getElementById('charDetail');
  const c = store.activeCharacter();
  if (!c) {
    detail.innerHTML = '<p class="empty">등록된 캐릭터가 없습니다.</p>';
    return;
  }
  detail.dataset.charId = c.id;

  detail.innerHTML = `
    <div class="char-header-grid">
      <div>
        <div class="avatar-box">
          ${c.avatar
            ? `<img src="${escapeHtml(c.avatar)}" alt="${escapeHtml(c.name)} 프로필" />`
            : '<div class="avatar-placeholder">프로필 사진<br/>미등록</div>'}
        </div>
      </div>

      <div>
        <div class="two-col" style="margin-bottom:14px;">
          <div>
            <div class="field-label">이름</div>
            <strong class="record-value">${escapeHtml(c.name)}</strong>
          </div>
          <div>
            <div class="field-label">역할 / 칭호</div>
            <strong class="record-value">${escapeHtml(c.role)}</strong>
          </div>
        </div>

        <div class="two-col" style="gap:14px;">
          ${gaugeBlock(c, 'hp', 'HP', 'bar-fill-hp')}
          ${gaugeBlock(c, 'mp', 'MP', 'bar-fill-mp')}
        </div>

        <div class="stat-grid">
          ${Object.entries(c.stats).map(([k, v]) => `
            <div class="stat-box">
              <span class="stat-label">${escapeHtml(k)}</span>
              <strong class="stat-value">${Number(v) || 0}</strong>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="section-subtitle">보유 스킬 · 특성 · 보유 아이템</div>
    <div class="triple-grid">
      ${textPanel(c, 'skills', '보유 스킬')}
      ${textPanel(c, 'traits', '특성')}
      ${textPanel(c, 'inventory', '보유 아이템')}
    </div>

    <div class="section-subtitle">장비 세트 (12칸)</div>
    <div class="equip-grid">
      ${EQUIP_SLOTS.map(slot => equipSlot(slot, c.equipment[slot.key])).join('')}
    </div>

  `;
}
