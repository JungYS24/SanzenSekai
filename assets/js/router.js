// ==========================================================
// router.js — 해시 기반 라우터 (#/home, #/sheets ...)
//  GitHub Pages 같은 정적 호스팅에서도 새로고침/딥링크가 동작한다.
// ==========================================================
import { VIEWS, DEFAULT_VIEW } from './config.js';

export function currentView() {
  const name = location.hash.replace(/^#\/?/, '').split('/')[0];
  return VIEWS.includes(name) ? name : DEFAULT_VIEW;
}

export function navigate(name) {
  const target = `#/${name}`;
  if (location.hash === target) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    location.hash = target;
  }
}

export function startRouter(onChange) {
  const apply = () => {
    const view = currentView();
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${view}`));
    document.querySelectorAll('.nav-btn').forEach(b => {
      const on = b.dataset.view === view;
      b.classList.toggle('active', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    window.scrollTo({ top: 0 });
    onChange(view);
  };
  window.addEventListener('hashchange', apply);
  apply();
}
