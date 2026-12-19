// ==========================================================
// default-state.js — 공개 아카이브 데이터
// ==========================================================
import { EQUIP_SLOTS, STAT_KEYS, DEFAULT_INVENTORY_CAPACITY, DEFAULT_EXPERIENCE_MAX } from '../config.js';

export function createEmptySlot() {
  return { name: '', prefix: '', grade: '', effect: '' };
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
    blessings: '',
    purpose: '',
    statMethod: '',
    stats: Object.fromEntries(STAT_KEYS.map(key => [key, null])),
    legacy: [],
    lockedSlots: [],
    alias: '',
    skills: '',
    traits: '',
    level: 1,
    experience: 0,
    experienceMax: DEFAULT_EXPERIENCE_MAX,
    shillings: 0,
    inventoryCapacity: DEFAULT_INVENTORY_CAPACITY,
    inventory: [],
    equipment: createEmptyEquip(),
    ...overrides
  };
}

// 아이템 위키와 지급된 인벤토리가 같은 빵의 효과를 참조합니다.
const FRESH_BREAD = { id: 'fresh-bread', name: '갓구운 빵', prefix: '', grade: '', slot: '소모품', desc: 'HP 8 회복.' };
const SHARED_CLUE = { id: 'narrative-erosion-ash', name: '서사침식의 잿가루', slot: '단서', desc: '“나락의 문이 조금씩 열리고 있다”' };
const JUBIN_REWARD = { id: 'old-brass-knuckle-wrap', name: '낡은 황동 너클 붕대', prefix: '', grade: '일반', slot: '보조무기 또는 장신구', source: '행운 갈무리 4' };
const YALDABAOTH_REWARD = { id: 'cooled-dead-talisman', name: '식어버린 망자의 부적', prefix: '', grade: '일반', slot: '장신구', source: '행운 갈무리 4' };

// 캠페인 지급 기록. 장비는 자동 착용하지 않고 인벤토리에 보관합니다.
const FIRST_PLAYER_REWARDS = {
  hermes: { experience: 50, items: [SHARED_CLUE] },
  yaldabaoth: { experience: 50, shillings: 10, items: [FRESH_BREAD, SHARED_CLUE, YALDABAOTH_REWARD] },
  'lapis-aquila': { shillings: 10, items: [FRESH_BREAD] },
  imis: { shillings: 10, items: [FRESH_BREAD] },
  aslan: { experience: 50, shillings: 10, items: [FRESH_BREAD, SHARED_CLUE] },
  jubin: { experience: 50, shillings: 10, items: [FRESH_BREAD, SHARED_CLUE, JUBIN_REWARD] },
  raphaela: { shillings: 10, items: [FRESH_BREAD] }
};

// 아직 확정되지 않은 능력치를 임의의 기본값으로 노출하지 않습니다.
function createFirstPlayer(id, name, details = {}) {
  const { weapon, stats, ...rest } = details;
  const { items = [], ...rewards } = FIRST_PLAYER_REWARDS[id] || {};
  const equipment = createEmptyEquip();
  if (weapon) equipment.mainWeapon = { ...createEmptySlot(), name: weapon };
  return createCharacter({
    id, name, role: '퍼스트 귀인',
    avatar: `assets/img/characters/${id}.webp`,
    stats: Object.fromEntries(STAT_KEYS.map((key, i) => [key, stats?.[i] ?? null])),
    equipment,
    ...rewards,
    inventory: items.map(item => ({ ...item, quantity: 1 })),
    ...rest
  });
}

