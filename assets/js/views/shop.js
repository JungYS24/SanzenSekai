import { store } from '../store.js';
import { escapeHtml, rarityBadge, gradeColor } from '../utils.js';

const SHOPS = [
  {
    id: 'magpie',
    name: '까치 상점',
    hours: '오전 9시 ~ 오후 9시',
    wikiIds: ['fresh-bread', 'magpie-wire', 'blue-feather-earring', 'red-ink-bottle', 'ember-flint'],
    newItems: ['은실 매듭끈', '새벽길 나침반']
  },
  {
    id: 'owl',
    name: '올빼미 상점',
    hours: '오후 9시 ~ 다음 날 오전 4시',
    wikiIds: ['smoke-bomb', 'night-owl-badge', 'cold-wisp-bottle', 'old-informant-seal', 'golden-crow-die'],
    newItems: ['잔월의 모래시계', '검푸른 꿈 부적']
  }
];

let selectedShop = SHOPS[0].id;

function renderProduct(item) {
  return `
    <article class="wiki-card" style="border-top-color:${gradeColor(item.grade)};">
      ${item.grade || item.slot ? `<div class="wiki-card-head">
        ${item.grade ? rarityBadge(item.prefix, item.grade) : ''}
        ${item.slot ? `<span class="dim">${escapeHtml(item.slot)}</span>` : ''}
      </div>` : ''}
      <div class="wiki-card-name">${escapeHtml(item.name)}</div>
      ${item.desc ? `<div class="wiki-card-desc">${escapeHtml(item.desc)}</div>` : ''}
    </article>
  `;
}

export function renderShop(q = '') {
  const { items } = store.state;
  const catalog = new Map(items.map(item => [item.id, item]));
  const shop = SHOPS.find(shop => shop.id === selectedShop);
  const products = [
    ...shop.wikiIds.map(id => catalog.get(id)).filter(Boolean),
    ...shop.newItems.map(name => ({ name }))
  ].filter(item => !q || [item.name, item.desc, item.slot].some(value => String(value || '').toLowerCase().includes(q)));
  const tabs = document.getElementById('shopTabs');
  tabs.innerHTML = SHOPS.map(entry => `
    <button type="button" class="log-tab" data-shop="${entry.id}" aria-pressed="${entry === shop}"
      aria-controls="shopProducts">${escapeHtml(entry.name)}</button>
  `).join('');
  document.getElementById('shopHours').textContent = '영업시간 ' + shop.hours;
  document.getElementById('shopProducts').innerHTML = products.map(renderProduct).join('') ||
    '<p class="empty">해당 조건의 상품이 없습니다.</p>';
  tabs.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      selectedShop = button.dataset.shop;
      renderShop(q);
      tabs.querySelector('[aria-pressed="true"]').focus();
    });
  });
}
