// 공개 데이터는 저장소에서 배포된 원본만 사용합니다.
// 이전 브라우저 저장본을 읽거나 삭제하지 않고, 레코드는 불변으로 유지합니다.
import { BASE_GRADES } from './config.js';
import { createDefaultState } from './data/default-state.js';

function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
}

const published = deepFreeze(createDefaultState());
let activeCharId = published.characters.some(c => c.id === published.activeCharId)
  ? published.activeCharId : (published.characters[0]?.id || '');
let itemFilter = '전체';

export const store = Object.freeze({
  get state() {
    return Object.freeze({ ...published, activeCharId, itemFilter });
  },
  selectCharacter(id) {
    if (!published.characters.some(c => c.id === id)) return false;
    activeCharId = id;
    return true;
  },
  activeCharacter() {
    return published.characters.find(c => c.id === activeCharId) || published.characters[0];
  },
  filterItems(value) {
    if (!['전체', ...BASE_GRADES].includes(value)) return false;
    itemFilter = value;
    return true;
  }
});
