// ==========================================================
// modals.js — 모달 열기/닫기 + 폼 제출 처리
// ==========================================================
import { store } from './store.js';
import { parseLogBody, today, uid, toast } from './utils.js';

export function openModal(id) {
  const el = document.getElementById(id);
  el.classList.add('open');
  el.querySelector('input:not([type=hidden]), textarea')?.focus();
}

export function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

export function closeAllModals() {
  document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
}

export function openAvatarUrlModal() {
  const c = store.activeCharacter();
  if (!c) return;
  document.getElementById('avatarModalUrl').value = c.avatar && !c.avatar.startsWith('data:') ? c.avatar : '';
  openModal('avatarModal');
}

/** onAfter: 저장 후 다시 그리기 등 후처리 */
export function initModals({ onLogSaved, onItemSaved, onAvatarSaved }) {
  // 배경 클릭 / ESC 로 닫기
  document.querySelectorAll('.modal-backdrop').forEach(bd => {
    bd.addEventListener('click', e => { if (e.target === bd) bd.classList.remove('open'); });
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAllModals(); });

  document.getElementById('logForm').addEventListener('submit', e => {
    e.preventDefault();
    const session = document.getElementById('logModalTitle').value.trim();
    const raw = document.getElementById('logModalBody').value.trim();
    if (!session || !raw) return;
    store.state.logs.unshift({ id: uid('l'), session, date: today(), lines: parseLogBody(raw) });
    store.save();
    e.target.reset();
    closeModal('logModal');
    toast('세션 로그를 저장했습니다.');
    onLogSaved();
  });

  document.getElementById('itemForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('itemModalName').value.trim();
    if (!name) return;
    store.state.items.unshift({
      id: uid('i'),
      name,
      prefix: document.getElementById('itemModalPrefix').value,
      grade: document.getElementById('itemModalGrade').value,
      slot: document.getElementById('itemModalSlot').value.trim() || '기타',
      desc: document.getElementById('itemModalDesc').value.trim()
    });
    store.save();
    e.target.reset();
    closeModal('itemModal');
    toast('아이템을 등록했습니다.');
    onItemSaved();
  });

  document.getElementById('avatarForm').addEventListener('submit', e => {
    e.preventDefault();
    const c = store.activeCharacter();
    if (c) {
      c.avatar = document.getElementById('avatarModalUrl').value.trim();
      store.save();
    }
    closeModal('avatarModal');
    onAvatarSaved();
  });
}
