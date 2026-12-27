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
      'magpie-oath-ring': 96
    },
    newItems: [
      { name: '바람깃 실타래', price: 18 },
      { name: '구름무늬 나침반', price: 32 }
    ]
  },
  {
    id: 'owl',
    name: '🦉 올빼미 상점',
    hours: '오후 9시 ~ 다음 날 오전 4시',
    wikiPrices: {
      'smoke-bomb': 10,
      'bone-cloak': 32,
      'night-owl-badge': 22,
      'worn-moonlight-parchment': 44,
      'silver-talon-pendant': 89
    },
    newItems: [
      { name: '수리궤짝', slot: '상자', price: 200 },
      { name: '밤서리 유리구슬', price: 24 }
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
