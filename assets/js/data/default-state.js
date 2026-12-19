// ==========================================================
// default-state.js — 첫 방문 시 사용되는 샘플 데이터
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

export function createDefaultState() {
  return {
    activeCharId: 'c1',
    itemFilter: '전체',
    rulesMemo: '• 기본 판정: 룰에 맞춰 자유롭게 수정해 사용하세요.\n• 장비 세트: 총 12개 슬롯 착용 가능.\n• 아이템 등급 순서(낮음→높음): 준일반 < 일반 < 초일반 < 준희귀 < 희귀 < 초희귀 < 준서사 < 서사 < 초서사 < 준전설 < 전설 < 초전설 < 준신화 < 신화 < 초신화',
    characters: [
      createCharacter({
        id: 'c1',
        name: '아르텐',
        role: '방랑 기사',
        hp: 34, maxHp: 40,
        mp: 18, maxMp: 25,
        stats: { STR: 15, DEX: 12, CON: 14, INT: 10, WIS: 11, CHA: 13 },
        skills: '붉은 서약의 일격 (강공격)\n잔불의 방패 (피해 감소)',
        traits: '불굴의 의지: HP가 50% 이하일 때 공격력 상승',
        inventory: '회복 포션 x3\n붉은 인장 조각',
        equipment: {
          ...createEmptyEquip(),
          mainWeapon: { name: '적명의 대검', prefix: '초', grade: '서사', effect: '근접 피해 +4, 출혈 부여' },
          armor: { name: '칠흑의 판금갑', prefix: '', grade: '희귀', effect: '방어력 +3' }
        }
      }),
      createCharacter({
        id: 'c2',
        name: '세레나',
        role: '점복사',
        hp: 24, maxHp: 28,
        mp: 30, maxMp: 35,
        stats: { STR: 8, DEX: 14, CON: 10, INT: 16, WIS: 15, CHA: 14 },
        skills: '아르카나 리딩 (정보 탐색)\n운명 비틀기 (재판정)',
        traits: '예지안: 기습 판정에서 불이익 무시',
        inventory: '점복용 타로 덱\n에테르 병 x2',
        equipment: {
          ...createEmptyEquip(),
          subWeapon: { name: '뒤집힌 달의 아르카나', prefix: '준', grade: '전설', effect: '주문 피해 +5' },
          wings: { name: '밤안개의 날개', prefix: '', grade: '서사', effect: '이동 속도 증가' }
        }
      })
    ],
    items: [
      { id: 'i1', name: '수련용 철검', prefix: '', grade: '일반', slot: '주무기', desc: '균형 잡힌 기본 철검.' },
      { id: 'i2', name: '칠흑의 판금갑', prefix: '', grade: '희귀', slot: '갑옷', desc: '어둠을 머금은 중갑. 방어력 +3.' },
      { id: 'i3', name: '적명의 대검', prefix: '초', grade: '서사', slot: '주무기', desc: '붉은 기운이 깃든 대검. 근접 피해 +4.' },
      { id: 'i4', name: '뒤집힌 달의 아르카나', prefix: '준', grade: '전설', slot: '보조무기', desc: '운명의 흐름을 왜곡하는 매개체.' },
      { id: 'i5', name: '삼천세계의 심장', prefix: '초', grade: '신화', slot: '장신구', desc: '경계의 법칙을 담아낸 절대 유물.' }
    ],
    logs: [
      {
        id: 'l1',
        session: '제1장 · 붉은 석양의 문턱',
        date: '2026-12-18',
        lines: [
          { type: 'narration', text: '타들어 가는 노을 아래, 균열의 틈새에서 쇳내와 잿빛 연기가 스며 나온다.' },
          { type: 'dialogue', text: '아르텐: "저 안쪽에 무언가가 우리를 부르고 있어."' },
          { type: 'dice', text: '[판정] 아르텐 · 관찰(WIS) → D20(16) + 1 = 17 (성공)' }
        ]
      },
      {
        id: 'l2',
        session: '제2장 · 뒤집힌 아르카나',
        date: '2026-12-19',
        lines: [
          { type: 'narration', text: '거울 바닥 위에 흩어진 타로 카드가 스스로 붉은 빛을 내며 회전한다.' },
          { type: 'dialogue', text: '세레나: "탑의 카드가 거꾸로 섰어. 곧 계약이 깨질 거야."' },
          { type: 'dice', text: '[판정] 세레나 · 점복(INT) → D20(19) + 3 = 22 (대성공)' }
        ]
      }
    ]
  };
}
