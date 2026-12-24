import { store } from '../store.js';
import { escapeHtml, rarityBadge, gradeColor } from '../utils.js';

const SHOPS = [
  {
    id: 'magpie',
    name: '🐧 까치 상점',
    hours: '오전 9시 ~ 오후 9시',
    wikiPrices: {
      'fresh-bread': 5, 'magpie-wire': 8, 'blue-feather-earring': 16,
      'red-ink-bottle': 21, 'magpie-oath-ring': 96
    },
    soldOutWikiIds: ['red-ink-bottle'],
    newItems: [
      { name: '은실 매듭끈', price: 9 },
      { name: '새벽길 나침반', price: 24, soldOut: true }
    ]
  },
  {
    id: 'owl',
    name: '🦉 올빼미 상점',
    hours: '오후 9시 ~ 다음 날 오전 4시',
    wikiPrices: {
      'smoke-bomb': 10, 'night-owl-badge': 22, 'cold-wisp-bottle': 15,
      'golden-crow-die': 34, 'tenpaoni-tiger-sash': 92
    },
    soldOutWikiIds: ['tenpaoni-tiger-sash'],
    newItems: [
      { name: '잔월의 모래시계', price: 37, soldOut: true },
      { name: '검푸른 꿈 부적', price: 26 }
    ]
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
      <div class="wiki-card-foot"><strong>${item.soldOut ? '매진 · ' : ''}${escapeHtml(item.price)}실링</strong></div>
    </article>
  `;
}

export function renderShop(q = '') {
  const { items } = store.state;
  const catalog = new Map(items.map(item => [item.id, item]));
  const shop = SHOPS.find(shop => shop.id === selectedShop);
  const products = [
    ...Object.entries(shop.wikiPrices)
      .filter(([id]) => catalog.has(id))
      .map(([id, price]) => ({ ...catalog.get(id), price, soldOut: shop.soldOutWikiIds?.includes(id) })),
    ...shop.newItems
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
