// ==========================================================
// store.js — 상태 보관, localStorage 저장/복원, 백업/복원
// ==========================================================
import { STORAGE_KEY, EQUIP_SLOTS, STAT_KEYS } from './config.js';
import { createDefaultState, createEmptyEquip, createEmptySlot } from './data/default-state.js';

/** 저장된 데이터의 누락 필드를 채워 구버전 데이터와 호환되게 만든다. */
function normalize(raw) {
  const base = createDefaultState();
  const s = { ...base, ...(raw || {}) };
  if (!Array.isArray(s.characters)) s.characters = base.characters;
  if (!Array.isArray(s.items)) s.items = base.items;
  if (!Array.isArray(s.logs)) s.logs = base.logs;

  s.characters.forEach(c => {
    c.stats = { ...Object.fromEntries(STAT_KEYS.map(k => [k, 10])), ...(c.stats || {}) };
    c.equipment = { ...createEmptyEquip(), ...(c.equipment || {}) };
    EQUIP_SLOTS.forEach(({ key }) => {
      c.equipment[key] = { ...createEmptySlot(), ...(c.equipment[key] || {}) };
    });
    ['hp', 'maxHp', 'mp', 'maxMp'].forEach(k => { c[k] = Number(c[k]) || 0; });
  });
  s.items.forEach(i => { i.prefix ??= ''; i.slot ??= '기타'; i.desc ??= ''; });
  s.logs.forEach(l => { if (!Array.isArray(l.lines)) l.lines = []; });
  return s;
}

function load() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return normalize(JSON.parse(saved));
  } catch (e) {
    console.error('저장된 데이터를 불러오지 못했습니다:', e);
  }
  return createDefaultState();
}

export const store = {
  state: load(),

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      return true;
    } catch (e) {
      // 용량 초과(주로 큰 프로필 이미지) 등
      console.error('저장 실패:', e);
      return false;
    }
  },

  replace(raw) {
    this.state = normalize(raw);
    this.save();
  },

  reset() {
    this.state = createDefaultState();
    this.save();
  },

  findCharacter(id) {
    return this.state.characters.find(c => c.id === id);
  },

  activeCharacter() {
    return this.findCharacter(this.state.activeCharId) || this.state.characters[0];
  }
};

export function exportJson() {
  const blob = new Blob([JSON.stringify(store.state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `crimson-archive-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function importJson(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data || typeof data !== 'object' || !Array.isArray(data.characters)) {
          throw new Error('크림슨 아카이브 백업 파일 형식이 아닙니다.');
        }
        store.replace(data);
        resolve();
      } catch (e) {
        reject(e);
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}
