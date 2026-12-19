// ==========================================================
// main.js — 앱 진입점: 렌더링 조립 + 이벤트 위임
// ==========================================================
import { store, exportJson, importJson } from './store.js';
import { startRouter, navigate, currentView } from './router.js';
import { openModal, closeModal, openAvatarUrlModal, initModals } from './modals.js';
import { createCharacter } from './data/default-state.js';
import { toast } from './utils.js';
import { renderHome } from './views/home.js';
import { renderLogs } from './views/logs.js';
import { renderSheets } from './views/sheets.js';
import { renderItems } from './views/items.js';
import { renderRules } from './views/rules.js';

const searchInput = document.getElementById('searchInput');
const query = () => searchInput.value.trim().toLowerCase();

const RENDERERS = {
  home: renderHome,
  logs: renderLogs,
  sheets: renderSheets,
  items: renderItems,
  rules: renderRules
};

function renderBadges() {
  const { logs, characters, items } = store.state;
  document.getElementById('logCountBadge').textContent = logs.length;
  document.getElementById('charCountBadge').textContent = characters.length;
  document.getElementById('itemCountBadge').textContent = items.length;
}

/** 현재 화면만 다시 그린다. */
function render(view = currentView()) {
  renderBadges();
  RENDERERS[view]?.(query());
}

function persist(rerender = true) {
  if (!store.save()) toast('저장 공간이 부족합니다. 프로필 이미지를 URL 방식으로 바꿔 보세요.');
  if (rerender) render();
}

// ---------- 이미지 업로드: 브라우저 저장 용량을 아끼기 위해 축소 ----------
function readImageResized(file, maxSize = 360) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('이미지를 읽을 수 없습니다.'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// ---------- 클릭 액션 (data-action) ----------
const ACTIONS = {
  'nav': el => navigate(el.dataset.view),
  'open-log-modal': () => openModal('logModal'),
  'open-item-modal': () => openModal('itemModal'),
  'close-modal': el => closeModal(el.closest('.modal-backdrop').id),
  'export-json': () => exportJson(),
  'import-json': () => document.getElementById('importInput').click(),

  'open-char': el => { store.state.activeCharId = el.dataset.id; persist(false); navigate('sheets'); },
  'select-char': el => { store.state.activeCharId = el.dataset.id; persist(); },
  'add-char': () => {
    const c = createCharacter();
    store.state.characters.push(c);
    store.state.activeCharId = c.id;
    persist();
  },
  'delete-char': () => {
    const c = store.activeCharacter();
    if (!c || !confirm(`'${c.name}' 캐릭터를 삭제할까요? 되돌릴 수 없습니다.`)) return;
    store.state.characters = store.state.characters.filter(x => x.id !== c.id);
    store.state.activeCharId = store.state.characters[0]?.id || '';
    persist();
  },
  'gauge': el => {
    const c = store.activeCharacter();
    if (!c) return;
    const field = el.dataset.field;
    const max = field === 'hp' ? c.maxHp : c.maxMp;
    c[field] = Math.max(0, Math.min(max, c[field] + Number(el.dataset.delta)));
    persist();
  },
  'avatar-url': () => openAvatarUrlModal(),

  'filter-items': el => { store.state.itemFilter = el.dataset.value; persist(); },
  'delete-item': el => {
    if (!confirm('이 아이템을 위키에서 삭제할까요?')) return;
    store.state.items = store.state.items.filter(i => i.id !== el.dataset.id);
    persist();
  },
  'delete-log': el => {
    if (!confirm('이 세션 로그를 삭제할까요?')) return;
    store.state.logs = store.state.logs.filter(l => l.id !== el.dataset.id);
    persist();
  },
  'reset-data': () => {
    if (!confirm('모든 데이터를 샘플 상태로 초기화할까요? 먼저 JSON 백업을 권장합니다.')) return;
    store.reset();
    render();
    toast('초기화했습니다.');
  }
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const fn = ACTIONS[el.dataset.action];
  if (fn) { e.preventDefault(); fn(el, e); }
});

// ---------- 캐릭터 시트 입력 바인딩 (data-bind) ----------
document.getElementById('charDetail').addEventListener('change', async e => {
  const el = e.target;
  const c = store.activeCharacter();
  if (!c || !el.dataset.bind) return;
  const f = el.dataset.field;

  switch (el.dataset.bind) {
    case 'field':
      c[f] = el.value;
      persist();          // 목록의 이름/역할도 갱신
      break;
    case 'text':
      c[f] = el.value;
      persist(false);
      break;
    case 'stat':
      c.stats[f] = Number(el.value) || 0;
      persist(false);
      break;
    case 'max': {
      c[f] = Math.max(0, Number(el.value) || 0);
      const cur = f === 'maxHp' ? 'hp' : 'mp';
      c[cur] = Math.min(c[cur], c[f]);
      persist();
      break;
    }
    case 'equip':
      c.equipment[el.dataset.slot][f] = el.value;
      persist(f === 'grade' || f === 'prefix');
      break;
    case 'avatar-file': {
      const file = el.files?.[0];
      if (!file) return;
      try {
        c.avatar = await readImageResized(file);
        persist();
      } catch (err) {
        toast(err.message);
      }
      break;
    }
  }
});

// ---------- 규칙 메모 자동 저장 ----------
let memoTimer;
document.getElementById('rulesMemo').addEventListener('input', e => {
  store.state.rulesMemo = e.target.value;
  clearTimeout(memoTimer);
  memoTimer = setTimeout(() => persist(false), 400);
});

// ---------- 백업 복원 ----------
document.getElementById('importInput').addEventListener('change', async e => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (!confirm('현재 데이터를 백업 파일 내용으로 덮어쓸까요?')) { e.target.value = ''; return; }
  try {
    await importJson(file);
    render();
    toast('백업을 불러왔습니다.');
  } catch (err) {
    toast(`불러오기 실패: ${err.message}`);
  }
  e.target.value = '';
});

// ---------- 검색 ----------
searchInput.addEventListener('input', () => render());

// ---------- 시작 ----------
initModals({
  onLogSaved: () => navigate('logs'),
  onItemSaved: () => render(),
  onAvatarSaved: () => render()
});
startRouter(view => render(view));
