import { store } from '../store.js';
import { escapeHtml, rarityBadge, gradeColor } from '../utils.js';

const SHOPS = [
  {
    id: 'magpie',
    name: '🐧 까치 상점',
    hours: '오전 9시 ~ 오후 9시',
    wikiPrices: {
      'i1': 13,
      'white-face-mask': 27,
      'red-feather-charm': 21,
      'dry-incense-pill': 18,
      'silent-wax-envelope': 43
    },
    newItems: [
      { name: '음번의 고리', prefix: '준', grade: '서사', slot: '투구', price: 94 },
      { name: '햇살을 담은 유리병', price: 17 }
    ]
  },
  {
    id: 'owl',
    name: '🦉 올빼미 상점',
    hours: '오후 9시 ~ 다음 날 오전 4시',
    wikiPrices: {
      'smoke-bomb': 10,
      'bone-cloak': 32,
      'worn-moonlight-parchment': 44,
      'night-owl-badge': 22,
      'silver-talon-pendant': 89
    },
    newItems: [
      { name: '자정의 은실', price: 19 },
      { name: '달그림자 등불', price: 28 }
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
