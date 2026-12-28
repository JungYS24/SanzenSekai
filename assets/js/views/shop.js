import { store } from '../store.js';
import { escapeHtml, rarityBadge, gradeColor } from '../utils.js';

const SHOPS = [
  {
    id: 'magpie',
    name: '🐧 까치 상점',
    hours: '오전 9시 ~ 오후 9시',
    wikiPrices: {
      'fresh-bread': 5,
      'magpie-wire': 8,
      'blue-feather-earring': 16,
      'christmas-sugar-ribbon': 12,
      'repose-oath-armor': 93
    },
    newItems: [
      { name: '새벽 이슬 병', price: 16 },
      { name: '비단 매듭 주머니', price: 25 }
    ]
  },
  {
    id: 'owl',
    name: '🦉 올빼미 상점',
    hours: '오후 9시 ~ 다음 날 오전 4시',
    wikiPrices: {
      'golden-crow-die': 34,
      'cold-wisp-bottle': 15,
      'silent-wax-envelope': 43,
      'tenpaoni-tiger-sash': 92,
      'saronite': 88
    },
    newItems: [
      { name: '렌쟌박스', slot: '상자', price: 270, desc: '비차원의 무언가를 품은 궤짝' },
      { name: '자정의 청동 열쇠', price: 32 }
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
