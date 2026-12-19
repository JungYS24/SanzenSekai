// ==========================================================
// default-state.js — 공개 아카이브 데이터
// ==========================================================
import { EQUIP_SLOTS } from '../config.js';

export function createEmptySlot() {
  return { name: '', prefix: '', grade: '일반', effect: '' };
}

export function createEmptyEquip() {
  const obj = {};
  EQUIP_SLOTS.forEach(s => { obj[s.key] = createEmptySlot(); });
  return obj;
}

export function createCharacter(overrides = {}) {
  return {
    id: 'c' + Date.now(),
    name: '새 캐릭터',
    role: '직업/역할',
    avatar: '',
    hp: 20, maxHp: 20,
    mp: 10, maxMp: 10,
    stats: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
    skills: '',
    traits: '',
    inventory: '',
    equipment: createEmptyEquip(),
    ...overrides
  };
}

// 아직 확정되지 않은 능력치를 임의의 기본값으로 노출하지 않습니다.
function createFirstPlayer(id, name) {
  return createCharacter({
    id, name, role: '퍼스트 귀인',
    avatar: `assets/img/characters/${id}.webp`,
    hp: null, maxHp: null, mp: null, maxMp: null,
    stats: { STR: null, DEX: null, CON: null, INT: null, WIS: null, CHA: null }
  });
}

export function createDefaultState() {
  return {
    activeCharId: 'hermes',
    itemFilter: '전체',
    rulesMemo: '• 기본 판정: 룰에 맞춰 자유롭게 수정해 사용하세요.\n• 장비 세트: 총 12개 슬롯 착용 가능.\n• 아이템 등급 순서(낮음→높음): 준일반 < 일반 < 초일반 < 준희귀 < 희귀 < 초희귀 < 준서사 < 서사 < 초서사 < 준전설 < 전설 < 초전설 < 준신화 < 신화 < 초신화',
    characters: [
      createFirstPlayer('hermes', '헤르메스'),
      createFirstPlayer('yaldabaoth', '얄다바오트'),
      createFirstPlayer('lapis-aquila', '라피스 아퀼라'),
      createFirstPlayer('phillips-prio', '필립스 프리오'),
      createFirstPlayer('cocytus-frost', '코퀴토스 프로스트'),
      createFirstPlayer('imis', '이미스'),
      createFirstPlayer('mephista', '메피스타'),
      createFirstPlayer('aslan', '아스란'),
      createFirstPlayer('jubin', '주빈'),
      createFirstPlayer('clovis', '클로비스')
    ],
    items: [
      { id: 'i1', name: '수련용 철검', prefix: '', grade: '일반', slot: '주무기', desc: '균형 잡힌 기본 철검.' },
      { id: 'i2', name: '칠흑의 판금갑', prefix: '', grade: '희귀', slot: '갑옷', desc: '어둠을 머금은 중갑. 방어력 +3.' },
      { id: 'i3', name: '적명의 대검', prefix: '초', grade: '서사', slot: '주무기', desc: '붉은 기운이 깃든 대검. 근접 피해 +4.' },
      { id: 'i4', name: '뒤집힌 달의 아르카나', prefix: '준', grade: '전설', slot: '보조무기', desc: '운명의 흐름을 왜곡하는 매개체.' },
      { id: 'i5', name: '삼천세계의 심장', prefix: '초', grade: '신화', slot: '장신구', desc: '경계의 법칙을 담아낸 절대 유물.' }
    ],
    logs: []
  };
}
