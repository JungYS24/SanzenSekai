import { store } from '../store.js';
import { escapeHtml, rarityBadge, gradeColor } from '../utils.js';

const SHOPS = [
  {
    id: 'magpie',
    name: '🐧 까치 상점',
    hours: '오전 9시 ~ 오후 9시',
    wikiPrices: {
      'fresh-bread': 6,
      'magpie-wire': 9,
      'christmas-sugar-ribbon': 13,
      'spore-engraving': 55,
      'frost-pearl-boots': 109
    },
    soldOutWikiIds: ['frost-pearl-boots'],
    newItems: [
      { name: '새벽옻나무 손잡이', price: 27 },
      { name: '겹매듭 장비끈', price: 35 }
    ]
  },
  {
    id: 'owl',
    name: '🦉 올빼미 상점',
    hours: '오후 9시 ~ 다음 날 오전 4시',
    wikiPrices: {
      'blue-feather-earring': 18,
      'red-ink-bottle': 24,
      'troll-miner-goggles-lens': 38,
      'saronite': 92,
      'silver-talon-pendant': 98
    },
    newItems: [
      { name: '렌쟌박스', slot: '상자', price: 270, stock: 2, desc: '비차원의 무언가를 품은 궤짝' },
      { name: '수리궤짝', slot: '상자', price: 200 }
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
      <div class="wiki-card-foot"><strong>${item.soldOut ? '매진 · ' : ''}${escapeHtml(item.price)}실링</strong>${item.stock != null ? `<span>잔여 수량 ${escapeHtml(item.stock)}개</span>` : ''}</div>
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
