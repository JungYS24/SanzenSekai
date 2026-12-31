import { BASE_GRADES } from '../config.js';
import { store } from '../store.js';
import { escapeHtml, rarityBadge, gradeColor } from '../utils.js';

const SHOPS = [
  {
    id: 'magpie',
    name: '🐧 까치 상점',
    hours: '오전 9시 ~ 오후 9시',
    wikiPrices: {
      'spore-engraving': 55,
      'frost-pearl-boots': 109,
      'dawn-weaver-gauntlet': 640
    }
  },
  {
    id: 'owl',
    name: '🦉 올빼미 상점',
    hours: '오후 9시 ~ 다음 날 오전 4시',
    wikiPrices: {
      'saronite': 92,
      'silver-talon-pendant': 98,
      'moonlight-obsidian-lantern': 680
    }
  }
];

let selectedShop = SHOPS[0].id;

const SHOP_GRADES = new Set(['초희귀', ...BASE_GRADES.slice(2).flatMap(grade => [`준${grade}`, grade, `초${grade}`])]);

function isShopGrade(item) {
  const grade = (item.grade ?? '').replace(/\s+/g, '');
  const fullGrade = BASE_GRADES.includes(grade) ? `${item.prefix ?? ''}${grade}` : grade;
  return SHOP_GRADES.has(fullGrade);
}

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
  const products = Object.entries(shop.wikiPrices)
    .flatMap(([id, price]) => {
      const item = catalog.get(id);
      return item && isShopGrade(item) ? [{ ...item, price }] : [];
    })
    .filter(item => !q || [item.name, item.desc, item.slot].some(value => String(value || '').toLowerCase().includes(q)));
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
