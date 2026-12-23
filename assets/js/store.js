// 공개 데이터는 저장소에서 배포된 원본만 사용합니다.
// 이전 브라우저 저장본을 읽거나 삭제하지 않고, 레코드는 불변으로 유지합니다.
import { BASE_GRADES, SHEET_TABS } from './config.js';

function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
}

const response = await fetch('/api/archive', { cache: 'no-store' });
if (response.status === 401) location.replace('/');
if (!response.ok) throw new Error('아카이브를 열 수 없습니다.');
const published = deepFreeze(await response.json());
let activeCharId = published.characters.some(c => c.id === published.activeCharId)
  ? published.activeCharId : (published.characters[0]?.id || '');
let itemFilter = '전체';
let sheetTab = SHEET_TABS[0];

export const store = Object.freeze({
  get state() {
    return Object.freeze({ ...published, activeCharId, itemFilter, sheetTab });
  },
  selectCharacter(id) {
    if (!published.characters.some(c => c.id === id)) return false;
    activeCharId = id;
    sheetTab = SHEET_TABS[0];
    return true;
  },
  activeCharacter() {
    return published.characters.find(c => c.id === activeCharId) || published.characters[0];
  },
  selectSheetTab(value) {
    if (!SHEET_TABS.includes(value)) return false;
    sheetTab = value;
    return true;
  },
  filterItems(value) {
    if (!['전체', ...BASE_GRADES].includes(value)) return false;
    itemFilter = value;
    return true;
  }
});