export function createDefaultState() {
  return {
    activeCharId: 'hermes',
    itemFilter: '전체',
    rulesMemo: '• 기본 판정: 룰에 맞춰 자유롭게 수정해 사용하세요.\n• 장비 세트: 총 12개 슬롯 착용 가능.\n• 기본 인벤토리: 최대 20개 보관 가능.\n• 아이템 등급 순서(낮음→높음): 준일반 < 일반 < 초일반 < 준희귀 < 희귀 < 초희귀 < 준서사 < 서사 < 초서사 < 준전설 < 전설 < 초전설 < 준신화 < 신화 < 초신화',
    characters: [
      createFirstPlayer('hermes', '헤르메스', {
        "blessings": "투신의 가호 / 운왕 신탁",
        "weapon": "마도총",
        "stats": [
          34,
          17,
          18,
          9,
          0,
          19
        ]
      }),
      createFirstPlayer('yaldabaoth', '얄다바오트', {
        "blessings": "정복왕과 마신의 지정 가호",
        "weapon": "죽음의 낫",
        "stats": [
          20,
          16,
          16,
          0,
          5,
          14
        ],
        "purpose": "얄다바오트라는 존재의 완성과 신보다도 높은 곳을 향하는 것이지요. 진리, 진실에 도달하는 것입니다.",
        "statMethod": "D20 굴리기"
      }),
      createFirstPlayer('lapis-aquila', '라피스 아퀼라', {
        "blessings": "뇌왕과 환신의 가호",
        "weapon": "창",
        "stats": [
          30,
          16,
          11,
          13,
          16,
          0
        ],
        "legacy": [
          {
            "kind": "사역마",
            "name": "푸르른 아기용 에리스",
            "locked": true
          }
        ],
        "lockedSlots": [
          "familiar"
        ]
      }),
      createFirstPlayer('phillips-prio', '필립스 프리오'),
      createFirstPlayer('bloesar', '블뢰사르', {
        "avatar": "assets/img/characters/cocytus-frost.webp",
        "blessings": "천왕과 검신의 가호",
        "weapon": "장검",
        "stats": [38, 5, 16, 0, 3, 20],
        "purpose": "피 섞인 자손의 탄생 그리고 누구도 건드릴 수 없는 둥지를 만드는 것."
      }),
      createFirstPlayer('imis', '이미스', {
        "blessings": "뇌왕과 마신의 가호",
        "weapon": "태도",
        "stats": [26, 18, 0, 17, null, 9]
      }),
      createFirstPlayer('mephista', '메피스타'),
      createFirstPlayer('aslan', '아스란', {
        "blessings": "뇌왕과 기신의 지정 가호",
        "weapon": "마도서",
        "stats": [
          12,
          10,
          18,
          1,
          0,
          17
        ],
        "purpose": "신위에 오르는 것, 즉 신이 되는 것.",
        "legacy": [
          {
            "kind": "아이템",
            "name": "📚 금제의 묵시록",
            "grade": "전설급 유물",
            "type": "목",
            "description": "고대신 만라의 신관사도에 의해 집필된 3권으로 이루어진 두꺼운 책꾸러미이다. 소유주는 이 책을 읽어 상상하는 무슨 마법 주문이든 영창 가능하다. 시전 가능성은 소유주의 마력, 정기에 비례한다."
          }
        ]
      }),
      createFirstPlayer('jubin', '주빈', {
        "blessings": "개척왕과 환신의 지정 가호",
        "weapon": "건틀릿",
        "stats": [
          20,
          15,
          10,
          4,
          4,
          0
        ],
        "purpose": "즐기기 위해서."
      }),
      createFirstPlayer('clovis', '클로비스', {
        "blessings": "운왕 신탁 / 투신 신탁",
        "weapon": "마도서",
        "stats": [
          12,
          2,
          9,
          0,
          14,
          14
        ],
        "purpose": "그저 이 세계가 굴러가는 모습을 보고 싶어서.",
        "legacy": [
          {
            "kind": "스킬",
            "name": "기백 : 괴이 존속",
            "description": "전투 중 상대 턴에 사용 가능: 상대의 정신을 괴이히 뒤틀거나 신체 일부를 괴이히 뒤틀리도록 합니다.\n[전투당 최대 4~6회 사용 가능]\n[기절한 네임드를 대상으로 발동 가능한 기백]\n\n“기백 — 괴이의 존속이 되어라 [ ラスガル ]” D2\n1 — 해당 네임드의 가육 가혼을 휘하 권속에 둡니다.\n2 — 해당 네임드는 본주의 사역마 권속이 됨과 동시에 완전 충성을 맹약합니다."
          }
        ]
      }),
      createFirstPlayer('raphaela', '라파엘라', {
        "avatar": "",
        "blessings": "천왕 신탁 / 투신 신탁",
        "weapon": "지팡이",
        "stats": [7, 3, 12, 0, 8, 13]
      })
    ],
    items: [
      { id: 'i1', name: '수련용 철검', prefix: '', grade: '일반', slot: '주무기', desc: '균형 잡힌 기본 철검.' },
      { id: 'i2', name: '칠흑의 판금갑', prefix: '', grade: '희귀', slot: '갑옷', desc: '어둠을 머금은 중갑. 방어력 +3.' },
      { id: 'i3', name: '적명의 대검', prefix: '초', grade: '서사', slot: '주무기', desc: '붉은 기운이 깃든 대검. 근접 피해 +4.' },
      { id: 'i4', name: '뒤집힌 달의 아르카나', prefix: '준', grade: '전설', slot: '보조무기', desc: '운명의 흐름을 왜곡하는 매개체.' },
      { id: 'i5', name: '삼천세계의 심장', prefix: '초', grade: '신화', slot: '장신구', desc: '경계의 법칙을 담아낸 절대 유물.' },
      { ...FRESH_BREAD }
    ],
    logs: []
  };
}
