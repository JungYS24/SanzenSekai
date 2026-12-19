// 캐릭터 시트 — 목록 + 상세(프로필, HP/MP, 능력치, 스킬/특성/소지품, 장비 12칸)
import { store } from '../store.js';
import { EQUIP_SLOTS, BASE_GRADES } from '../config.js';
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
      <div class="gauge-controls">
        ${[-5, -1, 1, 5].map(d => `<button class="mini-btn" data-action="gauge" data-field="${field}" data-delta="${d}">${d > 0 ? '+' : ''}${d}</button>`).join('')}
        <label class="gauge-max">최대 <input class="field-input" type="number" min="0" value="${c[maxField]}" data-bind="max" data-field="${maxField}" /></label>
      </div>
    </div>`;
}

function textPanel(c, key, label, placeholder) {
  return `
    <div class="sub-panel">
      <label class="sub-panel-label">${label}</label>
      <textarea rows="4" data-bind="text" data-field="${key}" placeholder="${placeholder}">${escapeHtml(c[key] || '')}</textarea>
    </div>`;
}

function equipSlot(slot, eq) {
  return `
    <div class="equip-slot" style="border-left-color:${gradeColor(eq.grade)};">
      <div class="equip-slot-head">
        <span>${escapeHtml(slot.label)}</span>
        ${rarityBadge(eq.prefix, eq.grade)}
      </div>
      <input class="field-input" value="${escapeHtml(eq.name)}" placeholder="장비 이름" data-bind="equip" data-slot="${slot.key}" data-field="name" />
      <div class="equip-row">
        <select class="field-select" data-bind="equip" data-slot="${slot.key}" data-field="prefix" aria-label="${slot.label} 접두사">
          <option value="" ${eq.prefix === '' ? 'selected' : ''}>기본</option>
          <option value="준" ${eq.prefix === '준' ? 'selected' : ''}>준</option>
          <option value="초" ${eq.prefix === '초' ? 'selected' : ''}>초</option>
        </select>
        <select class="field-select" data-bind="equip" data-slot="${slot.key}" data-field="grade" aria-label="${slot.label} 등급">
          ${BASE_GRADES.map(g => `<option value="${g}" ${eq.grade === g ? 'selected' : ''}>${g}</option>`).join('')}
        </select>
      </div>
      <input class="field-input" value="${escapeHtml(eq.effect)}" placeholder="효과 / 메모" data-bind="equip" data-slot="${slot.key}" data-field="effect" />
    </div>`;
}

export function renderSheets(q) {
  const { characters, activeCharId } = store.state;
  const list = characters.filter(c =>
    !q || c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q)
  );

  document.getElementById('charList').innerHTML = list.map(c => `
    <div class="char-list-item ${c.id === activeCharId ? 'active' : ''}" data-action="select-char" data-id="${escapeHtml(c.id)}">
      <div class="name">${escapeHtml(c.name)}</div>
      <div class="role">${escapeHtml(c.role)}</div>
    </div>
  `).join('') || '<p class="empty">캐릭터가 없습니다.</p>';

  const detail = document.getElementById('charDetail');
  const c = store.activeCharacter();
  if (!c) {
    detail.innerHTML = '<p class="empty">왼쪽의 + 버튼으로 캐릭터를 추가하세요.</p>';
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
        <div class="avatar-actions">
          <label>파일 업로드<input type="file" accept="image/*" class="sr-only" data-bind="avatar-file" /></label>
          <button type="button" data-action="avatar-url">URL</button>
        </div>
      </div>

      <div>
        <div class="two-col" style="margin-bottom:14px;">
          <div>
            <label class="field-label">이름</label>
            <input class="field-input" value="${escapeHtml(c.name)}" data-bind="field" data-field="name" />
          </div>
          <div>
            <label class="field-label">역할 / 칭호</label>
            <input class="field-input" value="${escapeHtml(c.role)}" data-bind="field" data-field="role" />
          </div>
        </div>

        <div class="two-col" style="gap:14px;">
          ${gaugeBlock(c, 'hp', 'HP', 'bar-fill-hp')}
          ${gaugeBlock(c, 'mp', 'MP', 'bar-fill-mp')}
        </div>

        <div class="stat-grid">
          ${Object.entries(c.stats).map(([k, v]) => `
            <div class="stat-box">
              <label>${escapeHtml(k)}</label>
              <input type="number" value="${Number(v) || 0}" data-bind="stat" data-field="${escapeHtml(k)}" aria-label="${escapeHtml(k)}" />
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="section-subtitle">보유 스킬 · 특성 · 보유 아이템</div>
    <div class="triple-grid">
      ${textPanel(c, 'skills', '보유 스킬', '스킬 목록 입력')}
      ${textPanel(c, 'traits', '특성', '특성 입력')}
      ${textPanel(c, 'inventory', '보유 아이템', '소지품 입력')}
    </div>

    <div class="section-subtitle">장비 세트 (12칸)</div>
    <div class="equip-grid">
      ${EQUIP_SLOTS.map(slot => equipSlot(slot, c.equipment[slot.key])).join('')}
    </div>

    <div class="sheet-footer">
      <button class="btn btn-danger" data-action="delete-char">이 캐릭터 삭제</button>
    </div>
  `;
}
