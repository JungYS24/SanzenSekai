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
    symbol: '',
    currentHP: null,
    currentMP: null,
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
    remainingStatPoints: 0,
    experience: 0,
    experienceMax: (overrides.level ?? 1) >= 11 ? 200 : DEFAULT_EXPERIENCE_MAX,
    shillings: 0,
    inventoryCapacity: DEFAULT_INVENTORY_CAPACITY,
    inventory: [],
    equipment: createEmptyEquip(),
    ...overrides
  };
}

// 아이템 위키와 캐릭터 시트가 같은 아이템 정보를 참조합니다.
const FRESH_BREAD = { id: 'fresh-bread', name: '갓구운 빵', prefix: '', grade: '', slot: '소모품', desc: 'HP 8 회복.' };
const SHARED_CLUE = { id: 'narrative-erosion-ash', name: '서사침식의 잿가루', slot: '단서', desc: '“나락의 문이 조금씩 열리고 있다”' };
const JUBIN_REWARD = { id: 'old-brass-knuckle-wrap', name: '낡은 황동 너클 붕대', prefix: '', grade: '일반', slot: '보조무기 또는 장신구', desc: '공격력 +1', statBonuses: { 공격력: 1 }, source: '행운 갈무리 4' };
const YALDABAOTH_REWARD = { id: 'cooled-dead-talisman', name: '식어버린 망자의 부적', prefix: '', grade: '일반', slot: '장신구', source: '행운 갈무리 4', desc: "식어 버린 망자의 기운이 희미하게 남은 부적. 마력 +1.", statBonuses: { 마력: 1 } };

const FIRE_HEART = { id: 'fire-heart', name: '청염심부 팬던트', grade: '서사', slot: '장신구', desc: "심장을 본뜬 팬던트. 마력 +5 / HP +3.", statBonuses: { 마력: 5, 체력: 3 } };
const GOLDEN_APOCALYPSE = { id: 'golden-apocalypse', name: '금제의 묵시록', grade: '전설', slot: '주무기', desc: "상상한 주문을 영창할 수 있게 하는 세 권의 고대 마도서. 마력 +8 / 지능 +4.", statBonuses: { 마력: 8, 지능: 4 } };
const HITOGAMI = { id: 'hitogami', name: 'ヒトガミ', grade: '??', slot: '특수', desc: '팔거나 손에 쥘 수 없다.', whiteCard: true };
const DUCK_PRINT_BOX = { id: 'duck-print-box', name: '오리가 그려진 상자', grade: '전설', slot: '투구', desc: '전 스탯 +4. 이쿼시스 한 개비를 모두 피우면 렌이 전부 회복된다.', statBonuses: { 체력: 4, 공격력: 4, 마력: 4, 민첩: 4, 행운: 4, 지능: 4 } };
const NIGHT_OWL_BADGE = { id: 'night-owl-badge', name: '밤올빼미 뱃지', prefix: '준', grade: '희귀', slot: '장신구', desc: "밤올빼미가 새겨진 뱃지. 지능 +2 / 행운 +1.", statBonuses: { 지능: 2, 행운: 1 } };
const HERO_SHOULDER = { id: 'hero-shoulder', name: '용사의 어깨 (改)', prefix: '초', grade: '서사', slot: '장신구', desc: "용사가 어깨에 걸치는 장신구. HP +12 / 공격력 +4. [태그: 용사의 냄새]", statBonuses: { 체력: 12, 공격력: 4 } };

const BLOOD_LOTUS_SPEAR = { id: 'blood-lotus-spear', name: '적련(赤蓮)의 혈염창(血)', prefix: '준', grade: '전설', slot: '주무기', desc: '창자루를 따라 핏빛 연꽃 문양이 새겨져 있으며, 휘두를 때마다 서늘한 쇠 냄새와 함께 검붉은 아지랑이가 허공을 가른다. 출혈 상태인 적에게 가하는 피해 ×1.5. ATK +4 / 민첩 +4.', statBonuses: { 공격력: 4, 민첩: 4 } };
const JAEWOL_SWORD = { id: 'jaewol-cheongeom', name: '재월천검', grade: '서사', statBonuses: { 공격력: 7, 민첩: 3 }, slot: '주무기', desc: '공격력 +7, 민첩 +3, 월속성 가중치 +4.' };
const WHITE_MASK = { id: 'white-face-mask', name: '백면가면', grade: '희귀', slot: '투구', desc: "얼굴을 가리는 흰 가면. 지능 +1.", statBonuses: { 지능: 1 } };
const SMOKE_BOMB = { id: 'smoke-bomb', name: '연막탄', slot: '소모품', desc: '연기를 퍼뜨려 시야를 가리는 소모품.' };

const RED_FANG = { id: 'one-eyed-wolf-red-fang', name: '외눈 늑대의 붉은 송곳니', slot: '재료', desc: '나락의 눈 근처에서 쓰러뜨린 외눈 늑대의 붉은 송곳니.' };
const COOLED_VOID = { id: 'cooled-void-remnant', name: '식은 공허의 잔해', slot: '재료', desc: '나락의 눈 근처에서 갈무리한 공허의 잔해.' };
const WORN_STAFF = { id: 'worn-staff', name: '낡은 지팡이', slot: '보조무기', desc: "오래 사용해 손때가 묻은 지팡이. 마력 +1.", statBonuses: { 마력: 1 } };
const KNUCKLE = { id: 'knuckle', name: '너클', slot: '보조무기', desc: "손에 끼워 주먹으로 타격하는 무기. 공격력 +1.", statBonuses: { 공격력: 1 } };

const GOLDEN_SPEAR_CHAIN = { id: 'golden-spear-chain', name: '금창쇄', prefix: '초', grade: '전설', slot: '주무기', desc: '금빛 창. 공격력 +11 / 마력 +11.', statBonuses: { 공격력: 11, 마력: 11 } };
const ARCANA_DECK = { id: 'arcana-deck', name: '아르카나 덱', slot: '주무기', desc: "렌 카쿠라가 주무기로 사용하는 아르카나 카드 덱. 마력 +4 / 행운 +2.", statBonuses: { 마력: 4, 행운: 2 } };

const PLATINUM_ARMOR = { id: 'platinum-armor', name: '백금갑옷', prefix: '준', grade: '서사', slot: '갑옷', desc: 'HP +9.', statBonuses: { 체력: 9 } };
const OFFICIAL_PASS = { id: 'official-pass', name: '정식통행패', slot: '증표', desc: '[ 1번대 데바 발급 ]' };

const OLD_INFORMANT_SEAL = { id: 'old-informant-seal', name: '묵은 소식통인장', slot: '증표', desc: '오래된 소식통의 인장.' };
const MAGPIE_WIRE = { id: 'magpie-wire', name: '까치 만능철사', slot: '도구', desc: '여러 용도로 쓸 수 있는 철사.' };

const RED_FEATHER_CHARM = { id: 'red-feather-charm', name: '붉은 깃털 부적', grade: '희귀', slot: '장신구', desc: "까치가 물어 온 진홍빛 깃털을 엮은 부적. 민첩 +2.", statBonuses: { 민첩: 2 } };

const SILVER_TALON_GAUNTLETS = { id: 'silver-talon-gauntlets', name: '은갈퀴 건틀릿', slot: '주무기', desc: "메피스타의 은갈퀴 건틀릿. 공격력 +6 / 민첩 +2.", statBonuses: { 공격력: 6, 민첩: 2 } };
const SILVER_TALON_PENDANT = { id: 'silver-talon-pendant', name: '은갈퀴 팬던트', prefix: '준', grade: '서사', slot: '장신구', desc: '메피스타를 기억하는 자가 착용하는 그녀의 목걸이. 지능 +2 / 민첩 +2.', statBonuses: { 지능: 2, 민첩: 2 } };
const SCORCHED_PARCHMENT = { id: 'scorched-parchment', name: '그을린 양피지 조각', slot: '단서', desc: '「동부 마허라의 달빛은, 아직 내 목숨을 베지 못했다.」' };

const BONE_SEAL = {"id":"bone-king-skull-seal","name":"갑골왕 인두골 문장 인장","prefix":"준","grade":"전설","slot":"장신구", desc: "전투당 1회, 대상 1명의 서사침식 디버프 또는 저주 1개를 해제한다. 마력 +4 / 지능 +3.", statBonuses: { 마력: 4, 지능: 3 } };
const MUNOE_DAGGER = { id: 'munoe-dagger', name: '무뇌단검', prefix: '초', grade: '서사', slot: '보조무기', desc: '공격력 +8 / 마력 +2. 암속성 계수 ×1.1.', statBonuses: { 공격력: 8, 마력: 2 } };
const ICE_MOON_RELIQUARY_TACHI = { id: 'ice-moon-reliquary-tachi', name: '빙월사리도(氷月舍利刀)', prefix: '초', grade: '서사', slot: '주무기', desc: '태도. 칼등에는 청염의 사리단검에서 추출한 맑고 시퍼런 영혼의 구슬이 박혀 있다. 공격력 +10 / 마력 +4. 냉기 계열 판정 시 주사위 최소치 4를 보장한다.', statBonuses: { 공격력: 10, 마력: 4 } };
const BLUE_RELIQUARY_DAGGER = {"id":"blue-flame-reliquary-dagger","name":"청염의 사리단검","prefix":"","grade":"서사","slot":"보조무기", desc: "턴당 1회 수속·영혼 계열 공격 피해 +2 또는 해당 계열 스킬의 회복량 +2. 공격력 +4.", statBonuses: { 공격력: 4 } };
const OATH_ARMOR = {"id":"repose-oath-armor","name":"영면 서약 갑주","prefix":"준","grade":"서사","slot":"갑옷", desc: "물리 또는 죽음 속성 피해를 타격당 2 줄인다. 두 속성이 겹쳐도 한 번만 경감한다. HP +7.", statBonuses: { 체력: 7 } };
const KARBIN_SWORD = {"id":"karbin-black-iron-sword","name":"카르빈 흑철검","prefix":"초","grade":"희귀","slot":"주무기", desc: "망령·영체·침식 파편 상대 피해 +4. 공격력 +4.", statBonuses: { 공격력: 4 } };
const LIGHTNING_ROD = { id: 'lightning-current-rod', name: '번류의 피뢰침', prefix: '준', grade: '서사', slot: '주무기', desc: '사로나이트로 벼려 번류를 한 점에 모으는 창. 뇌속성 계수 ×1.1.' };
const KARBIN_SPEAR = {"id":"karbin-black-iron-spear","name":"카르빈 흑철창","prefix":"초","grade":"희귀","slot":"주무기","statBonuses":{"공격력":4},"desc":"공격력 +4. 망령·영체·침식 파편 상대 피해 +4."};
const BLUE_FEATHER_EARRING = { id: 'blue-feather-earring', name: '푸른 깃털 귀걸이', prefix: '준', grade: '희귀', slot: '장신구', desc: '민첩 +2, 마력 +1.', statBonuses: { 민첩: 2, 마력: 1 } };
const KARBIN_GAUNTLETS = {"id":"karbin-black-iron-gauntlets","name":"카르빈 흑철 건틀릿","prefix":"초","grade":"희귀","slot":"주무기","statBonuses":{"공격력":3},"desc":"공격력 +3. 망령·영체·침식 파편 상대 피해 +4."};
const SKELETAL_REINS = {"id":"skeletal-horse-reins","name":"해골마의 고삐","prefix":"","grade":"희귀","slot":"사역마/탈것 보조","desc":"해골마를 탈 때 필드 이동·추격·도주 판정 +2."};
const KARBIN_CRIMSON_ARMOR = {
  id: 'karbin-crimson-armor', name: '카르빈의 적각 혈갑', grade: '서사', slot: '갑옷',
  desc: '혈류창조로 빚은 카르빈 양식의 적색 갑주. HP +9. 적안의 구슬: 전투 밖에서 한 장면 동안 희미한 열원 탐지 판정 +1. 부러진 적각: 전투당 한 번 번개 피해를 2 줄인다. 침향의 로브: 독·수면 저항 판정 +2.',
  statBonuses: { 체력: 9 }, source: '혈류창조 합성 (행운 10 / 지능 5)'
};
const SHADOW_THUNDER_RING = { id: 'shadow-thunder-ring', name: '음번의 고리', prefix: '준', grade: '서사', slot: '투구', desc: '장착 시 마력 +3 / 민첩 +3.', statBonuses: { 마력: 3, 민첩: 3 }, source: '까치 상점' };
const CHRISTMAS_CHIME = { id: 'christmas-snow-chime', name: '성탄 눈꽃 풍경', grade: '희귀', slot: '도구', desc: '세션당 한 번, 고요한 종소리로 눈이나 안개 속 아군의 위치를 확인하는 탐색 판정에 +1을 준다.', source: '쿠링스마스 선물상자 개봉 (행운 9)' };
const INCENSE_ROBE = {"id":"incense-robe","name":"침향의 로브","prefix":"","grade":"희귀","slot":"갑옷", desc: "침향을 머금은 로브. HP +4 / 마력 +2.", statBonuses: { 체력: 4, 마력: 2 } };
const BONE_CLOAK = {"id":"bone-cloak","name":"갑골 망토","prefix":"","grade":"희귀","slot":"장신구", desc: "갑골 조각을 엮어 만든 망토. HP +3 / 지능 +2.", statBonuses: { 체력: 3, 지능: 2 } };
const INCENSE_PILLS = {"id":"dry-incense-pill","name":"메마른 침향 환약","prefix":"","grade":"희귀","slot":"소모품","desc":"전투 밖에서 1알을 복용하면 최대 HP와 마력의 40%를 각각 회복하고, 가벼운 피로 또는 출혈 1개를 해소한다. 회복량은 내림한다."};
const WISP_BOTTLES = {"id":"cold-wisp-bottle","name":"도깨비불 유리병","prefix":"","grade":"일반~희귀","slot":"소모품","desc":"1개를 소모해 좁은 범위를 3턴 동안 밝히거나 그 범위의 서사침식 기운을 1턴 동안 밀어낸다."};
const KARBIN_CHEST = {"id":"old-karbin-chest","name":"카르빈의 낡은 궤짝","prefix":"","grade":"희귀","slot":"랜덤 상자","desc":"개봉 시 GM의 갈무리 판정으로 일반~희귀 보상 1개를 얻는다."};
const BLUE_EMBER_BONE = { id: 'blue-ember-bone', name: '희미한 청염의 뼛조각', grade: '희귀', slot: '재료', desc: '희미한 푸른 불씨가 남은 뼛조각. 청염 계열 장비를 수복하는 데 쓰인다.', source: '청염이 스민 뼈 상자 개봉 (행운 3)' };
const BLUE_BONE_CHEST = {"id":"blue-flame-bone-chest","name":"청염이 스민 뼈 상자","prefix":"준","grade":"서사","slot":"랜덤 상자","desc":"개봉 시 GM의 갈무리 판정으로 희귀~준서사 보상 1개를 얻는다."};
const KING_HEIRLOOM_CHEST = {"id":"bone-king-heirloom-chest","name":"갑골왕의 유품 함","prefix":"","grade":"서사","slot":"랜덤 상자","desc":"개봉 시 GM의 갈무리 판정으로 희귀~서사 보상 1개를 얻는다."};
const BONE_SCROLL = {"id":"oracle-bone-scroll","name":"갑골 두루마기","prefix":"","grade":"","slot":"소모품","desc":"1개를 소모해 갑골 문자 해독 또는 고대 기록 조사 판정 1회에 +2를 받는다."};
const BONE_ELIXIR = {"id":"oracle-bone-elixir","name":"갑골영약","prefix":"","grade":"","slot":"소모품","desc":"1개를 복용해 HP 6을 회복하고 다음 공포 저항 판정 1회에 +2를 받는다."};
const SOUL_LEDGER = {"id":"pre-extinction-soul-ledger","name":"봉멸 이전의 영혼 장부 (일부 훼손)","prefix":"","grade":"","slot":"공용 기록","desc":"삼천세계의 영혼이 소멸하는 대신 누군가에게 강제로 빼앗겨 왔다는 물증. 귀인 협력파의 근거로 활용할 수 있다."};

const KURING_DIAL = { id: 'kuring-kururu-dial', name: '쿠링 쿠르르의 다이얼', slot: '도구', desc: '쿠링 쿠르르와 소통할 수 있는 다이얼.' };

const MOONLIGHT_PARCHMENT = { id: 'worn-moonlight-parchment', name: '낡은 달빛 양피지', prefix: '초', grade: '희귀', slot: '마법서', desc: '자신의 상급 이하 스킬에 월속성을 가미한다. 마력 영구 증가 +2.' };
const GOLDEN_CROW_DIE = { id: 'golden-crow-die', name: '황금 까마귀 주사위', prefix: '준', grade: '희귀', slot: '소모품', desc: '주사위 판정 시 이 주사위를 굴릴 수 있다. 해당 굴림에 월속 계율 100%와 행운 보너스 70%를 가중한다.' };

const SILENT_WAX_ENVELOPE = { id: 'silent-wax-envelope', name: '침묵의 밀랍봉투', prefix: '초', grade: '희귀', slot: '문서', desc: '밀랍으로 봉인된 봉투.' };

const STEAM_BOOSTER_LEG = { id: 'steam-booster-leg', name: '스팀부스터 레그', grade: '서사', slot: '하의', desc: "완성형 오토파츠 레그. 고압 증기로 순간 공중 기동과 급회피, 측면·배후 사격을 돕는다. 민첩 +5 / HP +3.", statBonuses: { 민첩: 5, 체력: 3 } };

const RED_KEY_FRAGMENT = { id: 'red-key-fragment', name: '붉은 열쇠조각', slot: '단서', desc: '붉은빛을 띠는 열쇠의 조각.' };

const ONI_HORN = { id: 'tenpaoni-broken-red-horn', name: '텐파오니의 부러진 적각(赤角)', grade: '희귀', slot: '재료·장비', desc: "텐파오니에게서 수습한 부러진 붉은 뿔. 공격력 +2.", statBonuses: { 공격력: 2 } };
const THUNDER_CORE = { id: 'charred-thunder-core', name: '그을린 우레의 핵', grade: '희귀', slot: '소모품', desc: '텐파오니의 전류가 깃든 그을린 핵.' };
const RED_EROSION_ASH = { id: 'red-narrative-erosion-ash', name: '서사침식의 붉은 재', grade: '일반', slot: '재료·단서', desc: '텐파오니 토벌 뒤 수습한 붉은 서사침식의 재.' };
const GOLDEN_ROD_SHARD = { id: 'charred-golden-rod-shard', name: '타다 남은 금쇄봉 파편', grade: '일반', slot: '재료', desc: '화산 전투 뒤 수습한 그을린 금쇄봉 조각.' };

const GOLDEN_ROD = {"id":"tenpaoni-golden-rod","name":"오니 금쇄봉","prefix":"초","grade":"희귀","slot":"주무기 또는 보조무기","desc":"오니가 휘두르던 금빛 봉. 공격력 +3.","statBonuses":{"공격력":3}};
const NASAL_STONE = {"id":"tenpaoni-nasal-stone","name":"비강석","prefix":"","grade":"일반","slot":"재료","desc":"텐파오니에게서 수습한 광물질 결정."};
const ONI_LIGAMENT = {"id":"tenpaoni-ligament","name":"오니의 인대","prefix":"","grade":"일반","slot":"재료","desc":"탄성이 강해 장비 이음새 보강에 쓰이는 인대."};
const ASHEN_PETAL_PLUME = {"id":"ashen-cherry-thunder-plume","name":"잿빛 벚꽃 벼락깃","prefix":"","grade":"희귀","slot":"재료","desc":"붉은 벼락의 잔류 전류가 깃든 잿빛 벚꽃잎."};
const LAVA_SHELL = {"id":"lava-tortoise-shell-fragment","name":"용암 귀갑편","prefix":"","grade":"희귀","slot":"재료","desc":"화산열에 견디는 귀갑 조각. 내열 장비의 재료로 쓸 수 있다."};
const RED_EYE_ORB = {"id":"oni-red-eye-orb","name":"적안(赤眼)의 구슬","prefix":"","grade":"희귀","slot":"도구","desc":"전투 외 사용 시 한 장면 동안 희미한 열원 탐지 판정 +1."};
const EMBER_FLINT = {"id":"ember-flint","name":"불씨 부싯돌","prefix":"","grade":"일반","slot":"도구","desc":"작은 불씨를 피워 등불이나 모닥불을 점화한다."};
const TIGER_SASH = {"id":"tenpaoni-tiger-sash","name":"텐파오니 호피(虎皮) 전대","prefix":"준","grade":"서사","slot":"장신구", desc: "텐파오니의 호피 전대. HP +4 / 마력 +2.", statBonuses: { 체력: 4, 마력: 2 } };
const CHARRED_PARCHMENT = {"id":"tenpaoni-charred-parchment","name":"그을린 양피지","prefix":"","grade":"희귀","slot":"스킬 강화","desc":"1회 사용해 상급 이하 공격 스킬 하나를 강화한다. 강화된 스킬은 전투당 첫 적중에 화염 추가 피해 +2를 준다."};
const ONI_EYEPATCH = {"id":"tenpaoni-eye-patch","name":"오니의 안대","prefix":"","grade":"희귀","slot":"장신구", desc: "눈부심을 가려 주는 붉은 오니의 안대. 지능 +2 / 민첩 +1.", statBonuses: { 지능: 2, 민첩: 1 } };

const RED_INK_BOTTLE = { id: 'red-ink-bottle', name: '붉은 잉크병', grade: '희귀', slot: '소모품·재료', desc: '서늘한 쇠 냄새가 배어 있는 진홍빛 잉크. 마법진이나 부적, 밀서를 작성할 때 사용하면 술식의 지속력이나 판정 성공률이 소폭 올라간다.' };
const ORACLE_BONE_TABLET = { id: 'oracle-bone-tablet', name: '갑골의 계시판 (甲骨의 啓示板)', prefix: '준', grade: '서사', slot: '보조 · 특수', desc: '거북의 등껍질과 짐승의 뼈를 정교하게 깎아 만든 작은 명판. 표면에는 알 수 없는 고대의 쐐기문자와 불에 그을린 균열이 촘촘히 새겨져 있으며, 손에 쥐면 미세하게 맥동한다. 뼈에 새긴 예조 — 전투나 탐색 전 1회, 곧 닥쳐올 위험(함정·기습·약점 등)이나 숨겨진 단서의 방향을 흐릿하게 감지할 수 있다. 착용 시 행운·지능 +2.', statBonuses: { 행운: 2, 지능: 2 } };

const STARLIGHT_SILVER_GLOVES = { id: 'starlight-silver-gloves', name: '별빛을 품은 은장갑 (星光銀)', prefix: '초', grade: '희귀', slot: '장신구', desc: '밤길의 등불 — 어두운 곳에서 장갑을 가볍게 쥐면 손끝에서 희미한 별빛이 새어 나와 주변을 밝힌다. 행운 +2.', statBonuses: { 행운: 2 } };

const HALF_BURNT_TALISMANS = { id: 'half-burnt-talisman-bundle', name: '반쯤 탄 부적 뭉치', slot: '재료', desc: '가장자리가 그을렸지만 일부 문양이 남아 있는 부적 묶음.' };
const BONE_BLOOD_OATH_RING = { id: 'bone-blood-oath-ring', name: '갑골 혈맹 반지', prefix: '준', grade: '서사', slot: '장신구', source: '혈성주조 (지능 8 / 행운 6)', desc: "붉은 갑골문에 혈맹의 맹세를 새긴 반지. 지능 +4 / 행운 +2.", statBonuses: { 지능: 4, 행운: 2 } };
const MAGPIE_OATH_RING = { id: 'magpie-oath-ring', name: '까치의 맹세 반지', prefix: '준', grade: '서사', slot: '장신구', desc: "까치 문양이 새겨진 맹세의 반지. 지능 +3 / 행운 +2.", statBonuses: { 지능: 3, 행운: 2 } };

const FADED_BROOCH = {"id":"faded-silver-brooch","name":"빛바랜 백은 브로치","slot":"장신구","source":"참백궁 부관 잡무실 창고", desc: "빛이 바랜 백은 브로치. 행운 +1.", statBonuses: { 행운: 1 } };
const GUARDIAN_CLOAK = {"id":"worn-guardian-cloak","name":"수호자의 낡은 망토","slot":"장비","source":"참백궁 부관 잡무실 창고", desc: "수호자가 걸쳤던 낡은 망토. HP +3.", statBonuses: { 체력: 3 } };
const SEALSTONE_RING = {"id":"sealstone-ring","name":"봉인석 반지","slot":"장신구","source":"참백궁 부관 잡무실 창고", desc: "작은 봉인석을 끼운 반지. 마력 +2.", statBonuses: { 마력: 2 } };
const WHITE_JADE_NOTEBOOK = {"id":"white-jade-mana-notebook","name":"백옥(白玉) 마력 수첩","slot":"기록물","source":"참백궁 부관 잡무실 창고"};
const SMOKE_CENSER = {"id":"smoke-censer","name":"연막 향로","slot":"도구","source":"참백궁 부관 잡무실 창고"};
const THREAD_AND_NEEDLE = {"id":"thread-and-needle","name":"실타래와 바늘","slot":"도구","source":"참백궁 부관 잡무실 창고"};
const GOLDEN_PASS = {"id":"golden-sphere-pass","name":"금빛 구형 통행패","slot":"증표","source":"참백궁 부관 잡무실 창고"};
const RESIDUAL_OIL = {"id":"congealed-residual-oil","name":"응고된 잔유(殘油) 병","prefix":"초","grade":"서사","slot":"재료","source":"참백궁 부관 잡무실 창고"};
const OMINOUS_CHEST = {"id":"ominous-chest","name":"불길한 궤짝 [🌀]","slot":"상자","source":"참백궁 부관 잡무실 창고"};

const SCARRED_AKASHAR = { id: 'scarred-akashar', name: '삭흔 아카샤르', grade: '전설', slot: '주무기', desc: '공격력 +14. 혈속계수 1.4배. 혈의포식.', statBonuses: { 공격력: 14 } };

const CHRISTMAS_STAR_BROOCH = { id: 'christmas-star-brooch', name: '성탄의 별빛 브로치', prefix: '초', grade: '희귀', slot: '장신구', source: '쿠링스마스 선물상자 개봉 (행운 14)', desc: "성탄 별빛을 머금어 은은하게 빛나는 브로치. 행운 +3 / 마력 +6.", statBonuses: { 행운: 3, 마력: 6 } };
const UNRAVELED_WOOL_SOCKS = { id: 'unraveled-wool-socks', name: '풀어진 털실 양말', grade: '일반', slot: '신발', desc: '장착 시 행운 +1.', statBonuses: { 행운: 1 }, source: '쿠링스마스 선물상자 개봉 (행운 3)' };
const BEAR_CONSTELLATION_GLOVES = { id: 'bear-constellation-gloves', name: '아기곰자리 털장갑', prefix: '준', grade: '희귀', slot: '장신구', desc: "아기곰자리 자수가 놓인 따뜻한 털장갑. 민첩 +2.", statBonuses: { 민첩: 2 } };
const AURORA_CHIME_CANDLE = { id: 'aurora-chime-candle', name: '오로라 종소리 촛불', grade: '희귀', slot: '소모품·특수', desc: '불을 붙이면 오로라빛과 작은 종소리가 퍼진다. 한 장면 동안 눈보라나 안개 속에서 길 찾기 판정 1회에 +2. 사용 후 소모된다.' };
const SNOWMAN_WAX_BUTTON = { id: 'snowman-wax-button', name: '눈사람 촛농 단추', grade: '일반', slot: '잡동사니', desc: '눈사람 장식에서 떨어진 촛농 단추.' };
const AURORA_WAVE_CLOAK = { id: 'aurora-wave-cloak', name: '유화선파(油畫線波) 망토', prefix: '준', grade: '서사', slot: '날개', desc: '민첩 +3. 민첩 수치에 따라 치명타율이 증가한다.', statBonuses: { 민첩: 3 } };
const KURINGSMAS_GIFT_BOX = { id: 'kuringsmas-gift-box', name: '쿠링스마스 선물상자', grade: '서사', slot: '상자', desc: '쿠링스마스를 기념해 받은 선물상자.' };

const KARBIN_EMBER_GLASS = {"id":"karbin-ember-glass","name":"카르빈의 재유리","grade":"일반","slot":"재료","desc":"검은 재가 굳어 생긴 유리 조각. 빛에 비추면 안쪽에 희미한 청염 자국이 드러난다.","source":"불길한 궤짝 개봉 (행운 6)"};
const CHRISTMAS_COOKIE = {"id":"kuringsmas-cinnamon-cookie","name":"성탄 계피 과자","grade":"일반","slot":"소모품","desc":"별 모양 계피 과자. 전투 밖에서 먹으면 HP를 3 회복한다.","source":"쿠링스마스 선물상자 개봉 (행운 5)"};
const WINTER_STAR_FEATHER = {"id":"winter-star-feather","name":"성탄별의 은빛 깃","prefix":"초","grade":"희귀","slot":"소모품","desc":"눈처럼 차가운 은빛 깃털. 사용하면 추위나 눈보라 속에서 길을 찾는 탐색 판정 1회에 +2를 받는다.","source":"쿠링스마스 선물상자 개봉 (행운 11)"};
const CRUMPLED_CHRISTMAS_TAG = { id: 'crumpled-christmas-tag', name: '구겨진 성탄 선물표', grade: '일반', slot: '재료', desc: '붉은 끈이 달린 작은 종이표. 번진 잉크 사이로 성탄 인사가 희미하게 남아 있다.', source: '쿠링스마스 선물상자 개봉 (행운 2)' };
const CHRISTMAS_SUGAR_RIBBON = { id: 'christmas-sugar-ribbon', name: '성탄 설탕 리본', grade: '일반', slot: '소모품', desc: '성탄 장식을 닮은 달콤한 사탕. 전투 밖에서 먹으면 HP를 8 회복한다.', source: '쿠링스마스 선물상자 개봉 (행운 4)' };
const CHRISTMAS_PINE_CANDLE = { id: 'christmas-pine-candle', name: '성탄 솔향 초', prefix: '준', grade: '희귀', slot: '소모품', desc: '솔향이 나는 작은 양초. 불을 밝히면 한 장면 동안 주변을 은은하게 비춘다.', source: '쿠링스마스 선물상자 개봉 (행운 7)' };
const MELTED_STAR_CANDY = { id: 'melted-star-candy', name: '녹아내린 별사탕 방울', grade: '일반', slot: '소모품' };
const AURORA_CHIME_SCARF = { id: 'aurora-chime-scarf', name: '오로라 종소리 머플러', grade: '희귀', slot: '장신구', desc: "오로라빛 실로 짠 머플러. 마력 +2 / 민첩 +1.", statBonuses: { 마력: 2, 민첩: 1 } };
const SNOWFLAKE_BELL = { id: 'snowflake-brass-bell', name: '눈꽃 무늬 놋쇠 방울', grade: '일반', slot: '장신구', source: '쿠링스마스 선물상자 개봉 (행운 3)', desc: "흔들면 작은 종소리가 울릴 뿐 별다른 마력은 느껴지지 않으나, 한겨울의 찬 바람을 조금 막아 주는 소박한 기념품입니다. 행운 +1.", statBonuses: { 행운: 1 } };
const ASH_STAINED_HANDKERCHIEF = { id: 'ash-stained-handkerchief', name: '잿가루 묻은 낡은 손수건', grade: '일반', slot: '소모품', desc: '눅눅한 쇠 냄새와 탄 흔적이 배어 있는 천 조각으로, 불길한 잔향만 남긴 채 이미 효력이 다해 버린 물건입니다.', source: '불길한 궤짝 개봉 (행운 3)' };

const DAWN_COMPASS = { id: 'dawn-path-compass', name: '새벽길 나침반', slot: '도구' };

const WANING_MOON_HOURGLASS = { id: 'waning-moon-hourglass', name: '잔월의 모래시계', slot: '도구' };
const DARK_BLUE_DREAM_CHARM = { id: 'dark-blue-dream-charm', name: '검푸른 꿈 부적', slot: '부적' };

const LITTLE_DEVIL_BADGE = { id: 'little-devil-badge', name: '소악마 뱃지', prefix: '준', grade: '희귀', slot: '장신구', desc: "작은 뿔이 달린 뱃지. 마력 +2.", statBonuses: { 마력: 2 } };
const REINDEER_BOOTS = { id: 'reindeer-boots', name: '순록의 장화', prefix: '준', grade: '서사', slot: '장신구', desc: 'HP +5.', statBonuses: { 체력: 5 } };
const CHRISTMAS_STAR_LANTERN = { id: 'christmas-star-lantern', name: '성탄별의 등잔', prefix: '준', grade: '서사', slot: '도구', desc: '작은 성탄별이 떠 있는 등잔. 세션당 1회, 불을 밝히면 한 장면 동안 주변을 비추고 어둠이나 안개 속에서 길 또는 단서를 찾는 탐색 판정 1회에 +3을 받는다.', source: '쿠링스마스 선물상자 개봉 (행운 13)' };
const CHRISTMAS_BELL = { id: 'christmas-bell', name: '성탄의 종', grade: '일반', slot: '재료' };

const WHITE_FINE_SCREW = { id: 'white-fine-screw', name: '백고운의 나사', prefix: '준', grade: '전설', slot: '재료', desc: '땜장이의 신 시그 싱과 함께 맞춘 첫 번째 나사.' };

const COMMON_WEAPONS = [
  { id: 'magic-gun', name: '마도총', slot: '주무기', desc: "마력을 이용해 공격하는 총. 공격력 +1.", statBonuses: { 공격력: 1 } },
  { id: 'death-scythe', name: '죽음의 낫', slot: '주무기', desc: "긴 자루 끝의 굽은 날로 베는 전투용 낫. 공격력 +1.", statBonuses: { 공격력: 1 } },
  { id: 'spear', name: '창', slot: '주무기', desc: "긴 자루로 거리를 두고 찌르는 무기. 공격력 +1.", statBonuses: { 공격력: 1 } },
  { id: 'staff', name: '지팡이', slot: '주무기', desc: "마력을 모아 주문을 시전하는 데 쓰는 지팡이. 마력 +1.", statBonuses: { 마력: 1 } },
  { id: 'longsword', name: '장검', slot: '주무기', desc: "긴 칼날로 베거나 찌르는 검. 공격력 +1.", statBonuses: { 공격력: 1 } },
  { id: 'tachi', name: '태도', slot: '주무기', desc: "굽은 칼날을 길게 뽑아 쓰는 검. 공격력 +1.", statBonuses: { 공격력: 1 } },
  { id: 'grimoire', name: '마도서', slot: '주무기 또는 보조무기', desc: "주문을 기록하고 영창에 활용하는 책. 마력 +1.", statBonuses: { 마력: 1 } },
  { id: 'gauntlet', name: '건틀릿', slot: '주무기', desc: "손을 보호하며 주먹으로 타격하는 격투 장비. 공격력 +1.", statBonuses: { 공격력: 1 } }
].map(item => ({ ...item, prefix: '', grade: '일반' }));

function toEquipmentSlot({ name, prefix = '', grade = '', desc = '', statBonuses, bound = false }) {
  return { name, prefix, grade, effect: desc, ...(bound ? { bound } : {}), ...(statBonuses ? { statBonuses } : {}) };
}

// 캠페인 지급 기록. 장비는 자동 착용하지 않고 인벤토리에 보관합니다.
const SHUGEN_RAG_CHARM = {"id":"shugen-rag-charm","name":"슈겐 누더기 부적","prefix":"","grade":"희귀","slot":"소모품","desc":"한 번 태우면 주술 저항 판정 1회에 +2를 받는다."};
const UNDERWORLD_ROYAL_SEAL_FRAGMENT = {"id":"underworld-royal-seal-fragment","name":"명왕의 인장 조각","prefix":"초","grade":"희귀","slot":"재료·단서","desc":"명왕의 문장이 일부 남은 조각. 나락의 봉인이나 문장을 해석하는 판정에 +2."};
const VIOLET_AFTERGLOW_RING = {"id":"violet-afterglow-ring","name":"보랏빛 잔광 반지","prefix":"초","grade":"희귀","slot":"장신구","desc":"장착 시 마력 +2.","statBonuses":{"마력":2}};
const VIOLET_BLOODSTONE = {"id":"violet-bloodstone","name":"보랏빛 혈괴석","prefix":"","grade":"희귀","slot":"재료","desc":"피가 굳어 만들어진 보랏빛 광석. 혈속성 장비를 제작하거나 수복하는 데 쓰인다."};
const AURORA_WAVE_STAR_LAMP = { id: 'aurora-wave-star-lamp', name: '유화선파(油畫線波) 별등', prefix: '초', grade: '희귀', slot: '도구', desc: '물결처럼 번지는 별빛으로 한 장면 동안 주변을 밝힌다. 세션당 한 번, 어둠이나 안개 속 탐색 판정에 +2.' };
const BELL_HAIRPIN = { id: 'bell-hairpin', name: '방울 머리핀', grade: '일반', slot: '장신구', desc: "걸음을 옮길 때마다 작은 방울이 울리는 머리핀. 행운 +1.", statBonuses: { 행운: 1 } };
const ASHED_ABYSS_SEAL = { id: 'ashed-abyss-seal', name: '바스러진 나락 봉인편', grade: '일반', slot: '잡동사니', desc: '손끝에서 재처럼 부서지는 봉인 조각.', source: '나락의 궤짝 개봉 (행운 1)' };
const DULL_ABYSS_SHARD = { id: 'dull-abyss-shard', name: '빛바랜 나락 결정', prefix: '준', grade: '희귀', slot: '재료', desc: '희미한 보랏빛이 남은 결정. 혈속성 장비 수복에 쓸 수 있다.', source: '나락의 궤짝 개봉 (행운 4)' };
const ABYSS_LOOT_CHEST = {"id":"abyss-loot-chest","name":"나락의 궤짝","prefix":"준","grade":"서사","slot":"상자","desc":"나락의 봉인이 새겨진 궤짝. 하나씩 개봉하며 내용물은 행운 판정으로 정해진다."};
const KIDNAPPER_FANG = {"id":"kidnapper-fang","name":"키드내퍼 송곳니","prefix":"","grade":"희귀","slot":"재료","desc":"휘어진 송곳니. 관통력을 살리는 무기나 마법 도구의 재료로 쓸 수 있다."};
const HEAVY_GOLD_POUCH = {"id":"heavy-gold-pouch","name":"묵직한 금화 주머니","prefix":"","grade":"희귀","slot":"재화 주머니","desc":"금화가 든 묵직한 주머니. 열기 전까지 금액은 미확인 상태다."};
const WORN_JINGLE_BELL = {"id":"worn-jingle-bell","name":"낡은 방울","prefix":"","grade":"일반","slot":"잡동사니","desc":"표면이 닳은 작은 방울. 흔들면 낮고 탁한 소리가 난다."};
const PURPLE_MANA_STONE = {"id":"purple-mana-stone","name":"자줏빛 마력석","prefix":"준","grade":"희귀","slot":"재료","desc":"자줏빛 마력을 머금은 결정. 마력 저장 도구의 재료로 쓰인다."};
const CONDENSED_EROSION_BLOOD = {"id":"condensed-erosion-blood","name":"응축된 침식혈 병","prefix":"초","grade":"희귀","slot":"재료·단서","desc":"침식의 흔적이 응축된 혈액 표본. 침식의 근원을 분석하는 판정에 +2."};
const SORCERY_BELL_KNOT = {"id":"sorcery-bell-knot","name":"주술 방울 매듭","prefix":"준","grade":"희귀","slot":"도구","desc":"방울과 주술 실로 만든 매듭. 세션당 1회, 주변의 잔류 주력을 감지하는 판정에 +1."};
const CHARRED_EYEBALL = {"id":"charred-eyeball","name":"검게 탄 안구","prefix":"","grade":"희귀","slot":"재료·단서","desc":"검게 탄 표면 아래 보랏빛이 남아 있다. 잔류 주술의 흔적을 조사하는 데 쓰인다."};
const UNDERWORLD_INVERTED_CROSS_PENDANT = {"id":"underworld-inverted-cross-pendant","name":"명왕의 역십자 펜던트","prefix":"준","grade":"서사","slot":"장신구", desc: "검은 역십자에 명왕의 마력이 깃든 펜던트. 마력 +3 / 지능 +2.", statBonuses: { 마력: 3, 지능: 2 } };
const SEAL_RELEASE_KEY = {"id":"seal-release-key","name":"봉인 해제 열쇠","prefix":"초","grade":"희귀","slot":"열쇠·단서","desc":"나락의 문장이 새겨진 열쇠. 문장이 일치하는 봉인을 해제할 수 있다."};
const HORO_SORCERY_NECKLACE = {"id":"horo-sorcery-necklace","name":"호로주술 목걸이","prefix":"초","grade":"희귀","slot":"장신구", desc: "주술이 깃든 호로주술 목걸이. 마력 +3 / 지능 +2.", statBonuses: { 마력: 3, 지능: 2 } };
const HIGH_PURPLE_SPIRIT_FLUID = {"id":"high-purple-spirit-fluid","name":"상급 자줏빛 영액","prefix":"초","grade":"희귀","slot":"소모품","desc":"전투 밖에서 마시면 MP 6을 회복한다."};
const PURPLE_CURSE_FRAGMENT = {"id":"purple-curse-fragment","name":"보랏빛 주력 파편","prefix":"준","grade":"희귀","slot":"재료","desc":"응집된 주력 조각. 주술 도구나 부적의 제작 재료로 사용한다."};
const KIDNAPPER_HEART_CORE = {"id":"kidnapper-heart-core","name":"키드내퍼의 심장핵","prefix":"준","grade":"서사","slot":"재료","desc":"키드내퍼의 힘이 남은 심장 결정. 마력 구동 장비 제작의 핵심 재료다."};
const RUSTED_IRON_HORN = {"id":"rusted-iron-horn","name":"녹슨 쇠뿔","prefix":"","grade":"일반","slot":"재료","desc":"녹이 슨 쇠뿔. 손질하면 금속 장비의 보강재로 쓸 수 있다."};

const FIDELITY_SILVER_RING = { id: 'fidelity-silver-ring', name: '지조의 은반지', prefix: '준', grade: '서사', slot: '장신구', desc: '은빛 고리에 흔들리지 않는 맹세가 새겨져 있다. 장착 시 마력 +3 / 행운 +3.', statBonuses: { 마력: 3, 행운: 3 } };
const BLUE_FLAME_ENGRAVING = { id: 'blue-flame-engraving', name: '청염(靑炎) 각인', grade: '서사', slot: '각인석', desc: '장비 하나에 청염을 새기는 일회용 각인석. 새긴 장비를 착용하면 일반 마력 보정 +3. 같은 각인 효과는 중첩되지 않는다.', statBonuses: { 마력: 3 } };

const DRAGON_WISH_ORB = { id: 'dragon-wish-orb', name: '여의주(如意珠)', prefix: '준', grade: '전설', slot: '보조무기', desc: "용족의 혈류와 기운을 응축한 보옥. 장착자는 몬스터를 처치한 뒤 행운 갈무리 대신 그 몬스터의 마력을 흡수할 수 있다. 마력 +5.", statBonuses: { 마력: 5 } };

const CONQUEROR_BONE_CLOAK = { id: 'conqueror-bone-cloak', name: '페이 스트림', grade: '서사', slot: '장신구', desc: '갑골문과 정복왕 문양이 수놓인 망토로, 장착 시 마력 +6(중첩 불가인 청염 각인 +3 포함)과 행운 +3을 얻는다. 안개·향기에 의한 환각 저항 +2(같은 원인의 침향의 로브 효과와 중첩 불가)를 받고, 세션당 한 번 정복·청염·혈 계통 판정 하나에 +2를 받는다.', statBonuses: { 마력: 6, 행운: 3 }, source: '합성 (지능 14 / 마력 17)' };

const STARLIT_CROSS_ARMOR = { id: 'starlit-cross-armor', name: '별빛 역십자 갑주', grade: '서사', slot: '갑옷', desc: '비강석으로 보강한 투박한 백금 갑주로, 흉부의 역십자와 검게 탄 안구가 공명해 HP +11·마력 +2·저주 및 공포 저항 판정 +2(중복 적용 없음)를 얻으며 은은한 별빛으로 어둠이나 안개 속 탐지·탐색 판정에 +2를 받는다.', statBonuses: { 체력: 11, 마력: 2 }, source: '합성 (지능 9 / 행운 16)' };

const GIANT_SERPENT_SCALE = {"id":"giant-serpent-scale","name":"거대 뱀비늘","prefix":"","grade":"희귀","slot":"재료","desc":"거대한 뱀의 단단한 비늘로, 갑옷의 보강재로 쓰인다.","source":"나가숲의 세 영수"};
const BABY_LOTUS_FLOWER = {"id":"baby-lotus-flower","name":"🌸 아기연수꽃","prefix":"","grade":"희귀","slot":"사역마","desc":"작은 꽃잎을 펼치며 주빈을 따르는 어린 영수.","source":"나가숲의 세 영수"};
const NEUNGI_MUSHROOM = {"id":"neungi-mushroom","name":"🍄능이버섯","prefix":"","grade":"전설","slot":"재료","desc":"능이도사의 영기가 깃든 귀한 버섯.","source":"나가숲의 세 영수"};
const YOKOZUNA_VENOM_GLAND = {"id":"yokozuna-venom-gland","name":"요코즈나 독샘","prefix":"초","grade":"희귀","slot":"재료","desc":"요코즈나에게서 수습한 독샘으로, 독성 연구와 마법 도구 제작에 쓰인다.","source":"나가숲의 세 영수"};
const NAGA_RED_FANG = {"id":"naga-red-fang","name":"붉은 송곳니","prefix":"","grade":"희귀","slot":"재료","desc":"요코즈나에게서 갈무리한 붉은 송곳니.","source":"나가숲의 세 영수"};
const ANCIENT_TREE_ARMOR = {"id":"ancient-tree-armor","name":"고목 갑주","prefix":"준","grade":"서사","slot":"갑옷","source":"나가숲의 세 영수", desc: "고목거북의 단단한 껍질로 만든 갑주. HP +8 / 마력 +2.", statBonuses: { 체력: 8, 마력: 2 } };
const CRIMSON_STAMEN = {"id":"crimson-stamen","name":"붉은 꽃술","prefix":"","grade":"희귀","slot":"재료","desc":"연수식인꽃의 정기가 희미하게 남은 꽃술.","source":"나가숲의 세 영수"};
const GIANT_SPINE = {"id":"giant-spine","name":"거대 척추뼈","prefix":"","grade":"희귀","slot":"재료","desc":"거대한 뱀의 척추뼈로, 장비의 골격을 만드는 데 쓰인다.","source":"나가숲의 세 영수"};
const COIL_SINEW = {"id":"coil-sinew","name":"똬리 힘줄","prefix":"","grade":"일반","slot":"재료","desc":"뱀의 몸을 단단하게 감아 주던 탄력 있는 힘줄.","source":"나가숲의 세 영수"};
const EARTH_SAP = {"id":"earth-sap","name":"대지 수액","prefix":"","grade":"희귀","slot":"재료","desc":"흙 내음을 머금은 고목거북의 수액.","source":"나가숲의 세 영수"};
const COOL_BEAK = {"id":"cool-beak","name":"서늘한 부리","prefix":"","grade":"희귀","slot":"재료","desc":"차가운 바람의 기운이 남은 무영학의 부리.","source":"나가숲의 세 영수"};
const ROTTED_PEARL_PENDANT = {"id":"rotted-pearl-pendant","name":"썩은 진주 팬던트","prefix":"","grade":"희귀","slot":"장신구","source":"나가숲의 세 영수", desc: "탁해진 진주에 나가의 옅은 영기가 남아 있다. 마력 +2 / 행운 +1.", statBonuses: { 마력: 2, 행운: 1 } };
const FROST_REPOSE_SOCKS = { id: 'frost-repose-socks', name: '서리영면 버선', prefix: '준', grade: '전설', slot: '신발', desc: '지능 +7 / 마력 +7 / HP +7. 종종 적을 잠듦 상태로 만든다.', statBonuses: { 지능: 7, 마력: 7, 체력: 7 } };
const MOONWALK_SHOES = { id: 'moonwalk-shoes', name: '달걸음 신발', grade: '희귀', slot: '신발', desc: '도망 판정에 고정 수치 +1. 민첩 +3 / HP +1.', statBonuses: { 민첩: 3, 체력: 1 } };
const FROST_PEARL_BOOTS = { id: 'frost-pearl-boots', name: '서리 진주 장화', prefix: '준', grade: '서사', slot: '신발', desc: '눈꽃 정령석과 진주를 얼음 꽃잎 장화에 융합해 지능 +4 / 마력 +4를 얻고, 전투당 첫 빙속성 공격 적중 시 추가 피해 +1을 준다.', statBonuses: { 지능: 4, 마력: 4 }, source: '얼음 꽃잎 장화 강화' };
const ICE_PETAL_BOOTS = {"id":"ice-petal-boots","name":"얼음 꽃잎 장화","prefix":"초","grade":"희귀","slot":"신발","source":"나가숲의 세 영수", desc: "얼음 꽃잎으로 장식한 장화로, 눈과 얼음 위에서 발을 디디기 쉽다. 민첩 +3 / HP +2.", statBonuses: { 민첩: 3, 체력: 2 } };
const SNOW_SPIRIT_STONE = {"id":"snow-spirit-stone","name":"눈꽃 정령석","prefix":"","grade":"희귀","slot":"재료","desc":"눈꽃처럼 갈라진 결정에 냉기가 깃들어 있다.","source":"나가숲의 세 영수"};
const MOSS_CARAPACE = {"id":"moss-carapace","name":"이끼 등갑","prefix":"","grade":"희귀","slot":"재료","desc":"고목거북의 등에서 떨어져 나온 이끼 덮인 갑각.","source":"나가숲의 세 영수"};
const CENTURY_ROOT = {"id":"century-root","name":"백년 뿌리","prefix":"","grade":"희귀","slot":"재료","desc":"오래 묵은 나무뿌리로, 대지 계열 술식 도구의 재료로 쓰인다.","source":"나가숲의 세 영수"};
const WHITE_FEATHER_WIND_MANUAL = {"id":"white-feather-wind-manual","name":"스킬비전: 백우풍","prefix":"초","grade":"희귀","slot":"스킬 비전","desc":"영기가 깃든 흰 깃털로 바람을 일으키는 무영학의 도술을 기록한 비전.","source":"나가숲의 세 영수"};
const SILVER_BUNDLE = {"id":"silver-bundle","name":"은화 보따리","prefix":"","grade":"일반","slot":"재화 주머니","desc":"은화가 들어 있으며 액수는 개봉할 때 확인한다.","source":"나가숲의 세 영수"};
const MIASMA_VINE = {"id":"miasma-vine","name":"독기 덩굴","prefix":"","grade":"희귀","slot":"재료","desc":"연수식인꽃에게서 잘라낸 독기 어린 덩굴.","source":"나가숲의 세 영수"};
const FROST_POWDER_CHEST = {"id":"frost-powder-chest","name":"서리 가루 궤짝","prefix":"","grade":"희귀","slot":"상자","desc":"틈새에서 서릿가루가 새는 궤짝으로, 개봉 시 내용물을 확인한다.","source":"나가숲의 세 영수"};
const NEUNGI_SAGE_GIFT_BOX = {"id":"neungi-sage-gift-box","name":"능이도사 선물상자","prefix":"준","grade":"서사","slot":"상자","desc":"능이도사가 건넨 선물상자로, 개봉 시 내용물을 확인한다.","source":"나가숲의 세 영수"};
const SPORE_MYCELIUM = {"id":"spore-mycelium","name":"포자 균사체","prefix":"","grade":"희귀","slot":"재료","desc":"버섯화된 연수식인꽃에서 수습한 포자와 균사의 덩어리.","source":"나가숲의 세 영수"};
const SHADOWLESS_TAIL_HAT = {"id":"shadowless-tail-hat","name":"무영 꽁지 삿갓","prefix":"초","grade":"희귀","slot":"투구","source":"나가숲의 세 영수", desc: "무영학의 꽁지깃이 달린 삿갓으로, 바람이 불면 깃이 희미해진다. 민첩 +3 / 지능 +2.", statBonuses: { 민첩: 3, 지능: 2 } };
const SPIRIT_ESSENCE_CRYSTAL = {"id":"spirit-essence-crystal","name":"정기 결정","prefix":"","grade":"희귀","slot":"재료","desc":"영수의 정기가 응축된 작은 결정.","source":"나가숲의 세 영수"};

const KURURU_DICE = { id: 'kururu-dice', name: '쿠르르 다이스', grade: '신화', slot: '특수', desc: '환력을 먹어치우는 연백옥색 주사위. 다이스가 보랏빛이 될 때마다 환신에게 소원을 빌 수 있으며, 그 소원은 반드시 이루어진다.' };
const BARDBOLR_MASK = { id: 'bardbolr-mask', name: '🥥바드볼르의 가면', grade: '전설', slot: '투구', desc: '착용 조건: 길잡이. HP +8 / 민첩 +11. 길을 잡을 때 D값을 ±1씩 조정할 수 있다. 11인의 공천명 중 1인(Yellow)과 혼의 대화가 가능하다.', statBonuses: { 체력: 8, 민첩: 11 } };
const BURNT_HEART = { id: 'burnt-heart', name: '타버린 심장', slot: '재료', desc: '불에 타 검게 남은 심장.' };

const ABYSS_STAR_RING = { id: 'abyss-star-ring', name: '나락의 별무리 반지', prefix: '준', grade: '서사', slot: '장신구', desc: '장착 시 마력 +4 / 행운 +2.', statBonuses: { 마력: 4, 행운: 2 }, source: '나락의 궤짝 개봉 (행운 14)' };

const KATANA_SAKURAI = { id: 'katana-sakurai', name: '카타나 사쿠라이', grade: '서사', slot: '주무기', desc: '공격력 +7 / 민첩 +4. 3번 연공할 때마다 벚잎이 흩날린다.', statBonuses: { 공격력: 7, 민첩: 4 } };

const THORNBUSH_CLASSIC = { id: 'thornbush-classic', name: '가시덤불 클래식', grade: '서사', slot: '갑옷', desc: 'HP +13. 물리 공격을 받으면 공격자에게 가시 피해와 치유량 3% 감소를 부여한다. [태그: 녹진해지기]', statBonuses: { 체력: 13 } };

const RESONANCE_EQUIPMENT_BOX = { id: 'resonance-equipment-box', name: '준전설급 장비박스', prefix: '준', grade: '전설', slot: '상자', desc: '공명을 깨우치고 특훈을 완료한 보상으로 받은 장비 상자.' };
const WHITE_WING_HELM = { id: 'white-wing-helm', name: '백익의 기도 투구', prefix: '준', grade: '전설', slot: '투구', desc: '마력 +5. 한 전투에 한 번, 아군을 치유할 때 대상 1명의 HP를 추가로 4 회복한다.', statBonuses: { 마력: 5 } };
const SIX_HAND_OGRE_FIGURINE = { id: 'six-hand-ogre-figurine', name: '여섯깨비 조각품', grade: '서사', slot: '장식품', desc: '귀문함에서 찾은 여섯 손의 아수라 조각품.' };
const FEATHER_LEGGINGS = { id: 'feather-leggings', name: '친편 깃털 레깅스', prefix: '준', grade: '전설', slot: '바지', desc: 'HP +7 / 마력 +3. 회피 판정의 주사위 최솟값이 3으로 고정된다.', statBonuses: { 체력: 7, 마력: 3 } };
const HUNGRY_BOOTS = { id: 'hungry-boots', name: '굶주린 자의 부츠', prefix: '준', grade: '전설', slot: '신발', desc: '공격력 +8 / 민첩 +4. 허기 상태일 때 공격 계수 ×1.3.', statBonuses: { 공격력: 8, 민첩: 4 } };
const MOON_SHADOW_EARRING = { id: 'moon-shadow-wave-earring', name: '월영 파도 귀걸이 (月影波紋 耳環)', prefix: '준', grade: '전설', slot: '장신구', desc: '마력 +5. [태그: 월영] 턴을 소모해 일격을 물결처럼 부드럽게 흘려보낼 수 있다.', statBonuses: { 마력: 5 } };
const BLUE_DRAGON_EYE = {"id":"blue-dragon-eye","name":"쪼그라든 푸른눈","prefix":"준","grade":"서사","slot":"재료","desc":"각룡의 푸른눈이 쪼그라들어 남은 재료."};
const SLOW_WALKERS_SHOES = {"id":"slow-walkers-shoes","name":"느린자의 걸음","prefix":"초","grade":"희귀","slot":"신발","desc":"나무늘봉 털로 주조한 생가죽 신발. 민첩 −10 / 공격력 +10 / HP +10. 회피율 저하 및 느릿함 전이 보너스.","statBonuses":{"민첩":-10,"공격력":10,"체력":10}};
const TEGACHEOL_WATCH = {"id":"tegacheol-silver-watch","name":"테가철의 은시계","grade":"EPICSDG","slot":"전투 아이템 · 소모품","desc":"사자의 파편이 그려진 은시계. 사력으로 운용되는 이형 팬텀 나사를 조이면 60% 확률로 자신의 마비를 치료하고 추가 행동 기회를 얻는다. 상대가 주금속성자라면 추가 공격 기회도 얻는다. (Onthe:RX)"};
const MANA_ABSORPTION_STONE = {"id":"mana-absorption-stone","name":"흡마석","grade":"서사","slot":"재료","desc":"자연에서 발견되는 연보라색 광체. 약물, 독소, 기체, 액체 등을 흡수해 내부 구조에 저장한다. 주로 마력과 기척을 흡입하는 무구나 아이템을 만드는 데 쓰인다."};
const FOAM_BLADE_PART = {"id":"foam-blade-part","name":"거품의 삭","prefix":"초","grade":"전설","slot":"파츠","desc":"실버 스테인리스로 주조한 요리체 파츠. 초당 수천 번 회전하며 무엇이든 거품으로 만든다. 잘못 다루면 손도 분쇄돼 거품이 될 수 있다. [보정치 +13 ×1.3]"};
const ELECTRIC_PANTS = {"id":"electric-pants","name":"일렉싯 팬츠","prefix":"초","grade":"희귀","slot":"바지","desc":"전격 피격 내성 30%. 체력 +4 / 마력 +2.","statBonuses":{"체력":4,"마력":2}};
const BLUE_MOON_TACHI = {"id":"blue-moon-tachi","name":"청염(靑炎)을 베는 태도 — 벽월(碧月)","prefix":"준","grade":"전설","slot":"주무기 · 도검","desc":"공격력 +3. 공격 주사위 최솟값 3. [태그: 청염의 잔화] 명중 시 대상에게 푸른 불씨를 남겨, 다음 1~2턴 동안 지속적인 추가 피해를 주고 정신 간섭·저주 저항을 약화시킨다.","statBonuses":{"공격력":3}};
const ASH_CROW_WINGS = {"id":"ash-crow-wings","name":"회명(灰冥) 까마귀 날개","prefix":"준","grade":"전설","slot":"날개","desc":"민첩 +7. 공중 기동 및 은신·기습·민첩 판정 +3. [태그: 잿빛 장막]","statBonuses":{"민첩":7}};
const THORNBUTTERFLY_PENDANT = {"id":"thornbutterfly-pendant","name":"자애(慈愛)의 가시나비 펜던트","prefix":"준","grade":"전설","slot":"장신구 · 목걸이","desc":"평소에는 차분한 백옥빛을 띠지만, 악마나 침식의 기운이 다가오면 미세하게 떨리며 길을 비춘다. 행운 +7 / 마력 +7.","statBonuses":{"행운":7,"마력":7}};
const SKILL_ENHANCEMENT_BOOK = {"id":"skill-enhancement-book","name":"스킬강화의 서","grade":"서사","slot":"소모품","desc":"[D12] 특정 스킬을 더 나은 방면으로 강화한다. 12: 각성 / 11~9: 대성공 / 7~6: 성공 / 5~2: 실패 / 1: 스킬 소멸."};
const KOBOLD_CANDLE = {"id":"kobold-candle","name":"양초","grade":"일반","slot":"전리품","desc":"코볼트 광부가 광물 채집 시 사용하는 촛농이다. 부싯돌로 불을 붙이면 주변 3피트를 밝힌다."};
const BLACK_HEAVEN_LEGGINGS = {"id":"black-heaven-leggings","name":"흑천하갑","grade":"서사","slot":"바지","desc":"[레벨 제한 6] 검은 잣천을 두른 철제 바지. 마력 내성 0.4, 마법 피격 소량 내성, 주문력 증가 0.4. 체력 +8 / 마력 −4 / 공격력 +4.","statBonuses":{"체력":8,"마력":-4,"공격력":4}};
const SAKAGEOREUK = {"id":"sakageoreuk","name":"사카거륵","prefix":"초","grade":"전설","slot":"전투보조","desc":"턴을 소모하지 않고 사카거륵을 현현한다. 시전 즉시 공간을 사바세계로 규정하고 아군이 사바의 영향을 받지 않게 한다."};
const BLOOD_MARKED_CHALICE = {"id":"blood-marked-chalice","name":"《핏빛 문양의 은제 성배》","slot":"골동품","desc":"핏빛 문양이 새겨진 고대의 은제 성배. 담긴 액체의 마력과 독성을 감별하며, 강한 마력이 담긴 액체를 부으면 문양이 붉게 빛난다. 전투 중 사용 불가. 특정 의식이나 연금술의 매개체로 쓸 수 있다."};
const WHITE_DEER_WINGS = {"id":"white-deer-wings","name":"백록익(白鹿翼)","prefix":"준","grade":"전설","slot":"날개","desc":"순수한 영기(靈氣)를 깃털 끝에 엮어 빚은 한 쌍의 날개. 펼칠 때마다 은빛 이슬이 흩날리며 서사침식의 탁한 기운을 밀어낸다. 체력 +5 / 민첩 +5 / 마력 +5.","statBonuses":{"체력":5,"민첩":5,"마력":5}};

const CLOUD_SEA_WINGS = { id: 'white-gold-cloud-sea-wings', name: '백금(白金)의 운해익(雲海翼) (改)', prefix: '준', grade: '전설', slot: '날개', desc: '순백의 금합(金合) 깃털을 엮어 빚은 한 쌍의 날개. 펼칠 때마다 맑은 종소리와 함께 은빛 안개가 흩어진다. 회피 주사위 최솟값 3. [태그: 정화의 깃결] 전투당 1회, 아군 1명에게 걸린 해로운 효과를 해제한다. 민첩 +2 / 마력 +2.', statBonuses: { 민첩: 2, 마력: 2 } };
const GOBLIN_SCARLET_LETTERS = { id: 'goblin-scarlet-letters', name: '도깨비 주홍글씨', prefix: '초', grade: '희귀', slot: '주무기 · 마도서', desc: '도깨비의 주홍빛 글귀가 새겨진 마도서. MP +3.', statBonuses: { 마력: 3 } };
const WHITE_MOON_BOOTS = { id: 'white-moon-boots', name: '조운(潮雲) 백월화(白月靴)', prefix: '준', grade: '전설', slot: '신발', desc: '민첩 +7 / 월속성 계수 ×1.3. [태그: 잔광 도약] 엄청난 높이까지 뛰어오른다. [가벼운 착지]', statBonuses: { 민첩: 7 } };
const GODDESS_MANA_CRYSTAL = { id: 'goddess-mana-crystal', name: '여신 마력결정', grade: '???', slot: '재료', desc: '샤리아의 통증을 담은 결정.' };
const BLUE_FLAME_DEATH_WINGS = { id: 'blue-flame-death-wings', name: '청염(靑炎)의 사익(死翼)', prefix: '준', grade: '전설', slot: '날개', desc: 'HP +6 / 민첩 +6. 펼칠 때마다 서늘한 쇠 냄새와 함께 푸른 불티가 흩날리며, 주위의 탁한 주력과 원념을 불태운다.', statBonuses: { 체력: 6, 민첩: 6 } };
const GODDESS_SERUM = { id: 'goddess-serum', name: '여신의 혈청', prefix: '준', grade: '전설', slot: '재료', desc: '(금단)' };
const TAKANUKE = {"id":"takanuke","name":"타카누케","grade":"전설","slot":"바지","desc":"[고유 전설 · タカヌケ] 덧댄 천으로 감싼 가죽바지. 떨어지는 아룡의 비늘과 흑사자 모피를 사용했다. 공격력 +14 / HP +14. [대성 3착 시너지] 액션 ‘땅그림잣분신’을 획득하고, 허리춤에서 필요한 미지 물품을 꺼내 쓸 수 있다.","statBonuses":{"공격력":14,"체력":14}};
const DRAGON_RED_EYE = {"id":"dragon-red-eye","name":"각룡의 적안","grade":"전설","slot":"마안","desc":"[영웅급 전설] 각룡주갑 번뇌운을 토벌하고 생기 있는 눈을 적출하면 얻을 수 있다. 착용자의 오른쪽 눈을 적출하고 삽입해 착용한다. 착용 시 적의 약점을 상시 파악하며 자신의 공격은 항상 치명타가 된다."};
const HONEY_LANCE = {"id":"honey-lance","name":"랜스 오브 허니","grade":"서사","slot":"한손 무구","desc":"레벨 제한 4. 괴팍한 정예 허니바오의 애장품인 꿀 바른 창. 공격력 +3 / 비거리 확대. 간혹 창끝에서 떨어지는 꿀이 체력을 회복시킨다. [추가 개방] 최대 체력 +2.","statBonuses":{"공격력":3}};
const GOLD_SPIRIT_SHARD = {"id":"gold-spirit-shard","name":"금색 정령의 파편","grade":"서사","slot":"무구 재료","desc":"[타입: 금] 금속성 정령수의 강력한 마력을 상징하는 황금빛 파편. 금속성 제어력에 따라 황금빛 시너지를 일으킬 수 있다."};
const BLOOD_THUNDER_MOON_TACHI = { id: 'blood-thunder-moon-tachi', name: '혈전(血電)의 흡월도', prefix: '초', grade: '서사', slot: '주무기', desc: '태도. 공격력 +12 / 마력 +8 / 민첩 −2. 혈속성 또는 뇌·일속성 공격 시 추가 +2 보정을 받는다.', statBonuses: { 공격력: 12, 마력: 8, 민첩: -2 } };
const FROST_MOON_BLADE = { id: 'frost-moon-blade', name: '서리월도 (霜月刀)', grade: '서사', slot: '무기', desc: '레벨 제한 5. 적중 시 냉기를 발산해 상대를 둔화시키고, 일정 확률로 빙결 또는 응축 상태를 부여한다. 공격력 +7 / 민첩 +2. [추가개방]', statBonuses: { 공격력: 7, 민첩: 2 } };
const GOBLIN_DUMPLING = { id: 'goblin-dumpling', name: '도깨비 경단', grade: '서사', slot: '취식', desc: '야차번대 특제로 빚은 경단. 섭취 시 KHP 10을 회복한다. [태그: 도깨비 경단섭취]' };
const ASURA_ELIXIR = { id: 'asura-elixir', name: '아수라 묘약', prefix: '준', grade: '전설', slot: '비약', desc: '5번대 아수라의 비급으로 전해지는 묘약. 복용 시 공명 KHP 절대값 +5. 한 번에 여러 병을 복용하면 침식의 저주로 혼이 소멸한다.' };
const GOLDEN_WORLD_SCARAB = { id: 'golden-world-scarab', name: '황금만상 풍뎅이 (귀속)', bound: true, prefix: '준', grade: '신화', slot: '사역마', desc: '만라가 내린 황금 풍뎅이. 클로비스에게 귀속된다. 마력 +17. [만상의 금빛] 전투당 1회, 클로비스가 받는 피해를 최대 8 줄인다. [황금 길잡이] 세션당 1회, 탐색 판정에 +3을 부여한다.', statBonuses: { 마력: 17 } };
const RONERO_HOLOMATIC = {"id":"ronero-holomatic","name":"로네로 홀로마틱","grade":"전설","slot":"전투 소모품","desc":"전투 중 사용하면 66인의 로네로 중 1척의 신기류를 축조해 홀로마틱으로 소환한다. 소환된 기류는 정신적 측면에서 아군 편에 서서 싸울 가능성이 높다. [스킬 액션 L U]"};
const KNOWLEDGE_SHARD = {"id":"knowledge-shard","name":"지식의 파편","grade":"희귀","slot":"소모품","desc":"작은 갈색 조각. 원하는 질문을 생각하며 조각을 흩뜨려 부수면 답이 나타난다. 파편을 모아 □□□ □□을 제작할 수도 있다."};
const GOBLIN_CAP = { id: 'goblin-cap', name: '도깨비 감투', grade: '서사', slot: '모자', desc: '투명하여 형태를 알아볼 수 없는 도깨비의 감투. 전 스탯 +2. [태그 액션: 홀롱깨비의 감투놀이] 몸 전체를 투명하게 만들고 민첩을 최대치로 높인다. 지속시간 150초, 시전 대기 7일. 마족은 시전 대기가 없다.', statBonuses: { 체력: 2, 공격력: 2, 마력: 2, 민첩: 2, 행운: 2, 지능: 2 } };
const EROSION_REVERSE_SCALE = {"id":"erosion-reverse-scale","name":"침식역린 조각","prefix":"","grade":"서사","slot":"강화재료","desc":"침식룡의 역린에서 떨어진 조각. 침식 저항 장비를 강화하는 데 쓰인다.","source":"침식룡 토벌전"};
const BLUE_HAZE_CORE = {"id":"blue-haze-core","name":"푸른 아지랑이의 핵","prefix":"초","grade":"서사","slot":"강화재료","desc":"침식룡의 껍질 속에 응축된 푸른 아지랑이. 마력 방출을 증폭하는 무구에 쓸 수 있다.","source":"침식룡 토벌전"};
const GNISILA_BLACK_PLUME = {"id":"gnisila-black-plume","name":"그니실라의 검은 깃결","prefix":"","grade":"서사","slot":"재료·단서","desc":"그니실라의 그림자가 남긴 검은 깃결. 아지랑이의 잔향을 추적하는 단서가 된다.","source":"침식룡 토벌전"};
const BLACK_KING_MEDAL = {"id":"black-king-goblin-medal","name":"흑왕의 도깨비 훈장","prefix":"준","grade":"서사","slot":"장신구","desc":"흑왕이 침식룡 토벌을 기려 내린 훈장. HP +3 / 행운 +2.","source":"침식룡 토벌전","statBonuses":{"체력":3,"행운":2}};
const WHITE_DRAGON_FANG = {"id":"erosion-white-dragon-fang","name":"침식백룡의 송곳니","prefix":"","grade":"서사","slot":"무구 재료","desc":"침식룡의 턱에서 수습한 흰 송곳니. 관통형 무구를 벼리는 데 쓰인다.","source":"침식룡 토벌전"};
const HAZE_BREATH_BOTTLE = {"id":"haze-breath-bottle","name":"아지랑이 숨결 병","prefix":"준","grade":"서사","slot":"전투 소모품","desc":"병을 열어 잔류 숨결을 흩뿌린다. 적 1기의 다음 명중 판정에 −2를 부여한다.","source":"침식룡 토벌전"};
const FINALITY_DRAGON_EYE = {"id":"finality-dragon-eye","name":"만상종결의 용안","prefix":"준","grade":"전설","slot":"강화재료","desc":"침식룡의 눈에서 응결된 결정. 결계나 침식으로 가려진 약점을 드러내는 장비의 재료다.","source":"침식룡 토벌전"};
const BLACKSTONE_SCALE_ARMOR = {"id":"blackstone-scale-armor","name":"흑석 비늘 갑주","prefix":"초","grade":"서사","slot":"갑옷","desc":"흑석처럼 굳은 용의 비늘로 엮은 갑주. HP +12 / 마력 +2.","source":"침식룡 토벌전","statBonuses":{"체력":12,"마력":2}};
const EPIC_DEMON_SCROLL = {"id":"epic-demon-scroll","name":"서사의 두루마귀","prefix":"초","grade":"서사","slot":"스킬 강화","desc":"1회 소모해 왕급 이하 스킬 하나를 강화한다. 강화 효과는 GM 판정으로 정한다.","source":"침식룡 토벌전"};
const EROSION_HEART_STONE = {"id":"erosion-heart-stone","name":"침룡의 심장석","prefix":"","grade":"서사","slot":"강화재료","desc":"침식룡의 심장에서 응고된 검푸른 광석. 마력 저장 장비의 핵으로 쓸 수 있다.","source":"침식룡 토벌전"};
const NORTHERN_GALE_CLOAK = {"id":"northern-gale-cloak","name":"북부 칼바람의 망토","prefix":"준","grade":"전설","slot":"날개","desc":"북부의 칼바람을 머금은 망토. 민첩 +6 / HP +3.","source":"침식룡 토벌전","statBonuses":{"민첩":6,"체력":3}};
const BLACK_FLAME_ENGRAVING = {"id":"black-flame-engraving","name":"흑염의 각인","prefix":"","grade":"서사","slot":"각인석","desc":"1회 소모해 무기 하나에 흑염을 새긴다. 각인한 무기의 전투당 첫 적중에 흑염 피해 +2.","source":"침식룡 토벌전"};
const EROSION_ASH = {"id":"narrative-erosion-ash","name":"서사침식 잿가루","prefix":"","grade":"일반","slot":"재료·단서","desc":"침식룡이 쓰러진 자리에 남은 잿가루. 서사침식의 잔류 기운을 조사하는 데 쓰인다.","source":"침식룡 토벌전"};
const YAKSHA_DAGGER = {"id":"yaksha-dagger","name":"야차의 비수","prefix":"초","grade":"서사","slot":"보조무기","desc":"검은 오니 투사들이 쓰는 비수. 공격력 +6 / 민첩 +2.","source":"침식룡 토벌전","statBonuses":{"공격력":6,"민첩":2}};
const ABYSS_CLAW_KNUCKLES = {"id":"abyss-claw-knuckles","name":"심연의 발톱 너클","prefix":"","grade":"서사","slot":"주무기","desc":"침식룡의 발톱을 박은 너클. 공격력 +6 / 민첩 +1.","source":"침식룡 토벌전","statBonuses":{"공격력":6,"민첩":1}};
const SHADOW_RING = {"id":"raid-shadow-ring","name":"그림자 반지","prefix":"초","grade":"서사","slot":"장신구","desc":"나락의 그림자를 품은 반지. 민첩 +4 / 마력 +3.","source":"침식룡 토벌전","statBonuses":{"민첩":4,"마력":3}};
const DOTORI_DIE = {"id":"dotori-die","name":"도톨이 주사위","prefix":"","grade":"희귀","slot":"소모품","desc":"굴림 직후 1회 소모해 주사위 하나를 다시 굴릴 수 있다. 새 결과를 사용한다.","source":"침식룡 토벌전"};
const ANCIENT_TRANSIT_TOME = {"id":"ancient-transit-tome","name":"고대 전이진서","prefix":"준","grade":"서사","slot":"마법서","desc":"고대 전이진의 구조를 기록한 책. 전이진을 해석하거나 복원하는 지능 판정에 +2.","source":"침식룡 토벌전"};
const DRAGON_BLOOD_GREAVES = {"id":"dragon-blood-greaves","name":"용혈의 각반","prefix":"초","grade":"서사","slot":"바지","desc":"용혈을 입혀 굳힌 각반. HP +8 / 민첩 +3.","source":"침식룡 토벌전","statBonuses":{"체력":8,"민첩":3}};
const DRAGON_BLOOD_CHAIN_SPEAR = {"id":"dragon-blood-chain-spear","name":"용혈의 쇄창","prefix":"초","grade":"서사","slot":"주무기","desc":"용혈로 벼린 창날을 쇠사슬에 연결한 무구. 공격력 +8 / 민첩 +2.","source":"침식룡 토벌전","statBonuses":{"공격력":8,"민첩":2}};
const DRAGON_BLOOD_BOOTS = {"id":"dragon-blood-boots","name":"용혈의 부츠","prefix":"초","grade":"서사","slot":"신발","desc":"침식룡 가죽에 용혈을 스며들게 한 부츠. 민첩 +5 / HP +4.","source":"침식룡 토벌전","statBonuses":{"민첩":5,"체력":4}};
const DRAGON_GOLD_POUCH = {"id":"erosion-dragon-gold-pouch","name":"금화 주머니","prefix":"","grade":"희귀","slot":"재화 주머니","desc":"침식룡 토벌 보수로 받은 금화 주머니. 금액은 개봉할 때 확인한다.","source":"침식룡 토벌전"};
const KING_EAGLE_TALON = { id: 'king-eagle-talon', name: '왕독수리 발톱', prefix: '초', grade: '희귀', slot: '재료', desc: '적명 그라니칸 경계지대에 서식하는 왕독수리의 발톱이다.' };
const MECHANIC_TOOL_BUNDLE = { id: 'mechanic-tool-bundle', name: '기계공 꾸러미', prefix: '초', grade: '희귀', slot: '잡업뭉치', desc: '이동식 엔지니어링을 가능케 하는 휴대용 칼붙이들. 수리·엔지니어링 판정 시 D +1. [ONTHERX]' };
const SPARK_GAUNTLET = { id: 'spark-gauntlet', name: '찌릿 건틀렛', grade: '서사', slot: '주무기', desc: '[히든 무구 · 일속성] 역사로 전해 내려오는 용비늘 무구를 본떠 만든 푸른 밀랍색 보형 건틀렛. 안정적인 착용감을 주며 ATK +6 / 민첩 +6을 부여한다. 공격할 때 낮은 확률로 장갑에 푸른 번개가 일어나 같은 턴에 한 번 더 공격할 수 있다.', statBonuses: { 공격력: 6, 민첩: 6 } };
const HOPELESS_BLUE_EARLIP = { id: 'hopeless-blue-earlip', name: '호프리스 블루 이어립', prefix: '초', grade: '전설', slot: '장신구', desc: '뫼비우스 문양의 귀걸이. MP +8 / 행운 +8. [태그: ♾️호프리스] 아군 전열에서 위아래에 있는 아군의 렌을 모두 소모해 그중 한 명을 부활시키고 내 렌을 모두 회복한다. 재사용 대기 8일.', statBonuses: { 마력: 8, 행운: 8 } };
const DEATH_BINDING_COLLAR = { id: 'death-binding-collar', name: '사목줄', grade: '서사', slot: '주술 도구', desc: '대상이 스스로 목줄을 채우면 사속박 주술이 성립한다. 그 목줄을 염원의 끈으로 당기면 사속박 대상은 사망한다.' };
const AQUILA_INSIGNIA_HELM = { id: 'aquila-insignia-helm', name: '아퀼라 훈낭투구', prefix: '준', grade: '서사', slot: '투구', desc: '아퀼라 공국의 독수리 훈장이 새겨진 투구. 민첩 +4.', statBonuses: { 민첩: 4 } };
const DEATH_GOD_NOTE = { id: 'death-god-note', name: '사신의 쪽찌', slot: '쪽지', desc: '장의사 하트가 건넨 쪽지. 돈신과 극조의 위치 및 사역 비법이 적혀 있다.' };
const ASH_STAFF = { id: 'ash-staff', name: '재의 지팡이', prefix: '초', grade: '희귀', slot: '보조무기', desc: '회색빛이 감도는 메탈 지팡이. 내부에 주사사 오펠이 직접 설계한 마법진이 새겨져 사용자의 마력을 끌어올린다. [언커먼] ATK +6 / 마력 +6.', statBonuses: { 공격력: 6, 마력: 6 } };
const DAWN_WEAVER_GAUNTLET = { id: 'dawn-weaver-gauntlet', name: '여명을 엮는 건틀릿', grade: '전설', slot: '주무기', desc: '새벽빛이 손등의 금실을 따라 흐르는 건틀릿. ATK +10 / 민첩 +4.', statBonuses: { 공격력: 10, 민첩: 4 } };
const MOONLIGHT_OBSIDIAN_LANTERN = { id: 'moonlight-obsidian-lantern', name: '월광 흑요등', grade: '전설', slot: '보조무기', desc: '흑요석 틈새로 은빛 불꽃을 피워 올리는 등잔. 마력 +10 / 지능 +4.', statBonuses: { 마력: 10, 지능: 4 } };
const GOLDEN_SPEAR_HERO_WEIGHT = { id: 'golden-spear-hero-weight', name: '금창용사의 무게 (改)', grade: '전설', slot: '장신구', desc: '용사의 견장에 재료의 기운을 융합해 후각을 시각·후각·미각·촉각·청각으로 확장했다. ATK +8 / 행운 +4 / 체력 +8. [태그: 용사의 오감] 착용자는 오감으로 감각을 극대화하고 희미한 흔적, 기척, 진동과 잔류 기운의 방향을 가늠할 수 있다. [흡혈 보너스] 공격 명중 시 입힌 피해의 일부를 자신의 체력으로 회복한다.', statBonuses: { 공격력: 8, 행운: 4, 체력: 8 } };
const SEVERANCE_SHARD = {"id":"severance-shard","name":"삭흔의 조각","prefix":"초","grade":"서사","slot":"강화재료","desc":"삭흔검에서 떨어져 나온 조각. 참격 무구의 강화에 쓰인다."};
const PLATINUM_LAW_SHARD = {"id":"platinum-law-shard","name":"백금 율법의 파편","grade":"서사","slot":"강화재료","desc":"백금빛 율법이 새겨진 파편. 결계와 정화 장비의 재료로 쓰인다."};
const WITHERED_BLESSED_ROSE = {"id":"withered-blessed-rose","name":"💐시든 지복자의 장미꽃","prefix":"준","grade":"서사","slot":"재료","desc":"시들어도 옅은 성력이 남아 있는 장미꽃."};
const SLOTH_ENGRAVING = {"id":"sloth-engraving","name":"나태의 각인","grade":"서사","slot":"각인석","desc":"나태의 기운을 품은 일회용 각인석. 둔화 효과를 지닌 장비의 강화에 쓰인다."};
const COLD_TEAR_PENDANT = {"id":"cold-tear-pendant","name":"식어버린 눈물 팬던트","prefix":"초","grade":"서사","slot":"장신구","desc":"차갑게 굳은 눈물 한 방울을 품은 팬던트. 장착 시 마력 +5 / 지능 +3.","statBonuses":{"마력":5,"지능":3}};
const PRIMUM_MOBILE_COG = {"id":"primum-mobile-cog","name":"원동천의 톱니","grade":"서사","slot":"강화재료","desc":"원동천의 기구를 돌리던 은빛 톱니. 기계 장비의 강화에 쓰인다."};
const SILENT_HYMN_SCORE = {"id":"silent-hymn-score","name":"침묵성가 악보","prefix":"준","grade":"서사","slot":"악보","desc":"소리 대신 마력의 흐름으로 읽는 성가 악보."};
const PRIMUM_MOBILE_HEART = {"id":"primum-mobile-heart","name":"원동천의 심장","prefix":"초","grade":"서사","slot":"강화재료","desc":"원동천의 기구에 동력을 공급하던 심장석."};
const TRIA_BOX = {"id":"tria-box","name":"💐트리아 박스","prefix":"초","grade":"서사","slot":"가챠","desc":"엘루나스의 아이템 하나를 가져온다."};
const REWARD_GOLD_POUCH = {"id":"reward-gold-pouch","name":"금화주머니","grade":"희귀","slot":"재화 주머니","desc":"금화가 든 주머니. 금액은 개봉할 때 확인한다."};
const LIMELIGHT_ELIXIR = {"id":"limelight-elixir","name":"🩵각광의 영약","grade":"전설","slot":"비약","desc":"D12를 한 번 굴려 나온 값만큼 ATK와 HP를 각각 올립니다. 4가 나오면 몸이 버티지 못해 그 자리에서 육신이 터집니다."};
const DRAGON_BLESSING_BROTH = {"id":"dragon-blessing-broth","name":"각룡의 안수","grade":"일반","slot":"소모품","desc":"[신화적 서사 소모성 아이템] 각룡의 눈물로 이루어진 신성한 국물이다. 마시면 원하는 특수 스탯 하나를 1.3배 올릴 수 있다."};
const DARK_DRAGON_EYE = {"id":"dark-dragon-eye","name":"암룡의 눈알","grade":"전설","slot":"마안","desc":"암흑 군주의 사룡의 심연 깊은 곳에서만 얻을 수 있다. 암룡의 수천 년에 걸친 지혜와 어둠의 힘이 응집되어, 마주치는 자에게 강렬한 공포를 불러일으킨다. 이식하면 주변의 어둠을 지배하고 감각을 확장하며 적의 의도를 꿰뚫는 통찰력과 암흑 마법의 위력을 높인다. 사용자의 정신을 잠식할 수 있다. HP +9 / ATK +5. 이식 조건: 지능 고정 수치 23 이상, 레벨 8 이상.","statBonuses":{"체력":9,"공격력":5}};
const RENJAN_BOX = { id: 'renjan-box', name: '렌쟌박스', slot: '상자', desc: '비차원의 무언가를 품은 궤짝' };

const SPORE_ENGRAVING = {"id":"spore-engraving","name":"포자의 각인","grade":"초희귀","slot":"각인석","desc":"장비에 포자의 문양을 새기는 일회용 각인석.","source":"뿌리의 추억"};
const WHITE_SPORE_CRYSTAL = {"id":"white-spore-crystal","name":"백포자 결정","grade":"희귀","slot":"강화재료","desc":"하얀 포자가 굳어 이루어진 결정.","source":"뿌리의 추억"};
const FROST_SCALE_SHROUD = { id: 'frost-scale-shroud', name: '서리비늘 수의', prefix: '초', grade: '서사', slot: '갑옷', desc: '검은 비늘 갑주와 잿빛 수의에 서리 진주와 침룡의 심장석을 융합한 갑옷. HP +15 / 마력 +7 / 민첩 +3.', statBonuses: { 체력: 15, 마력: 7, 민첩: 3 } };
const ASHEN_SHROUD = {"id":"ashen-spirit-shroud","name":"식신 잿빛 수의","grade":"서사","slot":"갑옷","desc":"식신의 재가 스며든 회색 갑주. HP +10 / 마력 +3.","statBonuses":{"체력":10,"마력":3},"source":"뿌리의 추억"};
const FROZEN_ROOT_CORE = {"id":"frozen-root-core","name":"동결뿌리 심핵","grade":"초희귀","slot":"강화재료","desc":"동결된 뿌리의 중심에서 수습한 영기 결정.","source":"뿌리의 추억"};
const MYCELIUM_SACHET = {"id":"mycelium-sachet","name":"균사체 향낭","grade":"희귀","slot":"재료","desc":"은은한 버섯 향을 풍기는 균사체를 담은 향낭.","source":"뿌리의 추억"};
const INCENSE_GREAVES = {"id":"incense-greaves","name":"침향의 각반","grade":"서사","slot":"하의","desc":"침향이 밴 짙은 천으로 다리를 감싸는 각반. HP +5 / 민첩 +3.","statBonuses":{"체력":5,"민첩":3},"source":"뿌리의 추억"};
const BLUE_TIDE_EMBER = {"id":"blue-tide-ember","name":"청합의 잔화","grade":"초희귀","slot":"강화재료","desc":"청합의 아공간이 무너진 자리에 남은 푸른 불씨.","source":"뿌리의 추억"};
const MAHARA_SEAL_TALISMAN = {"id":"mahara-seal-talisman","name":"마허라 봉인 부적","grade":"희귀","slot":"부적","desc":"마허라의 봉인 문양이 남은 부적.","source":"뿌리의 추억"};
const SKILL_SCROLL_DEMON = {"id":"skill-scroll-demon","name":"두루마귀 🈶","grade":"서사","slot":"스킬 강화","desc":"1회 사용해 성급 이하 스킬 하나를 강화한다.","source":"뿌리의 추억"};
const PALE_MOONLIGHT_CHEST = {"id":"pale-moonlight-chest","name":"창백한 달빛 궤짝","grade":"초희귀","slot":"상자","desc":"창백한 달빛이 틈새로 새어 나오는 궤짝.","source":"뿌리의 추억"};
const MUSHROOM_EXTRACT = {"id":"mushroom-extract","name":"버섯 진액 병","grade":"희귀","slot":"재료","desc":"농축한 버섯 진액을 담은 작은 병.","source":"뿌리의 추억"};
const WORN_PRAYER_BEADS = {"id":"worn-prayer-beads","name":"낡은 염주","grade":"일반","slot":"도구","desc":"오래 쥔 흔적이 남아 매끄럽게 닳은 염주.","source":"뿌리의 추억"};

const GOLDEN_HEALING_CUP = { id: 'golden-healing-cup', name: '황금잔', grade: '서사', slot: '보조무기', desc: '체력을 회복시키는 포션이나 음료를 이 잔에 따라 마시면 HP 13을 회복한다. 쇳독이 오르지 않는 한 사용 횟수에 제한이 없다.' };

const PANACEA = { id: 'panacea', name: '만상통치약', grade: '서사', slot: '물약', desc: '턴에 관계없이 복용해 자신에게 걸린 상태이상 하나를 완전히 해제한다. 단, 상태이상을 건 자가 나찰수를 박은 경우에는 해제할 수 없다.' };

const SARONITE = { id: 'saronite', name: '사로나이트', prefix: '준', grade: '서사', slot: '강화재료', desc: '나락 지하채굴장에서 채굴되는 기분 나쁜 기운을 품은 광석이다.' };
const MINER_PICK_HEAD = { id: 'troll-miner-pick-head', name: '트롤 광부의 닳은 곡괭이날', grade: '일반', slot: '재료', desc: '사로나이트 광맥을 캐다가 무뎌진 곡괭이날. 금속 장비의 보강재로 쓰인다.' };
const MINER_CHAIN_LINK = { id: 'troll-miner-chain-link', name: '트롤 광부의 녹슨 쇠고리', grade: '일반', slot: '재료', desc: '채굴장 바닥에서 수습한 쇠고리. 금속 부품을 수리할 때 쓰인다.' };
const MINER_GOGGLES_LENS = { id: 'troll-miner-goggles-lens', name: '트롤 광부의 그을린 고글 렌즈', grade: '희귀', slot: '재료', desc: '돌가루가 밴 고글 렌즈. 탐색 도구를 만드는 데 쓰인다.' };

const MOSTIX_BELL = {"id":"mostix-bell","name":"모스틱스의 금종","prefix":"준","grade":"전설","slot":"보조무기","desc":"행운 +7 / 민첩 +1. [태그: 황금의 경종] 행운 갈무리에서 7이 등단하면 77실링이 등단한다.","statBonuses":{"행운":7,"민첩":1}};
const MOSTIX_LUTE = {"id":"mostix-lute","name":"모스틱스의 비파","prefix":"준","grade":"전설","slot":"보조무기","desc":"행운 +7 / 체력 +1. [태그: 황금의 경종] 행운 갈무리에서 7이 등단하면 77실링이 등단한다.","statBonuses":{"행운":7,"체력":1}};
const MOSTIX_BEADS = {"id":"mostix-beads","name":"모스틱스의 염주목걸이","prefix":"준","grade":"전설","slot":"장신구 · 목걸이","desc":"행운 +7 / 렌 +1. [태그: 황금의 경종] 행운 갈무리에서 7이 등단하면 77실링이 등단한다.","statBonuses":{"행운":7,"마력":1}};

const CALAMITY_RUNE = {"id":"calamity-rune","name":"재액의 룬","grade":"고대 ???","slot":"각인석 · 초위험군","desc":"[초위험군] 고유무기에 각인하면 절대 추출할 수 없으며, 무구는 갈수록 잠식된다. 양단 전위에 재액의 룬호를 상시 간이 전시한다. 해당 무구로 지고의 존재를 물리 타격할 때 주사위 값의 8양단 숫자값을 누적한다. 누적된 8이 8개에 이르면 지고의 존재를 8턴 동안 봉인한다."};

const HALF_SKULL_SHOGUN_HELM = {"id":"half-skull-shogun-helm","name":"반골반와 군모","grade":"서사","slot":"투구","desc":"반은 해골 안와, 반은 검은 쇼군의 투구이다. 체력 +5 / 민첩 +2.","statBonuses":{"체력":5,"민첩":2}};

const FIRST_PLAYER_REWARDS = {
  yaldabaoth: { level: 18, experience: 15, remainingStatPoints: 0, shillings: 127, items: [MOSTIX_BEADS, SEVERANCE_SHARD, SLOTH_ENGRAVING, AQUILA_INSIGNIA_HELM, { ...KING_EAGLE_TALON, quantity: 2 }, FINALITY_DRAGON_EYE, DOTORI_DIE, { ...GOBLIN_DUMPLING, quantity: 8 }, OFFICIAL_PASS, FRESH_BREAD] },
  'lapis-aquila': { level: 15, experience: 75, remainingStatPoints: 8, shillings: 321, items: [PRIMUM_MOBILE_COG, { ...REWARD_GOLD_POUCH, quantity: 2 }, AURORA_WAVE_CLOAK, { ...KING_EAGLE_TALON, quantity: 2 }, RONERO_HOLOMATIC, KNOWLEDGE_SHARD, { ...SKILL_SCROLL_DEMON, quantity: 3 }, KIDNAPPER_HEART_CORE, MOONLIGHT_PARCHMENT, KARBIN_EMBER_GLASS, CHRISTMAS_COOKIE, WINTER_STAR_FEATHER, LAVA_SHELL, OFFICIAL_PASS, FRESH_BREAD, MAGPIE_WIRE] },
  imis: { level: 16, experience: 160, remainingStatPoints: 0, shillings: 641, items: [RENJAN_BOX, AQUILA_INSIGNIA_HELM, KOBOLD_CANDLE, BLACK_HEAVEN_LEGGINGS, { ...GOBLIN_DUMPLING, quantity: 7 }, { ...SKILL_SCROLL_DEMON, quantity: 4 }, { ...CENTURY_ROOT, quantity: 3 }, KURING_DIAL, STARLIGHT_SILVER_GLOVES, MELTED_STAR_CANDY, DAWN_COMPASS, GOLDEN_PASS, RED_EROSION_ASH, RED_KEY_FRAGMENT, OFFICIAL_PASS, 
    FRESH_BREAD,
    { id: 'spice-powder', name: '향신가루', slot: '재료', desc: '음식에 향과 맛을 더하는 가루.' }
  ] },
  aslan: { level: 16, experience: 100, remainingStatPoints: 8, shillings: 598, items: [{ ...TRIA_BOX, quantity: 2 }, HITOGAMI, { ...RENJAN_BOX, quantity: 1 }, BONE_CLOAK, NIGHT_OWL_BADGE, HONEY_LANCE, GOLD_SPIRIT_SHARD, MOONLIGHT_PARCHMENT, SHUGEN_RAG_CHARM, UNDERWORLD_ROYAL_SEAL_FRAGMENT, WHITE_JADE_NOTEBOOK, THUNDER_CORE, TIGER_SASH, OFFICIAL_PASS, FRESH_BREAD, SHARED_CLUE, { ...SARONITE, quantity: 2 }] },
  jubin: { level: 16, experience: 180, remainingStatPoints: 0, shillings: 188, items: [CALAMITY_RUNE, { ...SKILL_SCROLL_DEMON, quantity: 2 }, BABY_LOTUS_FLOWER, SPORE_ENGRAVING, OFFICIAL_PASS] },
  clovis: { level: 13, experience: 65, remainingStatPoints: 0, shillings: 17, items: [DRAGON_BLESSING_BROTH, DARK_DRAGON_EYE, RENJAN_BOX, { ...SKILL_SCROLL_DEMON, quantity: 3 }, TEGACHEOL_WATCH, SKELETAL_REINS, OFFICIAL_PASS] },
  bloesar: { level: 12, experience: 85, remainingStatPoints: 2, shillings: 507, items: [PRIMUM_MOBILE_HEART, EPIC_DEMON_SCROLL, BLACK_FLAME_ENGRAVING, EROSION_ASH, { ...RENJAN_BOX, quantity: 2 }, { ...SKILL_SCROLL_DEMON, quantity: 3 }, WHITE_SPORE_CRYSTAL, GIANT_SPINE, COIL_SINEW, ONI_LIGAMENT, BLUE_EMBER_BONE] },
  'phillips-prio': { level: 16, experience: 65, remainingStatPoints: 0, shillings: 236, items: [{ ...TRIA_BOX, quantity: 1 }, MOSTIX_BELL, SAKAGEOREUK, BLUE_DRAGON_EYE, CHARRED_PARCHMENT, OFFICIAL_PASS] },
  raphaela: { level: 14, experience: 165, remainingStatPoints: 8, shillings: 800, items: [MOSTIX_LUTE, SILENT_HYMN_SCORE, REWARD_GOLD_POUCH, EROSION_REVERSE_SCALE, HAZE_BREATH_BOTTLE, { ...RENJAN_BOX, quantity: 2 }, WHITE_WING_HELM, { ...SKILL_SCROLL_DEMON, quantity: 3 }, { ...MYCELIUM_SACHET, quantity: 3 }, { ...MUSHROOM_EXTRACT, quantity: 3 }, COOL_BEAK, AURORA_WAVE_STAR_LAMP, WORN_JINGLE_BELL, PURPLE_MANA_STONE, FRESH_BREAD] }
};

// GM이 지정한 퍼스트 귀인 칭호. 미지정 인물은 기존 칭호를 유지합니다.
const FIRST_PLAYER_TITLES = {
  "aslan": "류를 깨우친 사내",
  "jubin": "마허라 8번대 8석",
  "yaldabaoth": "핏빛 남작",
  "imis": "나가 2번대 4석",
  "lapis-aquila": "금갑의 용기사",
  "phillips-prio": "불타버린 시체",
  "clovis": "꽃향기의 여인",
  "raphaela": "귀인을 안내해주는 천사"
};

// 인물 고유 상징. 상태 수치와 독립적으로 유지합니다.
const FIRST_PLAYER_SYMBOLS = {
  "mephista": "🔯",
  "yaldabaoth": "🩸",
  "lapis-aquila": "🦅",
  "phillips-prio": "🔥",
  "bloesar": "☁️",
  "imis": "🌪️",
  "aslan": "🔨",
  "jubin": "🍩",
  "clovis": "🪻",
  "raphaela": "🪽"
};

// 아직 확정되지 않은 능력치를 임의의 기본값으로 노출하지 않습니다.
function createFirstPlayer(id, name, details = {}) {
  const { weapon, subWeapon, armor, legs, familiar, stand, helmet, boots, wings, accessories = [], stats, ...rest } = details;
  const { items = [], ...rewards } = FIRST_PLAYER_REWARDS[id] || {};
  const equipment = createEmptyEquip();
  if (weapon) equipment.mainWeapon = toEquipmentSlot(weapon);
  if (subWeapon) equipment.subWeapon = toEquipmentSlot(subWeapon);
  if (armor) equipment.armor = toEquipmentSlot(armor);
  if (helmet) equipment.helmet = toEquipmentSlot(helmet);
  if (boots) equipment.boots = toEquipmentSlot(boots);
  if (wings) equipment.wings = toEquipmentSlot(wings);
  if (legs) equipment.legs = toEquipmentSlot(legs);
  if (familiar) equipment.familiar = toEquipmentSlot(familiar);
  if (stand) equipment.stand = { ...createEmptySlot(), ...stand };
  accessories.forEach((item, index) => {
    if (item) equipment[`acc${index + 1}`] = toEquipmentSlot(item);
  });
  return createCharacter({
    id, name, role: FIRST_PLAYER_TITLES[id] || '퍼스트 귀인',
    avatar: `assets/img/characters/portraits/${id}.webp`,
    symbol: FIRST_PLAYER_SYMBOLS[id] || '',
    // 별도 소모 기록이 없으면 처음 등록된 체력·마력을 현재치로 설정합니다.
    currentHP: stats?.[0] ?? null,
    currentMP: stats?.[2] ?? null,
    stats: Object.fromEntries(STAT_KEYS.map((key, i) => [key, stats?.[i] ?? null])),
    equipment,
    ...rewards,
    inventory: items.map(item => ({ ...item, quantity: item.quantity ?? 1 })),
    ...rest
  });
}

export function createDefaultState() {
  return {
    activeCharId: 'mephista',
    itemFilter: '전체',
    rulesMemo: '• 기본 판정: 룰에 맞춰 자유롭게 수정해 사용하세요.\n• 장비 세트: 총 12개 슬롯 착용 가능.\n• 기본 인벤토리: 최대 20개 보관 가능.\n• 아이템 등급 순서(낮음→높음): 준일반 < 일반 < 초일반 < 준희귀 < 희귀 < 초희귀 < 준서사 < 서사 < 초서사 < 준전설 < 전설 < 초전설 < 준신화 < 신화 < 초신화',
    characters: [
      createFirstPlayer('yaldabaoth', '얄다바오트', {
        weapon: BLOOD_THUNDER_MOON_TACHI,
        khpBonus: 5,
        resonanceAwakened: true,
        "accessories": [BONE_BLOOD_OATH_RING, CONQUEROR_BONE_CLOAK, BONE_SEAL],
        armor: THORNBUSH_CLASSIC,
        subWeapon: GOLDEN_HEALING_CUP,
        legs: DRAGON_BLOOD_GREAVES,
        boots: HUNGRY_BOOTS,
        "avatar": "assets/img/characters/portraits/yaltaquide-renew.webp",
        "skills": "적혈포식 (改)\n혈속성\n대상 1기의 살점을 물어뜯고 자신의 체력을 회복한다. 이미 출혈 중인 대상에게 적중하면 추가 혈속성 피해 3을 주고 자신의 KHP를 3 더 회복한다.\n\n영혼을 가르는 낫질\n이 공격으로 적을 마무리하면 다음 공격에서 판정 데미지 +10을 가산한다.\n\n혈류창조 (改)\n혈속성 공예 스킬 · 강화\n혈류를 재료에 깃들여 혈속성 장비를 제작하거나 손상된 혈속성 장비를 수복한다. 장비를 합성할 때 주조 재료의 효과 하나를 골라 완성품에 계승할 수 있다. 창조한 물건에 혈속성 계수 ×1.1을 부여할 수 있다.\n\n혈흔 역류\n중급 혈속 공격 · MP 7\n대상 1기의 혈흔에 공명해 혈속성 피해를 준다. 출혈 중인 대상에게 적중하면 추가 피해 +2와 자신 HP 2 회복을 얻는다.\n\n진리의 전도자 (패시브)\n기본 지능 +3. 지능 판정에 +4를 받는다.\n\n청혈의 속박\n중급 혈속성·청염 마호 · MP 8\n혈류에 청염을 실어 대상 1기에게 혈속성 피해를 준다. 적중한 대상은 다음 턴이 끝날 때까지 자발적으로 이동할 수 없다.\n\n아랫것들의 군주 (改)\n[전용술식]\n패시브형 · 전용 소환술식\n해악·유해조수로 지정된 작은 생물들을 대규모로 소환하거나 조종한다. 대표적으로 바퀴벌레, 파리, 나방, 구더기, 모기가 이에 해당한다.\n\n그릇된 자의 낙인\n렌 20 소모\n모든 적에게 그릇된 자의 낙인을 씌운다. 각 적은 D2에서 2가 나오면 낙인을 회피한다. 낙인에 걸린 대상은 모든 물리 타격에 강한 추가 피해를 받는다.\n\n핏빛 응고막\n중급 혈속성 방어기 · 렌 7\n자신 또는 아군 1명에게 응고된 혈기의 막을 씌운다. 다음 턴이 끝나기 전 처음 받는 피해를 5 줄인다.",
        "currentHP": 16,
        "blessings": "[ 사신 신탁 ]",
        "stats": [20, 20, 20, 16, 15, 24],
        "purpose": "얄다바오트라는 존재의 완성과 신보다도 높은 곳을 향하는 것이지요. 진리, 진실에 도달하는 것입니다.",
        "statMethod": "D20 굴리기"
      }),
      createFirstPlayer('lapis-aquila', '벨스고르 아퀼라', {
        symbol: '🛎',
        role: '전생했더니 친척형제몸인건에 대하여',
        avatar: 'assets/img/characters/portraits/vesgor-aquila.webp',
        khpBonus: 5,
        resonanceAwakened: true,
        purpose: "누구에게도 휘둘리지 않는 고고한 의지를 가진 자가 되는 것",
        skills: '의지좌표고정 (패시브 · 강화)\n기억 소실, 정신 지배, 세뇌, 인격 개변에 완전히 저항한다.\n\n의지좌표고정 · 의지의 닻\n액티브 · MP 8 · 전투당 1회\n시야 내 아군 1명의 의지를 고정해 기억 소실, 정신 지배, 세뇌, 인격 개변 중 이미 걸린 효과 하나를 해제한다. 대상은 다음 자기 턴이 끝날 때까지 이 네 가지 효과에 저항한다.\n\n좌표 전송\n차원이동형 스킬\n대상 최대 2명을 지정한 좌표로 이동시킨다.\n\n발산조식: 심판자의 번류창\n[전용술식]\n번개를 손끝에 모아 기다란 창으로 빚고, 힘을 한 점에 응축한 뇌격을 투척한다. 적 1기에게 방어력을 무시하는 치명적인 일격을 가해 마비시키며, 창에 찔린 적은 3턴 동안 출혈 상태가 된다.\n\n발산조식: 뇌류의 호막\n상급 뇌속성 방어술 · MP 9\n번류를 펼쳐 자신 또는 아군 1명을 감싼다. 대상이 다음 자기 턴이 끝나기 전에 처음 받는 피해를 6 줄인다. 근접 공격으로 호막을 발동시킨 적에게 뇌속성 피해 3을 준다.\n\n호완절권\n물리 공격\n적 1기를 향해 마법 방어력을 관통하는 정권을 내지른다.\n\n백색전류\n뇌속성 회복·랭크업 스킬\n대상 1기에게 새하얀 번류를 흘려보내 체력을 회복시키고, 3턴 동안 대상의 공격력과 치명타율을 랭크업한다.\n\n나가검류 — 사안(蛇眼)의 흘려베기\n상급\n상대의 검기를 정면으로 부딪치지 않고 늪의 물안개처럼 스치며 흘려보낸 뒤, 비늘이 열리는 찰나의 빈틈을 두 갈래의 시퍼런 검기로 꿰뚫는다.',
        armor: PLATINUM_ARMOR,
        "blessings": "뇌왕과 환신의 가호",
        weapon: LIGHTNING_ROD,
        subWeapon: { ...KURURU_DICE, bound: true },
        wings: WHITE_DEER_WINGS,
        helmet: SHADOW_THUNDER_RING,
        "accessories": [BLUE_FEATHER_EARRING, TIGER_SASH],
        familiar: { name: '🪺 푸르른 아기룡 에리스', desc: 'HP 10/10 · 대지의 가호' },
        "stats": [
          30,
          27,
          11,
          19,
          20,
          0
        ],
        "legacy": [
          {
            "kind": "사역마",
            "name": "푸르른 아기룡 에리스",
            "equippedSlot": "familiar"
          }
        ]
      }),
      createFirstPlayer('phillips-prio', '필립스 프리오', {
        legs: FEATHER_LEGGINGS,
        khpBonus: 5,
        weapon: BLUE_MOON_TACHI,
        boots: DRAGON_BLOOD_BOOTS,
        resonanceAwakened: true,
        helmet: HALF_SKULL_SHOGUN_HELM,
        purpose: "아내와 아이를 되찾는 것",
        armor: PLATINUM_ARMOR,
        subWeapon: MUNOE_DAGGER,
        "skills": "진리의 백염 · 잿더미의 심판\n[전용술식]\n화성급 화염·월속성 광역 술식 · 렌 18\n자신에게서 깨우친 백염을 청염에 실어 적진 최대 3기를 휩쓴다. 적중하면 화염 피해를 주고 영혼의 본질에 푸른 잔화를 새겨, 대상의 다음 두 턴 시작마다 추가 화염 피해 2를 준다.\n\n아공간 전개 · 만라의 요람 卍喇の 揺籃 (改)\n아공간 전개 · 개전 시 렌 최소 38 소모\n주사윗값에 8이 포함되어야 개전할 수 있다.\n아공간이 유지되는 동안 범위 내 적에게 황금빛과 청염으로 상시 타격을 가한다. 영역 안에서 청염 타격을 받은 적은 다음 자기 턴 시작에 추가 화염 피해 3을 받는다. 이 잔화는 중첩되지 않는다.\n\n진리의 전도자 (패시브)\n기본 지능 +3. 지능 판정에 +4를 받는다.\n\n명상\n강화 스킬\n정신을 집중해 자신의 공격 랭크와 방어 랭크를 각각 한 단계 올린다.\n\n슬라이딩\n물리 회피·반격기\n적이 공격 주사위를 굴릴 때 즉시 민첩 주사위를 굴린다. 회피에 성공하면 공격에서 빠져나온 뒤 그대로 유영하듯 이동해 공격한 적에게 물리 타격을 가한다.\n\n무음 절개\n중급 물리 단검술\n무뇌단검으로 적 1기의 빈틈을 노려 벤다. 직전 적의 공격을 슬라이딩으로 회피했다면, 이번 절개의 명중 판정에 +2를 받는다.\n\n판넬 오브 팬텀\n마력 소모: 8의 양의 배수\n여덟 개의 영엄을 품은 단검을 공중에 소환해 한 점에 꽂는다.",
        "blessings": "복왕의 혈맹사도 / 화신의 가호",
        "accessories": [FIDELITY_SILVER_RING, SILVER_TALON_PENDANT, SHADOW_RING],
        "stats": [11, 17, 32, 4, 10, 17]
      }),
      createFirstPlayer('bloesar', '블뢰사르', {
        resonanceAwakened: true,
        wings: BLUE_FLAME_DEATH_WINGS,
        traits: '동결뿌리 심핵을 자신의 심부에 이식했다.',
        accessories: [SILVER_TALON_PENDANT, CHRISTMAS_STAR_BROOCH],
        boots: UNRAVELED_WOOL_SOCKS,
        role: '꿈꾸는 학자',
        "skills": "그리옌트 예티\n상급 빙속성 소환수 · MP 17\n거대한 설인을 소환한다. 설인은 빠르게 달려가 적진 위로 뛰어올라 광역 빙속성 피해를 준다.\n\n서리 문답\n중급 빙속성 마호 · MP 6\n대상 1기의 발밑에 서리 룬을 새긴다. 다음 턴 종료 전 대상이 처음으로 주문을 시전하거나 자발적으로 움직이면 룬이 깨지며 빙속성 피해 4를 준다.\n\n현자의 해부학 · 생체 도감\n융합 스킬 · 해부학\n지능 판정에 성공하면 대상의 해부 구조와 손상 부위에 관한 현자의 지식을 5분 동안 불러온다. 이 지식으로 수행하는 인체 연구·수술·접합 시술의 첫 판정에 +2를 받는다.",
        "subWeapon": WORN_STAFF,
        "avatar": "assets/img/characters/portraits/bloesar-renew.webp",
        "blessings": "[ 사신 신탁 ]",
        "weapon": COMMON_WEAPONS.find(item => item.name === '장검'),
        "stats": [44, 13, 20, 4, 7, 40],
        "purpose": "피 섞인 자손의 탄생 그리고 누구도 건드릴 수 없는 둥지를 만드는 것."
      }),
      createFirstPlayer('imis', '이미스', {
        wings: NORTHERN_GALE_CLOAK,
        avatar: 'assets/img/characters/portraits/imis-dragon.webp',
        khpBonus: 5,
        legs: INCENSE_GREAVES,
        boots: WHITE_MOON_BOOTS,
        resonanceAwakened: true,
        subWeapon: DRAGON_WISH_ORB,
        purpose: "거대한 은행을 설립하고 막대한 부를 쌓는 것",
        helmet: SHADOW_THUNDER_RING,
        accessories: [ABYSS_STAR_RING, MAGPIE_OATH_RING, TIGER_SASH],
        armor: PLATINUM_ARMOR,
        "skills": "쌍룡검풍 (雙龍劍風) (改)\n성급 월속성·풍속성 검술 · 월속 가중치 1.2배\n공격 대상을 자유롭게 지정한다. 대상을 정확히 2기 지정하면 풍속성 공격력에 1.2배를 적용한다. 검격으로 쌓아 올린 두 개의 폭풍으로 지정한 대상을 벤다. 다음 턴에 같은 대상을 자동으로 한 번 더 양단하며, 이때 굴린 주사위 값을 이전 턴의 주사위 값에 합산한다.\n\n수완가 칼날\n패시브 · 강화\n보유 실링의 50%만큼 추가 공격속도를 얻는다. 계산에 반영하는 실링은 최대 500이다. 전투 중 공격이 적중할 때마다 치명타율과 행운 가중치에 각각 고정 수치 +0.1이 누적된다. 각 추가 보정의 최대치는 +3.0이며 전투가 끝나면 초기화된다.\n\n역린의 식갑\n랭크업 스킬\n피부를 역린으로 휘감아 방어력과 물리 타격력을 크게 높인다.\n\n용검류 - 용탄건곤\n[전용술식]\n전용 증폭술식\n여의주의 힘과 폭룡왕의 마력으로 신체를 극한까지 강화한다. 용이 우주를 삼킨 듯 힘이 극에 달하면서 신체가 경화된다.\n\n바람걸음\n중급 풍속성 이동술 · 렌 6\n기류를 타고 가까운 발판으로 이동한다. 이 이동 중 낙하 피해를 받지 않으며 착지 소리를 줄인다.\n\n나가검류 극의 — 독왕 · 흑린만독참(黑鱗萬毒斬)\n독왕급\n낮은 호흡으로 전신의 기운과 맹독을 검신 한 점에 응축해 쏘아내며, 맞닿는 순간 흑룡의 비늘처럼 뻗어나가는 독기가 적의 방어와 기세를 통째로 집어삼킨다.",
        "blessings": "뇌왕과 마신의 가호 / 아기곰자리의 가호",
        "weapon": KATANA_SAKURAI,
        "stats": [29, 34, 15, 20, 5, 10]
      }),
      createFirstPlayer('ren-kakura', '렌 카쿠라', {
        weapon: ARCANA_DECK,
        boots: MOONWALK_SHOES,
        leftEye: '사안(死眼)',
        resonanceAwakened: true,
        purpose: "찬란한 그믐달을 다시 보는 것",
        accessories: [LITTLE_DEVIL_BADGE],
        shillings: 330,
        inventory: [{ ...RESONANCE_EQUIPMENT_BOX, quantity: 1 }, { ...SKILL_SCROLL_DEMON, quantity: 3 }, { ...KARBIN_CHEST, quantity: 1 }, { ...MINER_GOGGLES_LENS, quantity: 1 }, { ...SARONITE, quantity: 2 }],
        armor: PLATINUM_ARMOR,
        role: '만월의 계약자',
        symbol: '🌌',
        level: 8,
        experience: 5,
        remainingStatPoints: 14,
        avatar: 'assets/img/characters/portraits/ren-kakura.jpg',
        blessings: '만월의 아르카나',
        stats: [9, 5, 9, 0, 4, 4],
        legacy: [{
          kind: '스킬',
          name: '걷히지 않는 장막 (改)',
          description: '만월 계약 레거시 스킬\n계약자의 존재를 감추는 강력한 은폐 마법이다. 또한, 일정 시간 동안 탐지 마법이나 예지(預知) 능력조차 무력화할 수 있어 기습과 회피에 유리하다. 다만, 장막이 걷히기 전까지 공격을 시도할 수 없다.\n전투 중 장막을 적 최대 2기에게 드리워 시야를 차단할 수 있다. 각 대상은 자신의 다음 턴이 끝날 때까지 시야에 의존하는 명중·탐지 판정에 −3을 받는다. 같은 효과는 중첩되지 않는다.'
        }]
      }),
      createFirstPlayer('aslan', '아스란', {
        khpBonus: 5,
        helmet: DUCK_PRINT_BOX,
        legs: ELECTRIC_PANTS,
        resonanceAwakened: true,
        familiar: { name: '킹 아그라타', desc: '♟️KHP8/8' },
        accessories: [COLD_TEAR_PENDANT, MOON_SHADOW_EARRING, VIOLET_AFTERGLOW_RING],
        armor: PLATINUM_ARMOR,
        "skills": "[노멀 스킬 · 필수조건 마도서 사구]\n「불의 길이여 빛을 밝히리」\n불꽃 로드를 직선으로 투사해 같은 이름의 적들에게 같은 피해를 줍니다. 화염 속성으로 1.4배의 추가 누적 피해를 주며, 화상 상태의 적을 종종 처형합니다.\n\n불안정한 류 (改)\n마력 6 이상을 원하는 만큼 소모해 대상 1기에게 불안정한 류를 투사한다. 적중 시 소모한 MP 3마다 즉발 피해에 +1을 더한다(최대 +5). 대상은 다음 2턴 동안 자기 턴 시작 시 잔류 파동으로 피해 2를 받는다.\n\n백색관문 (강화)\n상급 차원이동형 마호 · MP 미정\n공간 이동 범위가 넓어져, 이미 가본 곳뿐 아니라 미답사 지역의 좌표도 지정해 관문을 열 수 있다. 지능 굴림 10 이상의 판정이 필요하다.\n\n렌 지배 술식 - 마도형이학 조형가 (改)\n[전용술식]\n패시브\n마력의 미세한 떨림까지 감응하며, 이를 뜻대로 다스리는 지배력을 얻는다. 술식과 주문, 온갖 마법은 눈에 담는 것만으로 그 이치를 읽는다. 술식 역산과 해주, 마법의 연구 및 창조 판정에 가산점을 얻는다. 마력 운용 계열 판정의 주사위 최소치는 5다.\n\n호완절권\n물리 공격\n적 1기를 향해 마법 방어력을 관통하는 정권을 내지른다.\n\n백색전류\n뇌속성 회복·랭크업 스킬\n대상 1기에게 새하얀 번류를 흘려보내 체력을 회복시키고, 3턴 동안 대상의 공격력과 치명타율을 랭크업한다.",
        "currentHP": 10,
        "blessings": "[ 사신 신탁 ]",
        "weapon": GOLDEN_APOCALYPSE,
        leftEye: "각룡적안 (크리티컬 100%)",
        rightEye: "심안(心眼)",
        "subWeapon": ORACLE_BONE_TABLET,
        "stats": [12, 34, 36, 1, 0, 17],
        "purpose": "신위에 오르는 것, 즉 신이 되는 것.",
        "legacy": [
          {
            "kind": "아이템",
            "name": "📚 금제의 묵시록",
            "equippedSlot": "mainWeapon",
            "grade": "전설급 유물",
            "type": "목",
            "description": "고대신 만라의 신관사도에 의해 집필된 3권으로 이루어진 두꺼운 책꾸러미이다. 소유주는 이 책을 읽어 상상하는 무슨 마법 주문이든 영창 가능하다. 시전 가능성은 소유주의 마력, 정기에 비례한다."
          }
        ]
      }),
      createFirstPlayer('jubin', '주빈', {
        khpBonus: 5,
        boots: FROST_PEARL_BOOTS,
        legs: TAKANUKE,
        resonanceAwakened: true,
        traits: "행운 가중치 보너스 — 행운 판정 결과에 1.10배를 적용한다.",
        avatar: 'assets/img/characters/portraits/jubin-dragon.webp',
        armor: PLATINUM_ARMOR,
        "subWeapon": YAKSHA_DAGGER,
        "currentHP": 14,
        "blessings": "[ 사신 신탁 ]",
        "weapon": KARBIN_GAUNTLETS,
        "accessories": [HORO_SORCERY_NECKLACE, GOLDEN_SPEAR_HERO_WEIGHT, SILVER_TALON_PENDANT],
        familiar: { name: '식신 마허라', desc: '🔪KHP 350' },
        "skills": "용사의 냄새 (패시브 · 강화)\n추적이 용이해진다.\n\n몽환 주박 (改 · 강화)\n융합 꿈 주술 · 주력 10\n건틀릿에 검버섯 주령을 피워 적 1기를 타격하고 꿈의 포자로 그림자를 얽는다. 명중하면 대상의 다음 명중 판정과 다음 이동·회피 관련 민첩 판정에 각각 −4을 부여한다. 잠든 대상에게는 타격을 생략하고 잠을 깨우지 않은 채 꿈에서 단서 하나를 엿볼 수 있다.\n\n주력 마호진\n차원이동형 주술\n주력이 깃든 마호진을 바닥에 소환한다. 한 번 가 본 곳이라면 즉시 차원진을 열어 이동할 수 있다. 거리에 따라 MP를 소모한다.\n\n전용 소환 술식 · 홍룡(虹龍)\n[전용술식]\n백색주력을 품은 홍룡을 전장에 소환한다.\n\n나가사술 · 보랏빛 사안(紫霧邪眼)\n중급\n비연의 보랏빛 향 연기와 주술 부적을 피워 올려 시야와 기척을 흐리고, 연기를 마신 적에게 일시적인 혼란과 약화된 독기 상태를 부여한다.",
        "stats": [20, 23, 17, 4, 18, 8],
        "purpose": "즐기기 위해서."
      }),
      createFirstPlayer('clovis', '클로비스', {
        resonanceAwakened: true,
        stand: {
          name: '血竜 이카투스',
          skills: [
            {"name":"피의 폭류 (Blood Torrent)","description":"피의 용이 자신의 피를 흘려 강력한 폭류로 변환시킨다. 이 폭류는 적을 휩쓸며 강력한 피해를 입히고, 적들에게 출혈 상태를 부여한다. 출혈 상태에 걸린 적은 매 턴마다 지속적인 피해를 입으며, 피의 용은 그 피를 흡수해 자신의 체력을 회복한다."},
            {"name":"혈룡의 재생 (Blood Dragon's Regeneration)","description":"피의 용은 자신 또는 주변의 피를 흡수하여 빠르게 회복하는 능력이다. 피의 양에 따라 회복 속도와 효과가 달라지며, 중상을 입은 상황에서도 빠르게 회복해 전투를 이어나갈 수 있다. 추가적으로, 회복하는 동안 방어력이 상승하며, 적의 공격에 저항력을 얻게 된다. [전투 시 상시 사용 가능]"}
          ]
        },
        armor: STARLIT_CROSS_ARMOR,
        familiar: GOLDEN_WORLD_SCARAB,
        accessories: [THORNBUTTERFLY_PENDANT],
        "skills": "엑스트라 힐링 Extra Healing\n마력을 소모하여 동료 1인의 체력을 회복시켜준다.\n\n고룡의 문헌\n지능 굴림을 통해 10분 동안 모든 고대어, 룬어, 고대 지식, 용언과 관련된 현상을 능숙하게 이해할 수 있다.\n\n화룡(花龍)의 숨결 · 홍련화\n중급 꽃 마호 · MP 8\n붉은 연꽃잎을 전방 부채꼴로 흩뿌려 범위 안의 적에게 피해를 준다. 적중한 적 1기에게 꽃잎이 달라붙어 다음 턴 시작에 추가 피해 2를 준다.\n\n화룡(花龍)의 날개 · 꽃잎의 품\n중급 꽃 보호 마호 · MP 8\n겹겹의 꽃잎으로 자신 또는 아군 1명을 감싼다. 대상의 다음 턴 종료 전 처음 받는 피해를 5 줄이고, 근접 공격으로 보호막을 발동시킨 적에게 가시가 튀어 피해 2를 준다.\n\n화룡(花龍)의 맺힌 향\n중급 꽃 교란 마호 · MP 7\n꽃향기로 적 1기를 교란한다. 적중하면 대상의 다음 집중 판정에 −2를 부여한다.\n\n도깨비 요술\n왕급 · 액티브 · 렌 소모: 스스로 정함\n공명(共鳴)과 지배 술식을 매개로 현실과 환상, 생과 사의 경계에 틈을 벌려 주홍빛 문장의 닻을 움켜쥔다. 도깨비불과 강력한 주술을 강제로 현현시켜 전장을 지배하며, 적에게 정신 공격을 걸거나 세뇌시킬 수 있다.\n\n안티테제 — 굴종의 성역\n[전용술식]\n전용 지배술식 · Antithesis — Sanctuary of Submission · 렌 소모 40\n시전자의 사력이 주변으로 퍼져 나가며 굴종의 성역을 형성한다. 대상의 발밑에서 명계의 사슬이 솟아나 사지를 휘감고, 강제로 지면을 향해 끌어당긴다. 사슬에 속박된 대상은 자신의 의지와 관계없이 여신 앞에 엎드린 자세로 굴복한다. 속박이 유지되는 동안 이동과 행동이 제한되고 모든 공격과 스킬 사용이 봉쇄된다. 속박 중 대상이 기절하거나 사망하면, 대상의 영혼을 거두어 자신의 권속으로 편입시키는 시도를 한다.\n시언: \"감히 여신의 성역에서 고개를 들지 말라. 죽음조차 그대를 자유롭게 하지 못할 것이니\"",
        "blessings": "고대신의 가호 / 여신의 저주",
        weapon: GOBLIN_SCARLET_LETTERS,
        "stats": [
          12,
          2,
          18,
          0,
          24,
          23
        ],
        "purpose": "그저 이 세계가 굴러가는 모습을 보고 싶어서.",
        "legacy": [
          {
            "kind": "스킬",
            "name": "기백 : 괴이존속 (改)",
            "description": "전투 중 상대 턴에 사용 가능: 상대의 정신을 괴이히 뒤틀거나 신체 일부를 괴이히 뒤틀리도록 합니다.\n[전투당 최대 4~6회 사용 가능]\n강화: 전투당 1회, 신체를 뒤트는 데 성공한 대상의 다음 공격 판정에 −2를 부여한다.\n[기절한 네임드를 대상으로 발동 가능한 기백]\n\n“기백 — 괴이의 존속이 되어라 [ ラスガル ]” D2\n1 — 해당 네임드의 가육 가혼을 휘하 권속에 둡니다.\n2 — 해당 네임드는 본주의 사역마 권속이 됨과 동시에 완전 충성을 맹약합니다."
          }
        ]
      }),
      createFirstPlayer('raphaela', '라파엘라', {
        khpBonus: 5,
        resonanceAwakened: true,
        role: '데바 1번대 5석',
        helmet: BARDBOLR_MASK,
        familiar: { name: '하얀 나비', prefix: '초', grade: '서사', desc: '언제나 가야 할 옳은 방향을 안내해 준다.' },
        accessories: [REINDEER_BOOTS, TIGER_SASH, HOPELESS_BLUE_EARLIP],
        purpose: "상왕님의 명에 따라, 귀인을 돕고 삼천을 구하는 것",
        armor: PLATINUM_ARMOR,
        "skills": "엑스트라 힐링 Extra Healing\n마력을 소모하여 동료 1인의 체력을 회복시켜준다.\n\n천사의 선율 🎶\n천상의 선율로 아군 전원의 피해량과 치명타 확률을 큰 폭으로 높인다. 3턴 동안 간헐적으로 회복 효과가 발동하며, 그동안 아군마다 첫 회복량에 +2를 더한다.\n\n스타더스트\n중급 · MP 10\n하늘에서 먼지 유성우를 소환해 흩뿌리고 적진을 강타한다.\n\n엔젤링\n턴 소모 없음\n전투 시작 시 아군 1명에게 엔젤링을 건다. 대상이 처음 받는 물리 공격의 피해를 거의 무효화한다.\n\n백익의 인도\n중급 천상 지원 · MP 8\n등불의 빛으로 아군 1명에게 걸린 실명 또는 공포 중 하나를 해제하고 HP 4를 회복시킨다.\n\n자애의 바람\n상급 목·풍속성 · MP 10\n여신의 따뜻한 자애를 불러와 일행 전원의 체력을 일정량 회복한다. 3턴 동안 일행이 받는 회복량을 높이고 치유 감소에 대한 저항을 부여한다.",
        "blessings": "[ 사신 신탁 ]",
        "weapon": COMMON_WEAPONS.find(item => item.name === '지팡이'),
        "stats": [14, 3, 27, 0, 14, 13]
      }),
      createCharacter({
        id: 'getsou',
        resonanceAwakened: true,
        level: 12,
        experience: 0,
        remainingStatPoints: 2,
        blessings: '검신의 가호',
        avatar: 'assets/img/characters/portraits/getsou-renew.webp',
        name: '도란',
        role: '마허라 8번대 제 7석',
        symbol: '🏐',
        currentHP: 30,
        currentMP: 20,
        stats: { 체력: 33, 공격력: 38, 마력: 20, 민첩: 17, 행운: 3, 지능: 9 },
        purpose: '태어날 때부터 명을 따르며 살아왔다. 가문에 대한 충성심은 크지 않으며, 기회가 닿으면 가문을 벗어나 자유롭게 세상을 누비고 소소한 즐거움을 누리는 것이 목표다.',
        equipment: {
          ...createEmptyEquip(),
          mainWeapon: toEquipmentSlot(BLOOD_LOTUS_SPEAR),
          subWeapon: toEquipmentSlot(JAEWOL_SWORD),
          helmet: toEquipmentSlot(GOBLIN_CAP)
        },
        skills: "월검류 7형 하현내리치기 (改)\n비파 스택을 추가하고 월속 검기를 흩뿌린다. 비파를 소지한 채 하현을 내려치면 대상에게 잔여 마력을 투사한다. 투사 위력 = 잔여 마력 × 1.3 × 월계 가중치.\n\n월검류 8형 · 월영반섬\n중급 월속 검술 · MP 6\n월령을 칼날에 감아 옆으로 비껴선 뒤 대상 1기를 벤다. 대상이 직전에 자신을 공격했다면 명중 판정 +2.\n\n월검류 9형 · 만월횡단\n상급 월속 검술 · MP 9\n만월 모양의 검기를 가로로 휘둘러 전방의 적 최대 2기에게 월속성 피해를 준다. 비파 스택 1개를 소모하면 적중한 대상 중 1기를 한 걸음 밀어낸다.\n\n달빛이 굽이치는 파도 (改)\n월성급 월속 검술 · 렌 16\n달빛을 실은 거대한 파도로 전방의 적 최대 3기를 벤다. 각 대상에게 월속 피해 ×1.5를 주고, 대상의 방어 보정 중 절반을 무시한다. 다음 턴 시작 시 파도가 되돌아와 첫 타격에 적중한 적을 한 번 더 베며, 첫 타격의 판정값으로 피해 ×0.75를 준다. 되돌아오는 파도에는 턴과 렌을 추가로 소모하지 않는다.\n\n월영무애(月影無碍)\n[전용술식]\n전용 증폭 술식\n공격력, 체력, 민첩, 마력, 행운, 지능을 모두 합산하여 공격·방어·회피를 비롯한 모든 행동 판정에 활용한다. 특정 능력치에 구애받지 않고 자신의 모든 힘을 원하는 행동에 쏟아붓는다. 달의 그림자처럼 무엇에도 얽매이지 않고, 스스로 선택한 길을 나아가기 위한 술식이다.\n\n도깨비 완력\n중급 · 패시브\n사력을 뼈와 혈관 깊숙이 욱여넣어 신체 능력을 근본적으로 끌어올린다. 증폭 술식과 맞물려 단 한 번의 호흡으로 거대한 무게를 짓눌러 부수는 압도적인 근력과 파괴력을 상시 발휘한다.",
        shillings: 30,
        inventory: [MECHANIC_TOOL_BUNDLE, WHITE_MASK, SLOW_WALKERS_SHOES, MAHARA_SEAL_TALISMAN, SMOKE_BOMB, OLD_INFORMANT_SEAL, MAGPIE_WIRE, CHRISTMAS_SUGAR_RIBBON]
          .map(item => ({ ...item, quantity: item === SMOKE_BOMB ? 2 : 1 }))
      }),
      createFirstPlayer('beatrice', '베아트리체', {
        khpBonus: 5,
        passiveStatBonuses: { 체력: 15 },
        resonanceAwakened: true,
        purpose: "명왕님의 명을 따라 삼천의 종막을 걷는 것",
        blessings: "개척왕의 가호 / 환신의 신탁",
        skills: '얼다바람 (改)\n중급 빙속마호 · MP 10\n얼음 결정이 섞인 찬바람을 넓은 부채꼴로 일으켜 범위 안의 적에게 빙속성 피해를 준다. 적중한 대상은 다음 자기 턴이 끝날 때까지 이동·회피 관련 민첩 판정에 −3을 받는다. 같은 효과는 중첩되지 않는다.\n\n눈꽃의 치유\n빙속 치유·진정기\n얼다바람을 응용해 눈꽃으로 상처를 감싸고 열기를 식혀 대상의 상태를 안정시킨다.\n\n빙안즈리\n패시브 · 빙속성 기백 · HP +15\n라운드당 한 번, 시야에 들어온 취약 상태의 적 1기에게 동상을 부여한다. 적에게 공격받으면 피해 처리 직후, 공격자의 빙결·동상 여부와 관계없이 라운드당 한 번 빙속성 기백으로 자동 반격한다. 별도 카운터 성공 판정이나 턴 소모 없이 렌 주사위를 굴려 나온 값만큼 빙속성 피해를 준다.\n\n삼천대세계(三千大世界)\n[전용술식]\n전용 이형술식\n속성 ─ 화염(火炎) · 빙결(氷結)\n상극에 위치한 화염과 빙결의 극의를 하나로 집약하여 삼세(三世)에 걸친 삼라만상을 베어내는 복합 술식.\n발동과 동시에 시전자의 마력에 비례하여 하늘의 절반이 붉은 겁화로 물들고 나머지 절반이 백은의 서리로 뒤덮인다. 세 차례에 걸쳐 공격하며, 마지막에는 두 세계가 맞닿는 경계에서 모든 것을 종결하는 일섬을 그린다. 시전자의 힘이 충분하다면 개념과 공간, 저 너머의 지평선마저 베어 낸다.\n시언 ─ “과거는 재가 되고, 미래는 얼어붙으니. 남겨진 현재마저 산산이 부서지리라.”',
        subWeapon: ASH_STAFF,
        accessories: [JUBIN_REWARD, BLUE_FEATHER_EARRING, NIGHT_OWL_BADGE],
        boots: FROST_PEARL_BOOTS,
        armor: FROST_SCALE_SHROUD,
        shillings: 124,
        wings: CLOUD_SEA_WINGS,
        inventory: [{ ...LIMELIGHT_ELIXIR, quantity: 1 }, {"id":"high-king-soul-fragment","name":"상왕의 편린","grade":"???","slot":"파편","desc":"그니실라가 앗아간 상왕의 혼이 담긴 파편이다.","quantity":1}, { ...REWARD_GOLD_POUCH, quantity: 1 }, { ...COMMON_WEAPONS.find(item => item.name === '지팡이'), quantity: 1 }, { ...GOBLIN_DUMPLING, quantity: 5 }, ...[DEATH_BINDING_COLLAR, CHRISTMAS_STAR_LANTERN, CHRISTMAS_SUGAR_RIBBON, CRUMPLED_CHRISTMAS_TAG, SHARED_CLUE].map(item => ({ ...item, quantity: 1 })), { ...SKILL_SCROLL_DEMON, quantity: 3 }],
        avatar: 'assets/img/characters/portraits/beatrice.webp',
        role: '아수라 5번대 제 5석',
        symbol: '🎀',
        currentHP: 63,
        maxHP: 63,
        combatAttack: 31,
        level: 13,
        experience: 180,
        remainingStatPoints: 10,
        stats: [35, 29, 20, 16, 19, 24],
        weapon: ICE_MOON_RELIQUARY_TACHI
      })
    ].map(character => ({
      ...character,
      inventory: [...character.inventory, ...(['jubin', 'ren-kakura', 'clovis', 'lapis-aquila', 'imis', 'phillips-prio', 'bloesar', 'yaldabaoth', 'beatrice', 'aslan', 'raphaela'].includes(character.id)
        ? []
        : [character.id === 'getsou' ? { ...CHRISTMAS_BELL, quantity: 1 }
          : { ...KURINGSMAS_GIFT_BOX, quantity: 2 }])]
    })),
    items: [
      KURINGSMAS_GIFT_BOX,
      GOLDEN_HEALING_CUP,
      INCENSE_GREAVES,
      SPORE_ENGRAVING,
      ASHEN_SHROUD,
      FROST_SCALE_SHROUD,
      MAHARA_SEAL_TALISMAN,
      WORN_PRAYER_BEADS,
      RED_FEATHER_CHARM,
      CHRISTMAS_STAR_BROOCH,
      HORO_SORCERY_NECKLACE,
      BABY_LOTUS_FLOWER,
      SIX_HAND_OGRE_FIGURINE,
      SARONITE,
      MINER_PICK_HEAD,
      MINER_CHAIN_LINK,
      MINER_GOGGLES_LENS,
      WHITE_FEATHER_WIND_MANUAL,
      ROTTED_PEARL_PENDANT,
      ICE_PETAL_BOOTS,
      FROST_PEARL_BOOTS,
      MOONWALK_SHOES,
      FROST_REPOSE_SOCKS,
      GOLDEN_WORLD_SCARAB,
      SHADOWLESS_TAIL_HAT,
      SNOW_SPIRIT_STONE,
      CHARRED_EYEBALL,
      UNDERWORLD_INVERTED_CROSS_PENDANT,
      BONE_ELIXIR,
      BELL_HAIRPIN,
      HIGH_PURPLE_SPIRIT_FLUID,
      REINDEER_BOOTS,
      BLUE_BONE_CHEST,
      BONE_BLOOD_OATH_RING,
      ASHED_ABYSS_SEAL,
      VIOLET_BLOODSTONE,
      AURORA_WAVE_CLOAK,
      BEAR_CONSTELLATION_GLOVES,
      AURORA_CHIME_CANDLE,
      UNRAVELED_WOOL_SOCKS,
      INCENSE_ROBE,
      RED_EYE_ORB,
      ONI_HORN,
      RED_INK_BOTTLE,
      ASH_STAINED_HANDKERCHIEF,
      SNOWFLAKE_BELL,
      KARBIN_CRIMSON_ARMOR,
      THORNBUSH_CLASSIC,
      COOLED_VOID,
      NAGA_RED_FANG,
      CRIMSON_STAMEN,
      ANCIENT_TREE_ARMOR,
      GIANT_SERPENT_SCALE,
      YOKOZUNA_VENOM_GLAND,
      SHADOW_THUNDER_RING,
      CHRISTMAS_BELL,
      CHRISTMAS_SUGAR_RIBBON,
      CRUMPLED_CHRISTMAS_TAG,
      LITTLE_DEVIL_BADGE,
      { id: 'i1', name: '수련용 철검', prefix: '', grade: '일반', slot: '주무기', desc: "균형 잡힌 기본 철검. 공격력 +1.", statBonuses: { 공격력: 1 } },
      { id: 'i2', name: '칠흑의 판금갑', prefix: '', grade: '희귀', slot: '갑옷', desc: "어둠을 머금은 판금 중갑. HP +6.", statBonuses: { 체력: 6 } },
      { id: 'i3', name: '적명의 대검', prefix: '초', grade: '서사', slot: '주무기', desc: "붉은 기운이 깃든 대검. 공격력 +9 / HP +3.", statBonuses: { 공격력: 9, 체력: 3 } },
      { id: 'i4', name: '뒤집힌 달의 아르카나', prefix: '준', grade: '전설', slot: '보조무기', desc: "운명의 흐름을 왜곡하는 매개체. 마력 +7 / 행운 +3.", statBonuses: { 마력: 7, 행운: 3 } },
      { id: 'i5', name: '삼천세계의 심장', prefix: '초', grade: '신화', slot: '장신구', desc: "경계의 법칙을 담아낸 절대 유물. HP +12 / 마력 +10 / 지능 +5.", statBonuses: { 체력: 12, 마력: 10, 지능: 5 } },
      ...COMMON_WEAPONS,
      SCARRED_AKASHAR,
      GOLDEN_ROD,
      STARLIGHT_SILVER_GLOVES,
      BLUE_FEATHER_EARRING,
      KING_HEIRLOOM_CHEST,
      ORACLE_BONE_TABLET,
      ONI_EYEPATCH,
      SILENT_WAX_ENVELOPE,
      MOONLIGHT_PARCHMENT,
      STEAM_BOOSTER_LEG,
      YALDABAOTH_REWARD,
      KARBIN_SPEAR,
      LIGHTNING_ROD,
      STARLIT_CROSS_ARMOR,
      BONE_CLOAK,
      CONQUEROR_BONE_CLOAK,
      THREAD_AND_NEEDLE,
      DULL_ABYSS_SHARD,
      BONE_SEAL,
      BLUE_RELIQUARY_DAGGER,
      ICE_MOON_RELIQUARY_TACHI,
      MUNOE_DAGGER,
      SILVER_TALON_PENDANT,
      SILVER_TALON_GAUNTLETS,
      KARBIN_SWORD,
      KATANA_SAKURAI,
      HALF_BURNT_TALISMANS,
      ASHEN_PETAL_PLUME,
      AURORA_CHIME_SCARF,
      KIDNAPPER_FANG,
      MOSS_CARAPACE,
      KARBIN_CHEST,
      SOUL_LEDGER,
      RED_FEATHER_CHARM,
      OLD_INFORMANT_SEAL,
      MAGPIE_WIRE,
      ARCANA_DECK,
      GOLDEN_SPEAR_CHAIN,
      BARDBOLR_MASK,
      KURURU_DICE,
      PLATINUM_LAW_SHARD,
      WITHERED_BLESSED_ROSE,
      RESONANCE_EQUIPMENT_BOX,
      WHITE_WING_HELM,
      FEATHER_LEGGINGS,
      HUNGRY_BOOTS,
      ASURA_ELIXIR,
      GOBLIN_DUMPLING,
      HOPELESS_BLUE_EARLIP,
      KING_EAGLE_TALON,
      SPARK_GAUNTLET,
      MECHANIC_TOOL_BUNDLE,
      DEATH_GOD_NOTE,
      DEATH_BINDING_COLLAR,
      AQUILA_INSIGNIA_HELM,
      EROSION_REVERSE_SCALE,
      BLUE_HAZE_CORE,
      GNISILA_BLACK_PLUME,
      BLACK_KING_MEDAL,
      WHITE_DRAGON_FANG,
      HAZE_BREATH_BOTTLE,
      FINALITY_DRAGON_EYE,
      BLACKSTONE_SCALE_ARMOR,
      EPIC_DEMON_SCROLL,
      EROSION_HEART_STONE,
      NORTHERN_GALE_CLOAK,
      BLACK_FLAME_ENGRAVING,
      EROSION_ASH,
      YAKSHA_DAGGER,
      ABYSS_CLAW_KNUCKLES,
      SHADOW_RING,
      DOTORI_DIE,
      ANCIENT_TRANSIT_TOME,
      DRAGON_BLOOD_GREAVES,
      DRAGON_BLOOD_CHAIN_SPEAR,
      DRAGON_BLOOD_BOOTS,
      DRAGON_GOLD_POUCH,
      RONERO_HOLOMATIC,
      KNOWLEDGE_SHARD,
      WHITE_MOON_BOOTS,
      GODDESS_SERUM,
      BLUE_FLAME_DEATH_WINGS,
      GODDESS_MANA_CRYSTAL,
      CLOUD_SEA_WINGS,
      HALF_SKULL_SHOGUN_HELM,
      MOSTIX_BELL,
      MOSTIX_LUTE,
      MOSTIX_BEADS,
      THORNBUTTERFLY_PENDANT,
      SKILL_ENHANCEMENT_BOOK,
      KOBOLD_CANDLE,
      BLACK_HEAVEN_LEGGINGS,
      SAKAGEOREUK,
      BLOOD_MARKED_CHALICE,
      WHITE_DEER_WINGS,
      GOBLIN_SCARLET_LETTERS,
      BLUE_DRAGON_EYE,
      SLOW_WALKERS_SHOES,
      TEGACHEOL_WATCH,
      GOBLIN_CAP,
      MANA_ABSORPTION_STONE,
      FOAM_BLADE_PART,
      ELECTRIC_PANTS,
      FROST_MOON_BLADE,
      BLOOD_THUNDER_MOON_TACHI,
      TAKANUKE,
      DRAGON_RED_EYE,
      HONEY_LANCE,
      GOLD_SPIRIT_SHARD,
      BLUE_MOON_TACHI,
      ASH_CROW_WINGS,
      MOON_SHADOW_EARRING,
      DRAGON_WISH_ORB,
      WORN_STAFF,
      KNUCKLE,
      KARBIN_GAUNTLETS,
      JUBIN_REWARD,
      JAEWOL_SWORD,
      BLOOD_LOTUS_SPEAR,
      WHITE_MASK,
      PLATINUM_ARMOR,
      SMOKE_BOMB,
      FIRE_HEART,
      GOLDEN_APOCALYPSE,
      NIGHT_OWL_BADGE,
      DUCK_PRINT_BOX,
      HERO_SHOULDER,
      GOLDEN_SPEAR_HERO_WEIGHT,
      DAWN_WEAVER_GAUNTLET,
      MOONLIGHT_OBSIDIAN_LANTERN,
      ASH_STAFF,
      ...new Map(Object.values(FIRST_PLAYER_REWARDS)
        .flatMap(({ items }) => items.map(item => [item.id, item]))).values()
        .filter(item => item !== PLATINUM_ARMOR && item !== KNUCKLE && !COMMON_WEAPONS.includes(item))
    ],
    logs: [
      {
        "id": "chapter-0-act-0-tutorial",
        "category": "main",
        "chapter": "0장 1막",
        "act": "0막 깨진 찻잔",
        "actComplete": true,
        "chapterNumber": 1,
        "date": "2026-12-19",
        "session": "열 개의 별이 떨어진 밤",
        "participants": [
          "주빈",
          "아스란",
          "얄다바오트",
          "헤르메스"
        ],
        "cast": [
          "라파엘라",
          "풀쉬메트",
          "카이저 콧수염의 남작",
          "금발의 기사"
        ],
        "summary": "참백궁에 떨어진 귀인들이 침식의 망령을 물리치고, 상왕의 부재와 보호 숙소의 기이한 불청객을 마주한다.",
        "lines": [
          {
            "type": "heading",
            "text": "참백궁 광장 집결"
          },
          {
            "type": "narration",
            "text": "달조차 뜨지 않은 칠흑의 밤, 백색 석조가 끝없이 펼쳐진 참백궁의 광장에 귀인들이 떨어진다. 바닥의 대리석 위로 잿가루와 별빛의 잔해가 흩날리는 가운데, 귀인들의 손등에서 똑같은 모양의 검은 인장이 뜨겁게 고동치기 시작한다."
          },
          {
            "type": "narration",
            "text": "도넛을 베어 물며 인사를 건네는 주빈, 묵직하게 화답하는 얄다바오트, 차분히 이름을 밝히는 아스란, 그리고 벽에 기대어 조용히 자신을 드러낸 헤르메스. 주빈이 아스란의 볼에 있는 흉터를 묻자, 아스란은 원래 이마에 있던 각인이 알 수 없는 이유로 옮겨졌다고 답한다."
          },
          {
            "type": "narration",
            "text": "곧이어 굳게 닫혀 있던 참백궁의 석문이 열리고, 등불을 든 천사 라파엘라가 걸어 나와 귀인들을 맞이한다. 그녀가 상왕 파르바티 살사에게 안내하려던 찰나, 아스란의 각인이 옮겨간 현상에 의문을 품으며 경계한다. 바로 그때 광장 외곽의 붉은 어둠이 일그러지며 세 구의 침식의 망령(서사침식의 파편)이 대리석을 긁으며 기어 나온다."
          },
          {
            "type": "heading",
            "text": "튜토리얼 전투 — 침식의 망령 3구"
          },
          {
            "type": "combat",
            "text": "아군 참전: 주빈(건틀릿), 아스란(마도서), 얄다바오트(죽음의 낫), 헤르메스(마도총)\n적군: 침식의 망령 A, B, C (서사침식의 파편)"
          },
          {
            "type": "narration",
            "text": "망령들이 찢어진 고서의 페이지와 낡은 쇠사슬을 흩날리며 덮쳐온다. 벽에 기대어 관망하던 헤르메스가 마도총을 들고 참전하고, 아스란이 화염 마법을 영창한다."
          },
          {
            "type": "narration",
            "text": "치열한 공방 끝에 망령 A는 화상, 망령 B는 출혈, 망령 C는 스턴 상태에 빠진다."
          },
          {
            "type": "narration",
            "text": "역왕이 헤매는 망령들에게 뜻을 묻자, 망령들은 겹쳐진 목소리로 답한다."
          },
          {
            "type": "dialogue",
            "text": "“우리는 끝을 원한 적이 없다. 허나 이대로 찢긴 채 헤매는 것도 원치 않는다.”"
          },
          {
            "type": "dialogue",
            "text": "“나락의 문이 조금씩 열리고 있다. 누군가 우리의 마지막 문장을 빼앗아 갔다.”"
          },
          {
            "type": "dialogue",
            "text": "“역왕이여, 끝나지 않은 이야기의 매듭을 지을 수 있다면 우리를 이 반복에서 놓아달라.”"
          },
          {
            "type": "narration",
            "text": "직후 주빈의 일격으로 소란을 피우던 망령 세 구가 모두 재가 되어 사라지며 전투가 종료된다."
          },
          {
            "type": "subheading",
            "text": "전투 결과 및 전리품"
          },
          {
            "type": "result",
            "text": "승리: 아군측 (잔여 HP: 헤르메스 34/34, 주빈 14/20, 아스란 10/12, 얄다바오트 16/20)"
          },
          {
            "type": "loot",
            "text": "공용 단서: 서사침식의 잿가루 (“나락의 문이 조금씩 열리고 있다”)"
          },
          {
            "type": "loot",
            "text": "주빈 행운 갈무리(4): 낡은 황동 너클 붕대 [일반] (공격력 +1)"
          },
          {
            "type": "loot",
            "text": "얄다바오트 행운 갈무리(4): 식어버린 망자의 부적 [일반] (마력 +1)"
          },
          {
            "type": "heading",
            "text": "서사침식의 진실과 백궁의 이상"
          },
          {
            "type": "narration",
            "text": "얄다바오트가 서사침식의 정체를 묻자, 라파엘라는 과거의 이야기가 삼천세계에 스며들어 현실을 덧씌우는 현상이며 이미 죽은 자가 되살아나고 끝났던 전쟁이 반복되고 있다고 설명한다."
          },
          {
            "type": "narration",
            "text": "참백궁 내부의 순백 회랑을 지나 상첩실 문을 열었으나, 상왕 파르바티 살사의 자리는 비어 있었다. 라파엘라가 당혹해하는 사이 등 뒤의 문이 열리고, 백금발에 백금 갑옷을 입은 천사 풀쉬메트가 무리기사 둘을 대동하고 들어온다."
          },
          {
            "type": "narration",
            "text": "풀쉬메트는 현재 삼천세계가 전시 상황에 준하며 아직 원인조차 파악하지 못했다고 도도하게 밝힌다."
          },
          {
            "type": "dialogue",
            "text": "“지금은 밤이 깊었지. 귀인들이여, 자세한 설명은 내일로 미루지. 라파엘라, 이 자들을 보호 숙소로 안내해주겠나?”"
          },
          {
            "type": "heading",
            "text": "보호 숙소와 심야의 불청객"
          },
          {
            "type": "narration",
            "text": "백궁을 나선 라파엘라에게서는 맑고 아련한 귀한 혼의 향이 피어올랐다. 그녀는 백궁 바로 근처의 조용한 숙소로 귀인들을 이끌어 암행패를 걸어 주고는, 날이 밝으면 다시 오겠다는 말을 남기고 어둠 속으로 사라진다."
          },
          {
            "type": "narration",
            "text": "안락하고 조용한 숙소 내부의 온기 속에서 귀인들이 숨을 돌리던 중, 암행패가 걸려 있던 두꺼운 나무 문이 스르르 열린다. 문턱을 넘어 들어선 것은 카이저 콧수염을 기른 위엄 있는 남작과 금발의 기사였다."
          },
          {
            "type": "narration",
            "text": "남작이 급한 이야기가 있다며 입을 여는 찰나, 숙소 안의 침향과 온기가 기이하게 무거워지며 귀인들은 거부할 수 없는 나른함 속에 서서히 잠에 빠져든다."
          },
          {
            "type": "closing",
            "text": "(0장 0막 튜토리얼 종료)"
          }
        ]
      },
      {
        "id": "act-0-chapter-1-west-alley-ashes",
        "category": "main",
        "chapter": "0장 2막",
        "act": "0막 깨진 찻잔",
        "actComplete": true,
        "chapterNumber": 2,
        "date": "여신력 1788년 1월 2일",
        "session": "서쪽 골목의 재",
        "participants": [
          "블뢰사르",
          "이미스",
          "클로비스",
          "주빈",
          "얄다바오트(얄타퀴드)",
          "아스란"
        ],
        "cast": [
          "여급들",
          "재의 아이(필립스 / 은발 장발 하이엘프)",
          "겟쇼우",
          "트롤을 닮은 광부들",
          "푸른 오니 가면 문지기(5인)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 장소 — 참백궁 숙소 → 서쪽 뒷골목 → 동굴(지하 채굴장) → 동부 마허라 분대 성채 앞"
          },
          {
            "type": "heading",
            "text": "1. 기이한 아침과 서쪽 골목의 추격"
          },
          {
            "type": "narration",
            "text": "누군가의 시선이 느껴지는 창백한 아침이 밝았고, 여급들이 숙소에 들어와 맑은 수프를 끓여 대접했다. 간밤의 남작과 금발 기사는 이미 사라진 뒤였다."
          },
          {
            "type": "narration",
            "text": "블뢰사르, 이미스, 클로비스, 주빈, 얄다바오트는 사라진 자객 겟쇼우를 쫓아 서쪽 뒷골목으로 달려갔다."
          },
          {
            "type": "narration",
            "text": "골목에서 솟구친 거대한 불줄기와 함께 재의 아이가 일행의 앞을 가로막았다."
          },
          {
            "type": "heading",
            "text": "2. 재의 아이(필립스)와의 교전 및 구출"
          },
          {
            "type": "combat",
            "text": "클로비스가 「괴이존속」을 활용해 재의 아이의 몸 구조를 뒤틀었으나, 과부하에 달한 재의 아이가 일행 전원에게 특수 스킬 「잿더미가 되어라!!」(과부하 광역기 / 화염 추가 데미지 +2)를 시전했다."
          },
          {
            "type": "combat",
            "text": "이미스가 바람이 서린 태도의 검기로 화염을 갈라 꺼뜨렸고, 불꽃을 잃은 재의 아이는 검게 그을려 웅크렸다."
          },
          {
            "type": "narration",
            "text": "마지막 발악으로 클로비스를 잡아먹으려다 실패한 재의 아이는 시커먼 잿껍질이 벗겨지며 본체를 드러냈다."
          },
          {
            "type": "result",
            "text": "클로비스의 힐링이 닿자, 검은 안대로 한쪽 눈(영웅왕 전운에게 잃은 눈)을 가린 은발 장발의 하이엘프 남성 필립스가 깨어났다."
          },
          {
            "type": "heading",
            "text": "3. 단서 탐문과 주빈의 기이한 전이"
          },
          {
            "type": "narration",
            "text": "주빈이 겟쇼우의 잔향을 쫓기 위해 주변을 탐문했다. 겟쇼우가 소속을 밝힌 팔부신군 제8번대(마허라) 제7석은 원래 공석이며, 동부 마허라 성채는 석조 다리 너머에 있다는 정보를 얻었다."
          },
          {
            "type": "narration",
            "text": "동부 마허라 성채로 향하는 길 앞에서 주빈이 삐뚤빼둘하게 그린 마법진에 어음(陰)적인 주력이 감돌며, 잠겨 있던 「3. 특이한 방식으로 간다」 선택지가 해제되었다."
          },
          {
            "type": "result",
            "text": "마법진에 올라선 이미스, 클로비스, 얄다바오트(얄타퀴드), 필립스 4인이 흔적도 없이 사라지고, 마법진 밖의 주빈, 블뢰사르, 아스란 3인은 서쪽 골목에 남겨졌다."
          },
          {
            "type": "heading",
            "text": "4. 동굴 조(4인) — 지하 채굴장과 사로나이트"
          },
          {
            "type": "narration",
            "text": "마법진으로 전이된 이미스, 클로비스, 얄다바오트, 필립스는 어두운 동굴에서 눈을 떴다. 인위적으로 굴착된 듯한 암벽 너머에서 차가운 외풍과 짙은 쇠 냄새가 흘러들었고, 4인은 비스듬한 통로를 따라 아랫녘으로 이동했다."
          },
          {
            "type": "narration",
            "text": "아랫녘에는 트롤을 닮은 광부들 수십 구가 화로 불빛 아래서 불길한 검푸른·잿빛 광물 사로나이트를 쪼개고 있었다. 광부들은 4인의 기척을 눈치채지 못한 채 멍한 눈으로 “사로나이트…. 사로나이트…”를 중얼거리며 기계처럼 곡괭이를 휘둘렀다."
          },
          {
            "type": "narration",
            "text": "광부들의 발목에는 녹슨 쇠사슬의 흔적이 남아 있었으며, 채굴장 안쪽으로는 수레 레일과 기척이 느껴지지 않는 감시초소가 이어져 있었다."
          },
          {
            "type": "heading",
            "text": "5. 백색 관문과 동부 마허라 성채 앞 대치"
          },
          {
            "type": "narration",
            "text": "아스란이 묵시록의 문장들로 점철된 백색 관문을 생성해, 4인조가 한 치의 오차도 없이 동부 마허라 성채 앞에 떨어졌다. 직후 서쪽 골목에 남았던 주빈·블뢰사르·아스란 역시 백색 관문을 통과해 성채 앞에서 전원 재합류했다."
          },
          {
            "type": "narration",
            "text": "푸른 오니 가면을 쓴 문지기 5명이 성문 앞을 막아섰다. 일행이 겟쇼우의 행방을 묻자, 문지기는 방금 샹그리아 부관이 겟쇼우를 성채 내부로 데려갔다는 사실을 흘렸다."
          },
          {
            "type": "narration",
            "text": "문지기들은 암행패나 신장님의 전언 없이는 출입할 수 없다며 거부했고, 전설 속 식신 마허라(호인 레이바라)를 만나겠다는 말도 일축했다. 일행이 무릎을 꿇으며 설득하고 아스란이 급조한 조잡한 패까지 내밀었으나, 위조가 들통나 문지기들의 경계가 한층 험악해졌다."
          },
          {
            "type": "heading",
            "text": "현재 상태 요약"
          },
          {
            "type": "result",
            "text": "위치 — 동부 마허라 성채 정문 앞 (일행 전원 집결)"
          },
          {
            "type": "subheading",
            "text": "핵심 단서"
          },
          {
            "type": "narration",
            "text": "• 샹그리아 부관이 겟쇼우를 성채 내부로 데려갔다.\n• 마허라 8번대 제7석은 원래 공석으로 알려져 있다.\n• 지하 채굴장에서는 발목에 쇠사슬 흔적이 남은 트롤형 광부들이 사로나이트를 채굴 중이다. 안쪽에는 수레 레일과 감시초소가 있다.\n• 필립스의 안대와 영웅왕 전운에 얽힌 과거가 남아 있다."
          },
          {
            "type": "subheading",
            "text": "다음 과제"
          },
          {
            "type": "result",
            "text": "정문 돌파가 막힌 상황에서 동부 마허라 성채 내부로 진입해 겟쇼우와 혈명검의 행방을 확인한다."
          }
        ]
      },
      {
        "id": "act-0-chapter-3-blue-rose",
        "category": "main",
        "act": "0막 깨진 찻잔",
        "actComplete": true,
        "chapterNumber": 3,
        "chapter": "제0막 3장",
        "date": "여신력 1788년 1월 2일",
        "session": "푸른 장미와 호위",
        "participants": [
          "이미스",
          "클로비스",
          "얄다바오트(얄타퀴드)",
          "필립스",
          "주빈",
          "아스란",
          "블뢰사르",
          "라파엘라 (동행)"
        ],
        "cast": [
          "라크네시온(카게히메)",
          "감독 트롤(2인)",
          "사로나이트 광부들(16명)",
          "슈가 요시히로(팔부신군 제5번대 아수라 신장)",
          "호인 레이바라(제8번대 마허라 신장)",
          "샹그리아 부관",
          "푸른 오니 가면 문지기(5인)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "동굴·나락의 눈 조 — 이미스, 클로비스, 얄다바오트(얄타퀴드), 필립스\n마허라 성채 조 — 주빈, 아스란, 블뢰사르 (라파엘라 동행)\n도란(겟쇼우)·렌카쿠라의 개별 이동 경로는 이 기록에서 제외."
          },
          {
            "type": "heading",
            "text": "1. 이미스 일행 — 어둠의 지하 채굴장과 금발 소녀 서큐버스"
          },
          {
            "type": "narration",
            "text": "주빈이 그린 삐뚤빼둘한 마호진의 어음(陰) 주력에 휘말린 네 사람은 한 치 앞도 보이지 않는 컴컴한 동굴 안에서 눈을 떴다. 차갑게 식은 마법진 잔해와 쇠 냄새가 배어 나오는 외풍 속에서 아랫녘의 바위를 쪼개는 소리(탕… 탕… 탕…)가 울려 올라왔다."
          },
          {
            "type": "narration",
            "text": "지하 채굴장에서는 쾡한 눈으로 중얼거리는 트롤형 광부 16명이 검푸른 사로나이트를 채굴하고 있었다. 채굴장 뒤편에서 앙칼진 목소리가 울렸다. 감독 트롤 둘을 양옆에 두고 의자에 앉아 케이크를 먹던 금발 소녀 서큐버스 라크네시온(카게히메)이 일행을 요시히로가 보낸 용병으로 오해하고 반말로 자기소개를 요구했다. 얄타퀴드는 본래 검을 썼으나 개인적 사정으로 대낫을 들게 되었다고 응수했다."
          },
          {
            "type": "heading",
            "text": "2. 이미스 일행 — 나락의 눈, 외눈 늑대 호위, 그리고 슈가 요시히로"
          },
          {
            "type": "narration",
            "text": "라크네시온을 따라 동굴 밖으로 나선 일행은 붉은 균열 ‘나락의 눈’이 세간을 어둠과 공허로 휘감는 광경을 목격했다. 외눈 늑대 두 마리가 기습하자 라크네시온은 우산을 펼친 채 뒤로 물러나 용병들의 실력을 시험했다."
          },
          {
            "type": "result",
            "text": "이미스, 클로비스, 얄다바오트, 필립스의 협공으로 외눈 늑대 2마리를 단숨에 처치했다."
          },
          {
            "type": "loot",
            "text": "갈무리 — 클로비스(행운 9)는 외눈 늑대의 붉은 송곳니 1개와 식은 공허의 잔해 1개를 얻었다. 필립스(행운 2)는 실패해 건진 것이 없었다."
          },
          {
            "type": "dialogue",
            "text": "“그래도 요시히로가 뜨내기를 고용한 건 아닌 모양이네?”"
          },
          {
            "type": "narration",
            "text": "라크네시온이 나락의 눈에 들어서려는 찰나, 균열이 갈라지고 검은 까마귀(크로우) 무리를 대동한 분홍색 장발의 엘프를 닮은 자가 나타났다. 그는 팔부신군 제5번대 아수라 신장 슈가 요시히로였다."
          },
          {
            "type": "loot",
            "text": "요시히로는 카게히메를 무사히 호위한 대가로 금닢 1개(100 실링 상당)를 지급했다."
          },
          {
            "type": "narration",
            "text": "요시히로는 제7번대 緊那羅(카르빈) 서부의 신장 갑골왕(바란사가)이 모든 뼈의 주인이자 죽음의 소멸을 담당한다고 밝혔다. 제1번대 상왕은 생명의 윤회를 담당한다. 라크네시온은 일행을 다음에도 불러도 되겠다고 평했고, 요시히로는 평안한 밤을 기원했다."
          },
          {
            "type": "heading",
            "text": "3. 주빈 일행 — 동부 마허라 성채와 «혈요도» 대여"
          },
          {
            "type": "narration",
            "text": "주빈, 아스란, 블뢰사르는 푸른 오니 가면 문지기 5명에게 통행을 거부당했다. 아스란이 급조한 조잡한 패는 문지기들의 비웃음을 샀고 일행은 쫓겨났다. 이후 라파엘라와 함께 제1번대 데바 분대의 암행패로 성문을 통과했다."
          },
          {
            "type": "narration",
            "text": "일행은 뱀 문장과 푸른 도깨비불이 드리워진 회랑을 지나 호인 레이바라의 집무실에 들어섰다. 새하얀 피부와 창백한 푸른 눈빛, 단정한 검청 도복에 가녀린 체구를 지닌 제8번대 마허라 신장 레이바라는 샹그리아 부관이 지켜보는 가운데 불의 마도사(주빈 일행)의 태도를 보고 서늘한 미소를 지었다."
          },
          {
            "type": "result",
            "text": "레이바라는 서사침식을 막는 데 도움이 된다는 조건으로 금제무기 «혈요도» 대여를 허락했다. 일행은 마허라가 부를 때 대가를 치르기로 약조했다."
          },
          {
            "type": "heading",
            "text": "4. 에필로그 — 0막 깨진 찻잔 종료"
          },
          {
            "type": "narration",
            "text": "나락의 눈에서 돌아온 이미스, 클로비스, 얄다바오트, 필립스가 보호 숙소의 문을 열자 차갑게 식은 혈흔과 비릿한 쇠 냄새가 가득했다. 문틀에 걸려 있던 라파엘라의 암행패는 사라졌고, 깨진 찻잔과 함께 메피스타의 장비들이 바닥에 나뒹굴었다."
          },
          {
            "type": "closing",
            "text": "기억의 습작을 공유받은 필립스는 주인을 잃은 메피스타의 건틀릿을 부여잡은 채 서글프게 흐느꼈다. 이렇게 제0막 「깨진 찻잔」의 막이 내렸다."
          },
          {
            "type": "heading",
            "text": "제0막 3장 정산 요약"
          },
          {
            "type": "loot",
            "text": "획득 보상 — 금닢 1개(100 실링 상당), «혈요도» 대여.\n나락의 눈 조 4인에게 25실링과 외눈 늑대의 붉은 송곳니 1개씩 분배. 식은 공허의 잔해 1개는 클로비스가 보유."
          },
          {
            "type": "narration",
            "text": "확보 단서 — 사로나이트 채굴 정황, 아수라 신장 슈가 요시히로와 카게히메, 죽음의 소멸을 담당하는 카르빈의 갑골왕, 마허라 신장 호인 레이바라의 대여 조건."
          },
          {
            "type": "narration",
            "text": "주요 사건 — 보호 숙소의 암행패 분실, 깨진 찻잔, 메피스타 습격의 흔적 발견."
          }
        ]
      },
      {
        "id": "act-1-chapter-0-road-to-karbin",
        "category": "main",
        "act": "1막 흩어지는 별들",
        "actComplete": true,
        "chapterNumber": 0,
        "chapter": "제1막 0장",
        "date": "여신력 1788년 1월 3일",
        "session": "카르빈으로 향하는 길",
        "participants": [
          "클로비스",
          "이미스",
          "필립스",
          "라피스",
          "주빈",
          "아스란",
          "얄타퀴드(얄다바오트)"
        ],
        "cast": [
          "상왕 파르바티 살사",
          "금창의 엔젤릭버스터들(54명)",
          "애꾸눈의 늙은 마부"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 장소 — 참백궁(상첩실) → 서부 가도 → 제7번대 서부 카르빈 성채 외곽"
          },
          {
            "type": "heading",
            "text": "1. 상첩실 알현과 파르바티 살사"
          },
          {
            "type": "narration",
            "text": "참백궁 상첩실 앞에서 금창의 엔젤릭버스터들이 출입을 막았으나, 안쪽의 전언을 듣고 창을 거두자 석문이 열렸다."
          },
          {
            "type": "narration",
            "text": "일행은 옥좌에서 졸고 있던 상왕 파르바티 살사를 알현했다. 상왕은 라피스의 생존을 확인하며 세계를 구해 달라고 부탁하고, 정식통행패와 백금갑옷을 내어줬다."
          },
          {
            "type": "narration",
            "text": "일행이 ‘귀인 살해’를 언급하자, 상왕은 광대의 악마에게 부탁한 12개의 구슬이 모두 불타고 있다고 반박한 뒤 그대로 곯아떨어졌다."
          },
          {
            "type": "heading",
            "text": "2. 서부 가도와 애꾸눈 마부"
          },
          {
            "type": "narration",
            "text": "일행은 제7번대 서부 카르빈 성채로 향하기 위해 마부 5명 중 애꾸눈의 늙은 마부를 고용했다."
          },
          {
            "type": "narration",
            "text": "마부는 갑골왕 바란사가가 이름만 들어도 뼛속까지 시린 존재이며, 나락에서 나오는 새를 토벌한 적이 있다고 했다. 또한 서사침식이 삼천세계를 장악한 지 약 3개월이 됐다는 사실과 푸른 오니 가면을 쓰는 8번대 마허라 군사들에 관한 소문을 전했다."
          },
          {
            "type": "heading",
            "text": "3. 카르빈 성채 도착"
          },
          {
            "type": "narration",
            "text": "안개가 걷히자 해골과 부서진 갑옷이 엉겨 붙은 카르빈 성채가 모습을 드러냈다. 비명과 절명의 신음이 울려 퍼졌고, 서사침식의 균열이 성채 첨탑까지 번져 있었다."
          },
          {
            "type": "heading",
            "text": "정산 내역"
          },
          {
            "type": "loot",
            "text": "참여 귀인 7명에게 각각 60 XP 지급."
          },
          {
            "type": "loot",
            "text": "클로비스 9실링 차감 (마차 삯 등)."
          }
        ]
      },
      {
        "id": "act-1-chapter-1-empty-bone-throne",
        "category": "main",
        "act": "1막 흩어지는 별들",
        "actComplete": true,
        "chapterNumber": 1,
        "chapter": "제1막 1장",
        "session": "빈 골좌와 남겨진 사명",
        "participants": [
          "귀인 9인 (필립스, 얄타퀴드(얄다바오트), 아스란, 라파엘라 등)"
        ],
        "cast": [
          "알고르 펫사",
          "갑골왕 바란사가 반 프라임 닷치",
          "영면기사"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 서부 카르빈 성채 (해골길 → 알현실 → 회랑금고 입구)"
          },
          {
            "type": "heading",
            "text": "1. 서사침식에서 깨어난 수문장"
          },
          {
            "type": "narration",
            "text": "서부 카르빈 성채의 해골길에서 아홉 귀인에게 패배한 수문장 알고르 펫사는 지독한 두통과 함께 이성을 되찾고, 서사침식에 당해 폭주했음을 자각했다."
          },
          {
            "type": "narration",
            "text": "펫사는 얄타퀴드의 입에서 갑골왕의 진명이 흘러나오자 경악하고 분노해 청검을 뽑았다. 침식의 기억에 망설이던 찰나, 성채 안에서 갑골왕의 전언이 울렸다."
          },
          {
            "type": "dialogue",
            "text": "« 귀인들이여…… 해골의 축조성에 온 걸 환영한다……. 펫사여, 그들을 짐에게 대동시키고라……. 긴히 해야 할 전언이 있으니…… »"
          },
          {
            "type": "heading",
            "text": "2. 갑골옥좌의 알현과 ‘종막’의 진실"
          },
          {
            "type": "narration",
            "text": "펫사의 안내로 아스란, 얄다바오트, 라파엘라가 앞장서 내부 회랑을 지나 알현실에 도착했다. 수천 개의 뼈와 검은 석재로 솟아오른 갑골옥좌 위에서 갑골왕 바란사가 반 프라임 닷치가 내뿜는 중압감이 일행의 폐를 짓눌렀으나, 갑골왕은 곧 기운을 거두고 갑문 밖 일행까지 불러들여 귀인 9명을 정중히 맞이했다."
          },
          {
            "type": "narration",
            "text": "봉멸의 여파로 피부와 살갗이 깎여 창백한 인두골만 남은 갑골왕은 계단 아래까지 내려와 헛기침을 토하며 천 년의 과오와 삼천세계의 위기를 털어놓았다."
          },
          {
            "type": "narration",
            "text": "• 삼천세계의 구도 — 유희에 빠진 노인이 천 년을 불태우고 망각과 씨름하는 상왕이 천 년을 허송했다. 이제 침식의 씨앗을 흩뿌리는 최후의 ‘종막’이 마지막 천 년을 쥐려 한다.\n• 신뢰할 수 있는 조력자 — 백익의 금창을 보유한 상왕 파르바티 살사와 이미 실마리를 잡았을지도 모르는 뇌신 쿠지야 아쿠사베.\n• 종막의 위치 — 그 근원이 다른 차원의 신격이나 악마일 가능성도 있으나, 지금 이 삼천 안에 존재한다.\n• 귀인들의 사명 — 종막의 심장을 꿰뚫고 역공할 수 있는 유일한 열쇠는 전 차원에서 몇 되지 않는 혈류를 타고난 9명 귀인의 혼이다."
          },
          {
            "type": "dialogue",
            "text": "« 내가 친애하는 나의 혈족들이여…… 그리고 얄다바오트여…… 똑똑히 기억해라……. 종막의 심장을 꿰뚫을 수 있는 힘은…… 오직…… 그대들의 귀한 혼뿐이란 것을!!!!! »"
          },
          {
            "type": "heading",
            "text": "3. 갑골왕의 산화와 수문장의 맹세"
          },
          {
            "type": "narration",
            "text": "마지막 유언과 뜨거운 분식을 토해낸 갑골왕은 발끝부터 푸른 빛가루로 분식되어 투명해지다 완전히 산화했다. 갑골옥좌는 텅 비었고 죽음의 무게도 함께 흩어졌다."
          },
          {
            "type": "narration",
            "text": "알고르 펫사는 침식에서 자신을 구해준 귀인들 앞에 깊이 무릎을 꿇어 무례를 사죄했다."
          },
          {
            "type": "dialogue",
            "text": "얄다바오트: “타락하시기 전의 아버지는 어떤 분이셨습니까?”"
          },
          {
            "type": "narration",
            "text": "펫사는 바란사가가 누구보다 삼천의 질서와 인륜을 사랑하고 고독하게 무게를 짊어진 왕이었다고 전했다."
          },
          {
            "type": "heading",
            "text": "4. 남겨진 인연과 국고 개방"
          },
          {
            "type": "narration",
            "text": "펫사는 수속 원소의 원념색을 불꽃에 담아 영혼과 궁합이 좋은 자신의 힘 「청염(靑炎)」을 추후 전수하겠다고 약속했다. 이어 갑골왕의 서거를 전하러 해골마를 타고 백궁을 향해 떠났다."
          },
          {
            "type": "narration",
            "text": "텅 빈 알현실에 남은 영면기사는 일행에게 묵례한 뒤 갑골옥좌 뒤편에 봉인된 카르빈 회랑금고의 무거운 석문을 열었다."
          },
          {
            "type": "heading",
            "text": "세션 종료 시점 상태 요약"
          },
          {
            "type": "result",
            "text": "서부 카르빈 성채의 카르빈 회랑금고(국고) 입구에서 아이템 분배를 앞두고 있다."
          },
          {
            "type": "narration",
            "text": "신규 전수 가능 능력 — 알고르 펫사의 「청염(靑炎)」."
          },
          {
            "type": "narration",
            "text": "핵심 단서 — 삼천 내부에서 침식의 씨앗을 뿌리는 ‘종막’을 추적한다. 백익의 금창을 지닌 상왕과 실마리를 보유한 것으로 추정되는 뇌신 아쿠사베는 신뢰할 수 있다."          },
          {
            "type": "loot",
            "text": "출석 보상 — 필립스, 얄다바오트, 아스란, 라파엘라에게 각 30실링 지급. 추가 지급 — 라피스, 주빈, 렌 카쿠라, 클로비스, 블뢰사르, 이미스에게 각 30실링 지급."
          }
        ]
      },
      {
        "id": "act-1-chapter-2-gandar-red-lightning",
        "category": "main",
        "act": "1막 흩어지는 별들",
        "actComplete": true,
        "chapterNumber": 2,
        "chapter": "제1막 2장",
        "date": "여신력 1788년 1월 5일",
        "session": "간다르의 붉은 벼락",
        "participants": [
          "아스란",
          "라파엘라",
          "이미스",
          "클로비스 (전투 중 이탈)",
          "라피스",
          "얄타퀴드(얄다바오트, 화산에서 합류)"
        ],
        "cast": [
          "비파꾼 문지기들",
          "호권(보좌)",
          "오토파츠 호령무인(오토매틱)",
          "뇌신 쿠지야 아쿠사베",
          "텐파오니(붉은 오니)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 남부 제4번대 간다르, 뇌옥(雷獄) 정문 → 서쪽 화산 내부"
          },
          {
            "type": "heading",
            "text": "1. 간다르 뇌옥 성문 앞 — 천사의 노래"
          },
          {
            "type": "narration",
            "text": "붉은 벼락이 내려치고 벚꽃잎이 잿가루로 타오르는 정문 앞에서 삿갓을 쓴 비파꾼들이 일행을 막았다. 그들은 이미스의 노래에 이어 라파엘라의 ‘천사의 노래’를 듣고 싶다고 요청했다."
          },
          {
            "type": "result",
            "text": "천사의 노래 판정 대성공. 라파엘라의 첫 소절에 전장의 굉음과 열기가 멀어졌다. 비파꾼들은 천상의 목소리에 넋을 잃었고, 굳게 닫혔던 뇌옥의 철문이 스스로 활짝 열렸다."
          },
          {
            "type": "heading",
            "text": "2. 뇌옥 내부 — 호권과 오토매틱 호령무인"
          },
          {
            "type": "narration",
            "text": "어두운 복도에서 오토파츠를 찬 호령무인들이 한 치의 오차도 없이 행군해 일행 앞에 멈췄다. 황색 재킷에 흐린 눈의 호권은 라파엘라의 백궁 패를 확인했다. 처음에는 일행을 ‘부랑자’라 부르며 경계했으나, 라피스의 태도에 마음을 누그러뜨리고 무거운 피로감을 드러냈다."
          },
          {
            "type": "dialogue",
            "text": "“그렇습니다. 저는 뇌신님의 분부를 받아 뇌옥을 지키고 있습니다…… 오토마틱들을 대동하지요…… 길을 안내할 겁니다. 부디…… 이 간다르의 침식을…… 제어해 주소서.”"
          },
          {
            "type": "narration",
            "text": "호권의 안내와 오토매틱의 호위를 받아 서쪽 화산 초입에 도착했다."
          },
          {
            "type": "heading",
            "text": "3. 서쪽 화산 내부 — 뇌신 쿠지야 아쿠사베와 얄다바오트의 합류"
          },
          {
            "type": "narration",
            "text": "검은 암반을 타고 흐르는 전류에 일행의 다리가 떨렸다. 마그마와 뇌전이 뒤엉킨 공동에는 미동도 없는 거대한 붉은 도깨비 텐파오니와, 선글라스와 풍도복 차림으로 명상하던 뇌신 쿠지야 아쿠사베가 있었다. 그곳에서 얄타퀴드(얄다바오트)가 합류했다."
          },
          {
            "type": "dialogue",
            "text": "“이짝이 뇌신이 아니고서야 이 우레를 감당할 수가 있을까구마이?”"
          },
          {
            "type": "narration",
            "text": "갑골왕의 전언을 지닌 귀인임을 확인한 아쿠사베는 자리에서 일어나 침식악귀 토벌을 부탁했다."
          },
          {
            "type": "dialogue",
            "text": "“그라믄 빨리 해치워 버려 달라구마이! 이 침식악귀들을 퇴치할 수 있는 긴…… 귀한 혼을 지닌 자들 뿐이랑께에!”"
          },
          {
            "type": "heading",
            "text": "4. 보스 전투 — 텐파오니(붉은 오니) 토벌"
          },
          {
            "type": "combat",
            "text": "뇌신의 억제가 풀리자 텐파오니(HP 180 / ATK 16 / AGI 4)가 우레 같은 분노를 토하며 깨어났다. 공방이 이어지던 중 클로비스가 전장에서 이탈했다."
          },
          {
            "type": "combat",
            "text": "폭주한 붉은 류가 아스란의 콧속에 침투한 듯했으나 착각이었다. 전류는 텐파오니 자신의 비강으로 전이됐고, 오니는 얼굴을 감싸 쥔 채 방어 태세가 무너졌다."
          },
          {
            "type": "combat",
            "text": "인대가 잘려 검은 암반에 쓰러진 텐파오니의 첫 붉은 벼락은 바닥에 빗나갔다. 두 번째 벼락을 쥐어짜려는 찰나, 이미스가 자세를 낮추고 마력을 응축했다."
          },
          {
            "type": "dialogue",
            "text": "“자아, 다시 한번 베어 내 주마.”"
          },
          {
            "type": "result",
            "text": "「풍검류 4형 · 참풍발도」가 화산을 가르며, 벼락이 떨어지기 직전 텐파오니의 상체를 양단했다."
          },
          {
            "type": "heading",
            "text": "5. 시체 수습 및 전리품 정산"
          },
          {
            "type": "narration",
            "text": "폭주한 전류와 붉은 벼락이 잦아든 뒤 일행은 텐파오니의 사체를 수습했다."
          },
          {
            "type": "loot",
            "text": "라피스(행운 5) — 텐파오니의 부러진 적각(赤角) [희귀 / 재료·장비], 그을린 우레의 핵 [희귀 / 소모품]."
          },
          {
            "type": "loot",
            "text": "얄다바오트·얄타퀴드(행운 3) — 서사침식의 붉은 재 [일반 / 재료·단서]."
          },
          {
            "type": "loot",
            "text": "이미스(행운 2) — 타다 남은 금쇄봉 파편 [일반 / 재료]."
          },
          {
            "type": "narration",
            "text": "라파엘라 — 최초 수습 때는 대기 중이었다."
          },
          {
            "type": "loot",
            "text": "최종 전리품 분배 — 얄다바오트: 부러진 적각, 적안의 구슬 / 아스란: 그을린 우레의 핵, 호피 전대 / 이미스: 서사침식의 붉은 재, 그을린 양피지, 40실링 (기존 금쇄봉 파편 보유) / 라피스: 금쇄봉, 용암 귀갑편 / 클로비스: 비강석 4개 / 라파엘라: 오니의 인대, 잿빛 벚꽃 벼락깃, 불씨 부싯돌."
          },
          {
            "type": "closing",
            "text": "아쿠사베는 일행에게 감사를 표하고 갑골왕의 유언과 ‘종막’ 이야기를 시작하자고 했다. (제1막 2장 완료)"
          }
        ]
      },
      {
        "id": "act-1-chapter-3-thunder-god-talk",
        "category": "main",
        "act": "1막 흩어지는 별들",
        "actComplete": true,
        "chapterNumber": 3,
        "chapter": "제1막 3장",
        "session": "뇌신대담",
        "date": "여신력 1788년 1월 7일",
        "participants": [
          "아스란",
          "라파엘라",
          "이미스",
          "라피스",
          "얄다바오트",
          "주빈"
        ],
        "cast": [
          "뇌신 쿠지야 아쿠사베",
          "호권",
          "오토매틱 호령무인들",
          "풀쉬메트",
          "엔젤릭버스터 수호자들"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 장소 — 4번대 간다르 뇌옥 협전실 → 제1번대 참백궁 (상왕 법도 · 상왕 알현실 · 부관 잡무실 창고)"
          },
          {
            "type": "heading",
            "text": "1. 간다르 뇌옥 내부 협전 — 보상과 보증서"
          },
          {
            "type": "narration",
            "text": "서쪽 화산에서 텐파오니를 토벌한 일행이 4번대 간다르 뇌옥 내부의 협전 탁자에서 눈을 떴다. 뇌신 쿠지야 아쿠사베, 보좌 호권, 오토매틱 호령무인들이 귀인들을 맞이했다."
          },
          {
            "type": "result",
            "text": "석 달간 이어진 침식으로 간다르의 곳간이 모두 타 공식 물자 지원은 불가능했다. 쿠지야는 화산 전리품의 귀속을 인정하고, 뇌신의 이름값과 번개 인장이 담긴 4번대 보증서를 발급했다."
          },
          {
            "type": "narration",
            "text": "연구 자료를 처소로 보내 달라는 요청에 쿠지야는 호권을 통해 침식룡 구축전과 서사침식 관측 자료를 추후 송부하겠다고 약속했다."
          },
          {
            "type": "heading",
            "text": "2. 드러난 진실 — 침식룡 구축전과 ‘종막’"
          },
          {
            "type": "narration",
            "text": "겟쇼우에게 강탈당한 애검 아카샤를 온건하게 회수하려면 암행패나 4번대 보증서로 거래의 물꼬를 트거나, 마허라 부관 샹그리아에게 접촉하라고 쿠지야는 조언했다."
          },
          {
            "type": "narration",
            "text": "시호인 선대 당주 호인 아오토라는 쿠지야의 오랜 벗이었다. 석 달 전 침식룡 구축전에서 오이란토 쿠즈란과 함께 중태에 빠져 서거했다."
          },
          {
            "type": "narration",
            "text": "침식룡 구축전은 당시 삼천세계에 없던 갑골왕을 제외한 7개 번대의 합동 작전이었다. 팔부신군의 영력이 침식룡에게 통하지 않아 상왕이 무리하게 결계를 발동했고, 그 과정에서 아오토라와 쿠즈란이 희생됐다. 침식룡은 북부 흑왕성도에 가까스로 잠들어 있으며, 귀인들의 현재 마력으로 당장 토벌하기는 어렵다고 쿠지야는 평가했다."
          },
          {
            "type": "narration",
            "text": "쿠지야는 ‘종막’이 삼천세계의 이야기를 억지로 뒤틀어 마침표를 찍으려는 거대한 서사침식의 끝, 곧 ‘닫힌 결말’일 가능성이 높다고 추론했다."
          },
          {
            "type": "narration",
            "text": "생명력이 높은 소재로는 가루다 공중성채의 백록 기운이 깃든 물건과 참백궁 영목의 천상의 이슬젖이 거론됐다. 쿠지야는 2번대 나가 본장, 3번대 흑왕성도, 5번대 나락의 눈, 6번대 가루다 공중성채, 8번대 마허라 성채 등을 순회하며 정보를 모으고 힘을 키우라고 당부했다."
          },
          {
            "type": "heading",
            "text": "3. 백궁 송환과 텅 빈 옥좌"
          },
          {
            "type": "narration",
            "text": "뇌옥을 나온 일행은 아스란이 『금제의 묵시록』으로 연 백색 관문을 통해 참백궁 인근으로 돌아왔다. 엔젤릭버스터들의 환대를 받으며 상왕 법도를 거쳐 알현실에 들어섰으나 순백의 옥좌는 텅 비어 있었다."
          },
          {
            "type": "narration",
            "text": "엔젤릭버스터들을 대동한 풀쉬메트는 상왕 파르바티 살사가 급한 용무로 가루다 공중성채로 떠났다고 알렸다. 추가 금전·장비 지원 여력이 없다는 답을 들은 일행은 풀쉬메트의 귀띔에 따라 부관 잡무실 안쪽 창고의 미정산 물품을 조사했다."
          },
          {
            "type": "heading",
            "text": "4. 부관 잡무실 창고 조사 및 아이템 분배"
          },
          {
            "type": "loot",
            "text": "🪻 클로비스 — 빛바랜 백은 브로치\n🪽 라파엘라 — 수호자의 낡은 망토\n🍩 주빈 — 봉인석 반지\n🔨 아스란 — 백옥(白玉) 마력 수첩, 연막 향로\n🩸 얄다바오트 — 실타래와 바늘, 불길한 궤짝 [🌀]\n🌪️ 이미스 — 금빛 구형 통행패\n🔥 필립스 — 응고된 잔유(殘油) 병 (사라짐 → 필립스)\n🦅 라피스 — 불길한 궤짝 [🌀]"
          },
          {
            "type": "heading",
            "text": "현재 상태 요약"
          },
          {
            "type": "result",
            "text": "현재 위치 — 제1번대 참백궁, 부관 잡무실 창고."
          },
          {
            "type": "narration",
            "text": "보유 단서 및 약속 — 4번대 보증서 발급 완료. 침식룡 구축전과 서사침식 연구 자료는 추후 처소로 송부 예정."
          },
          {
            "type": "result",
            "text": "다음 과제 — 상왕이 머무는 6번대 가루다 공중성채를 뒤따를지 결정하고, 각 번대(2·3·5·6·8번대)를 순회하며 전력을 강화한다."
          }
        ]
      },
      {
        "id": "act-1-chapter-4-white-dial",
        "category": "main",
        "act": "1막 흩어지는 별들",
        "actComplete": true,
        "chapterNumber": 4,
        "chapter": "제1막 4장",
        "session": "백색 다이얼",
        "date": "여신력 1788년 1월 10일",
        "participants": [
          "아스란",
          "주빈",
          "블뢰사르",
          "라파엘라",
          "클로비스",
          "이미스",
          "얄타퀴드",
          "라피스"
        ],
        "cast": [
          "렌 카쿠라 (조우)",
          "상왕 파르바티 살사",
          "쿠링 쿠르르",
          "오펠 사사라키",
          "치히로",
          "메리"
        ],
        "lines": [
          {
            "type": "heading",
            "text": "1. 백궁 지하실 — 하얀 물욕조와 금단의 생명"
          },
          {
            "type": "narration",
            "text": "축축한 냉기가 내려앉은 백궁 뒤편의 작은 지하실. 희미한 어둠 한가운데, 창백하게 빛나는 하얀 물욕조 위로 잔잔한 파문이 일고 있었다. 그 수면 아래에는 사지가 절단된 채 미동도 없이 잠들어 있던 작은 호문쿨루스 소녀, 메리가 몸을 둥글게 말고 누워 있었다."
          },
          {
            "type": "narration",
            "text": "돌바닥 위에서 거친 숨을 고르며 눈을 뜬 블뢰사르 프로스트는 떨리는 손으로 욕조를 향해 한 걸음, 또 한 걸음 다가섰다. 차가운 물속으로 손을 넣어 젖은 이마를 어루만지자, 사파이어빛 눈동자에서 흘러내린 눈물 한 방울이 수면 위로 떨어졌다. 그 순간 굳게 감겨 있던 메리의 속눈썹이 파르르 떨리더니, 촛불마저 꺼진 듯 처연하고 텅 빈 눈으로 욕조 바닥만을 응시하며 끊어질 듯 가느다란 목소리를 흘렸다."
          },
          {
            "type": "dialogue",
            "text": "\"……다…… 스…… 케…… 테…… 오…… 토…… 상……\""
          },
          {
            "type": "narration",
            "text": "블뢰사르는 제 손톱 끝에서 피가 배어 나올 만큼 입술을 깨물며 절규했으나, 물속에서 빛의 실이 꿈틀거릴수록 아이의 얕은 숨결은 오히려 조금씩 느려지고 있었다."
          },
          {
            "type": "narration",
            "text": "그 참담한 정적을 가르고, 등 뒤의 돌계단 쪽에서 나직한 발소리와 함께 주빈이 모습을 드러냈다. 어깨 위에서 작은 검버섯 주령이 불안한 듯 미세하게 몸을 떠는 가운데, 주빈은 욕조 속의 메리와 블뢰사르의 굳은 등줄기를 조용히 응시했다."
          },
          {
            "type": "dialogue",
            "text": "\"……무거운 밤이네요, 블뢰사르 님.\""
          },
          {
            "type": "narration",
            "text": "바로 그때, 닫힌 잠금쇠 너머 문밖의 어둠 속에서 천왕의 능청스러운 기척이 스며들었고, 이내 주황색 털의 수인 검객 치히로가 어색하게 뒷머리를 긁적이며 끼어들었다. \"치, 치료? 봐 봐, 내 이명 알잖아? 신의 손—치히로!\"라며 허세를 부렸지만, 욕조 안의 뽀얀 액체가 거무죽죽하게 탁해진 채 옅은 잔물결을 일으키고 있었고, 주빈의 후각이 포착한 '이 삼천세계에 존재하지 않는 냄새'라는 위화감은 쉽게 가시지 않았다."
          },
          {
            "type": "narration",
            "text": "이윽고 세간(世間)의 윤곽이 사방에서 서서히 조여들며 좁아지더니, 지하실의 축축한 돌벽도, 문밖의 오르간 선율도 모두 먹먹한 어둠 속으로 삼켜져 버렸다."
          },
          {
            "type": "heading",
            "text": "2. 백궁 알현실 — 상왕 알현과 사라진 금창쇄옥"
          },
          {
            "type": "narration",
            "text": "어둠이 걷히고 침향의 연기가 낮게 가라앉은 광활한 백궁 알현실. 높은 단상 위 옥좌에 기댄 상왕 파르바티 살사가 졸린 듯 무거운 눈꺼풀을 천천히 내리깔았다. 그의 나른하고도 서늘한 시선이 뽀얀 액체에 젖은 메리와 블뢰사르, 그리고 그 곁의 라피스와 일행 위로 느릿하게 떨어졌다."
          },
          {
            "type": "narration",
            "text": "차가운 질타가 백옥 기둥을 타고 무겁게 울리는 가운데, 상왕은 서부의 재앙 그니스(아지랑이 신)의 청염을 깨뜨릴 유일한 열쇠인 금창쇄옥(金槍鎖玉)의 적응 방법을 라피스에게 짧게 일러 주었다. \"억지로 휘두르려 들지 마라. 손목의 힘을 빼고, 네 숨결을 창신의 공명에 맞추어 흘려보내야 한다.\""
          },
          {
            "type": "narration",
            "text": "허나 그 가르침이 채 흩어지기도 전—알현실의 낮은 침향 연기마저 숨을 죽인 듯, 일순간 먹먹한 정적이 내려앉았다."
          },
          {
            "type": "narration",
            "text": "방금 전까지 묵직한 공명을 울리던 금창쇄옥과 함께, 불현듯 모습을 드러낸 연보랏빛 여인 렌 카쿠라가 마치 짙은 안개가 걷히듯 차원의 일그러짐 속으로 흔적도 없이 사라져 버린 것이다. 뒤늦게 빈 허공을 바라본 상왕 파르바티 살사의 나른하던 눈동자는 완전히 벙찐 기색으로 굳어 버렸다."
          },
          {
            "type": "dialogue",
            "text": "\"……어? 방금…… 내 금창이……?\""
          },
          {
            "type": "narration",
            "text": "라피스가 흩어지는 차원의 잔향을 놓치지 않고 곧바로 비틀린 술식의 좌표와 마법식을 역산해 내어 푸르른 차원으로 통하는 백색 관문을 열었으나, 관문의 테두리가 완전히 맞물리기도 전에 어디선가 스며든 차가운 간섭이 백색의 경계를 집어삼키며 시린 푸른빛만 흩뿌린 채 사그라들고 말았다."
          },
          {
            "type": "heading",
            "text": "3. 달빛의 소환진과 오펠의 아공간"
          },
          {
            "type": "narration",
            "text": "사그라든 백색 관문의 흔적 위로, 이번에는 알현실 바닥의 백옥 문양을 통째로 뒤덮는 거대한 달빛의 소환진이 선명하게 새겨졌다. 은백색 선과 낯선 룬 문자들이 차갑게 빛나자, 소환진의 중심에서 여유롭고도 나른한 웃음소리가 울려 퍼졌다."
          },
          {
            "type": "dialogue",
            "text": "\"하하하…… 역시 여러분들의 몰입은 대단합니다…… 곁에서 지켜본 저조차 손에 땀을 쥐게 만들었으니 말입니다.\""
          },
          {
            "type": "narration",
            "text": "그 말이 끝나기 무섭게, 주빈의 어깨 위에서 떨고 있던 검버섯 주령 하나가 보이지 않는 힘에 이끌려 소환진의 중심에 모습을 드러낸 주사사(기록자) 오펠의 품으로 빨려 들어갔다. 오펠은 온화한 미소로 블뢰사르의 손에 들린 아이 메리에게 맑고 포근한 치유의 은사를 선사해 얕은 숨결을 고르게 해 준 뒤, 곧 일행을 백옥 알현실이 일그러진 자신만의 아공간으로 끌어당겼다."
          },
          {
            "type": "narration",
            "text": "시린 은빛 안개가 사방의 경계를 지워 내는 가운데, 오펠의 표정에서 여유가 걷히고 진지하고 절박한 기색이 감돌았다."
          },
          {
            "type": "dialogue",
            "text": "\"여러분들은 삼천의 종막을 걷어 내는 여정을 하고 계시지요. 다만, 그 과정에서 조금씩 균열이 일어나고 있다는 얘기입니다. 불편한 얘기이지만…… 그대들의 마스터는 사실 삼천의 종막 따위엔 관심조차 두고 있지 않습니다.\""
          },
          {
            "type": "dialogue",
            "text": "\"조커의 시야 밖에서 이야기할 수 있는 시간은 고작 19분 정도……! 조커는 귀인들에게 일부러 분열을 일으켜 그걸 보고 유희하는 존재란 말입니다. 이렇게 가단 삼천의 종막 전에, 귀인들끼리 손에 피만 묻히게 될 테지요. 그러니 앞으로는 제가 여러분들의 여정을 도우면 어떨까 하는 제안입니다.\""
          },
          {
            "type": "narration",
            "text": "그러나 그 짧은 19분의 밀담 동안에도 균열의 그림자는 일행을 비켜가지 않았다. 연이은 마법 영창과 차원 간섭에 마력을 지나치게 쏟아 낸 아스란이 휘청거리며 내부 마력을 모두 소진해 버렸고, 그의 백색 관문은 차가운 금제의 빛줄기에 휘감겨 하루 동안 봉인되고 말았다. 변경백 이미스가 인내심을 금화로 환산하겠다며 서늘하게 일갈하자 오펠은 진땀을 흘리며 사과했으나, 결국 디컴벨 벤과 아스란의 반대가 확인되자 옅은 아쉬움을 삼키며 물러났다."
          },
          {
            "type": "dialogue",
            "text": "\"반대자가 한 명이라도 있다면, 강행해선 안 되겠지요. 자, 삼천으로 향하는 문입니다…… 그럼 차츰차츰 저도 여러분들을 만나도록 하지요. 달이 좋은 밤이었습니다.\""
          },
          {
            "type": "narration",
            "text": "오펠이 열어 준 차원문을 통과하자, 일행은 다시금 밤바람과 침향의 잔향이 스미는 백궁 앞 삼천의 거리로 되돌아왔다."
          },
          {
            "type": "heading",
            "text": "4. 쿠링 쿠르르와의 대담, 그리고 하얗게 죽어 버린 다이얼"
          },
          {
            "type": "narration",
            "text": "아스란의 마력은 고갈되었고, 금창쇄옥은 사라졌으며, 서부 카르빈의 청염은 여전히 타오르고 있었다. 막막한 거리 위에서 일행이 직설적으로 \"당신, 우리한테 당장 뭔가를 해 줄 수 있는 건 없지?\"라고 묻자, 소통용 다이얼 너머로 스며 나오던 환신 쿠링 쿠르르의 연보랏빛 향취가 씁쓸하게 가라앉았다."
          },
          {
            "type": "dialogue",
            "text": "\"파르티잔…… 그렇다. 이 삼천은 내가 관할하는 차원이 아니다. 내 힘이 직접 닿지 않는 땅에서 해 줄 수 있는 일이란 그저 가호를 내리고, 문턱에 선 죽음에서 구원하며, 짧은 조언을 건네는 정도뿐.\""
          },
          {
            "type": "narration",
            "text": "잠시 고요하던 다이얼이 이내 서늘하고도 맹렬한 진동을 일으키며 아기곰자리의 별빛을 날카롭게 흩뿌렸다. 평소 다정하던 신격의 온기는 온데간데없고, 깊은 경멸과 분노가 서린 호통이 밤공기를 갈랐다."
          },
          {
            "type": "dialogue",
            "text": "\"복왕과 마신이라…… 비괴한 길을 가는 그대와는 할 말이 없군……! 그따위 날붙이를 지킬 힘이 없어 악마와 계약을 맺은 자네와는 말일세!!\""
          },
          {
            "type": "dialogue",
            "text": "\"스스로가 맺은 계약을 무로 돌린다라…… 비차원의 영약을 찢고 내게 오라, 그리 해 주지. 허나 그대가 계약을 취득한 것도 재가 되어 사라질 터…… 그럼에도 응하겠나? 복왕의 하수인?\""
          },
          {
            "type": "narration",
            "text": "그 매서운 판결이 떨어진 찰나—연보랏빛 안개를 머금고 떨리던 이미스의 다이얼이 찰나의 파열음도 없이 새하얗게 바래 버렸다. 이제 다이얼 너머로는 환신의 목소리도, 아련한 공명도 더 이상 들려오지 않았다."
          },
          {
            "type": "heading",
            "text": "5. 깊어지는 균열과 절망, 그리고 검은 마차의 당도"
          },
          {
            "type": "narration",
            "text": "백궁 앞 삼천의 거리 위로 숨이 턱 막힐 만큼 싸늘하고 먹먹한 적막이 내려앉았다."
          },
          {
            "type": "dialogue",
            "text": "\"그렇다면 금창이 아니더라도, 그니스를 막을 수 있는 방법을 알려 줄 수 있나.\""
          },
          {
            "type": "narration",
            "text": "이미스의 절박한 물음에 돌아온 것은 허공에 맴도는 조커의 기괴하고도 무심한 침묵(\"…….\")뿐이었다. 믿었던 필립스와 렌 카쿠라는 이미 일행의 등을 돌리고 사라졌고, 상왕의 금창쇄옥마저 증발해 버렸다. 곁에 서 있던 얄타퀴드마저 악마와의 계약에 발목을 잡힌 채 \"하아…… 다들 이제부터, 나를 멀리하도록.\"이라며 참담한 체념 속에 스스로 거리를 두려 하고 있었다."
          },
          {
            "type": "dialogue",
            "text": "\"……젠장할.\""
          },
          {
            "type": "narration",
            "text": "분노와 무력감을 이기지 못한 이미스가 새하얗게 죽어 버린 다이얼을 거칠게 바닥으로 내려찍었다. 둔탁한 파열음이 백옥 거리를 때렸으나 누구도 답하지 않았고, 지친 아스란의 \"여기에 대고 개인적인 질문을 왜 한 겁니까?\"라는 날카로운 원망만이 차가운 밤바람 속으로 갈라졌다. 오펠이 경고했던 균열은 이미 돌이킬 수 없을 만큼 깊게 벌어져, 일행의 발밑으로 출구 없는 짙은 절망의 그림자가 소리 없이 내려앉았다."
          },
          {
            "type": "narration",
            "text": "바로 그때였다."
          },
          {
            "type": "narration",
            "text": "다그닥, 다그닥, 다그닥—!"
          },
          {
            "type": "narration",
            "text": "백궁 앞 삼천의 거리를 짓누르던 숨 막히는 절망의 정적을 깨뜨리며, 어둠이 깔린 멀리서부터 묵직하고 규칙적인 말발굽 소리가 밤공기를 가르며 울려 퍼졌다. 침향의 잔향과 서늘한 밤안개 사이로, 칠흑 같은 어둠을 그대로 빚어 놓은 듯한 검은 말들이 이끄는 마차들의 윤곽이 하나둘씩 선명하게 드러났다. 등불조차 없이 어둠을 가르고 다가오는 그 기묘한 행렬이 속도를 늦추며, 절망에 잠긴 일행의 눈앞으로 마침내 당도했다."
          }
        ]
      },
      {
        "id": "act-1-chapter-5-abyss-banquet",
        "category": "main",
        "act": "1막 흩어지는 별들",
        "actComplete": true,
        "chapterNumber": 5,
        "chapter": "제1막 5장",
        "session": "나락의 만찬",
        "date": "여신력 1788년 1월 12일",
        "participants": [
          "주빈",
          "이미스",
          "클로비스",
          "얄타퀴드",
          "라파엘라",
          "블뢰사르",
          "라피스",
          "아스란",
          "필립스",
          "베아트리체",
          "렌 카쿠라",
          "라그니스"
        ],
        "cast": [
          "명왕 슈가 요시히로",
          "슈나이더 슬렉",
          "라크네시온"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "배경 — 제5번대 아수라(나락의 눈), 합찬전, 나락의 지하 동굴, 아수라 별채"
          },
          {
            "type": "heading",
            "text": "1. 검은 마차와 합찬전의 만찬"
          },
          {
            "type": "narration",
            "text": "칠흑 같은 어둠을 가르고 도착한 검은 마차에 올라탄 귀인 일행은, 마침내 제5번대 아수라의 중심인 나락의 눈에 당도한다."
          },
          {
            "type": "narration",
            "text": "집사 슈나이더 슬렉의 정중한 안내를 받아 들어선 합찬전에서, 일행은 명왕 슈가 요시히로와 곁의 소악마 라크네시온을 마주한다. 명왕은 귀인들을 반갑게 맞이하며 거무튀튀한 만찬을 대접했고, 5번대 지하에 도사린 침식악귀 ‘키드내퍼’의 토벌을 의뢰한다."
          },
          {
            "type": "heading",
            "text": "2. 나락의 지하: 침식악귀 ‘키드내퍼’ 토벌"
          },
          {
            "type": "narration",
            "text": "슈나이더 슬렉의 전이진을 통해 보라색으로 맥동하는 지하 동굴로 내려간 일행은, 썩은 슈겐의 장식들 사이에서 개걸스럽게 웃어 대는 키드내퍼와 조우한다."
          },
          {
            "type": "combat",
            "text": "결정적 일격: 아스란이 자신의 모든 마력을 쏟아부어 ‘붉은 류(流)’를 키드내퍼의 눈에 폭발시키며 녀석을 실명시키고 기세를 꺾었다."
          },
          {
            "type": "combat",
            "text": "폭주와 처형: 시야를 잃은 키드내퍼가 「침식의 징표」를 발동하고 모든 마력을 전소하며 무차별 난타를 퍼부었으나, 아카샤의 냉혹한 선고와 함께 얄타퀴드가 녀석의 목을 거칠게 뜯어내며 보랏빛 피 분수와 함께 토벌에 성공한다."
          },
          {
            "type": "result",
            "text": "귀환과 정산: 합찬전으로 복귀한 일행은 흡족해하는 명왕 요시히로로부터 자신의 펜던트를 포함한 총 21가지의 전리품과 보수를 수여받는다. 명왕은 “침식룡의 둥지는 흑왕성도 아래에 있으나 그니스와 코사키는 알지 못한다”고 답했으며, 인륜(명부)과 갑골왕 바란사가에 대한 단서를 전한 뒤 능이도사를 찾으려면 ‘나가의 숲’으로 가 보라고 조언한다."
          },
          {
            "type": "heading",
            "text": "3. 별들의 분쟁: 조우, 배신, 그리고 라그니스의 최후"
          },
          {
            "type": "narration",
            "text": "합찬전에서 전리품을 나누던 바로 그 순간, ‘나락의 눈’ 외벽 너머에서 부스럭거리는 기척과 함께 알 수 없는 귀한 기운이 흘러들어온다. 뒤이어 모습을 드러낸 것은 다름 아닌 베아트리체와 라그니스 일행이었다."
          },
          {
            "type": "narration",
            "text": "서로의 인연과 목적이 엇갈리는 가운데, 같은 시대에 떨어진 귀인들 사이의 정면 충돌이 합찬전을 아수라장으로 뒤덮는다."
          },
          {
            "type": "combat",
            "text": "잔혹한 결말: 혼전이 극에 달한 찰나, 얄타퀴드와 필립스가 합세하여 결정타를 날렸고, 결국 라그니스의 심장을 꺼내어 바치며 그를 완전히 소멸시킨다."
          },
          {
            "type": "result",
            "text": "진영의 재편: 주군이자 중심이었던 라그니스가 소멸한 뒤, 베아트리체, 렌 카쿠라, 필립스는 다시 귀인 일행의 동료로 합류한다."
          },
          {
            "type": "heading",
            "text": "4. 균열과 이탈, 그리고 새로운 거점"
          },
          {
            "type": "narration",
            "text": "피로 얼룩진 배신과 잔혹한 결말이 남긴 상흔은 컸다. 이 일련의 사태에 깊은 환멸을 느낀 라피스와 아스란은 결국 일행에게 등을 돌린 채 합찬전을 떠나가고 만다."
          },
          {
            "type": "narration",
            "text": "폭풍 같았던 충돌이 잦아든 뒤, 흩어지고 다시 뭉친 귀인들은 아수라 별채를 새로운 거점으로 삼으며 피로 물든 제1막의 막을 내린다."
          },
          {
            "type": "dialogue",
            "text": "슈나이더 슬렉: “🎼 이 별채에서 여러분들을 극진히 모시겠습니다. 필요한 서적이나 다과, 혹은 휴식에 불편하신 점이 있다면 언제든 저나 이곳의 시종들을 불러 주십시오.”"
          },
          {
            "type": "closing",
            "text": "제1막 「흩어지는 별들」 종료"
          }
        ]
      },
      {
        "id": "act-2-chapter-0-three-spirits",
        "category": "main",
        "act": "2막 주인 잃은 참백궁",
        "chapterNumber": 0,
        "chapter": "제2막 0장",
        "session": "나가숲의 세 영수",
        "date": "여신력 1788년 1월 14일",
        "participants": [
          "얄다바오트",
          "주빈",
          "이미스",
          "필립스",
          "베아트리체",
          "라파엘라",
          "클로비스"
        ],
        "cast": [
          "슈나이더 슬렉",
          "나가 뱃사공",
          "능이도사",
          "겟쇼우(소환)",
          "메피스타(소환)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "아수라 별채에서 나가의 숲 심층부까지 — 여정의 시작과 세 영수의 시련"
          },
          {
            "type": "narration",
            "text": "장소 — 나락의 눈(제5번대 아수라 별채) → 나가의 강변(뱃사공 나루) → 동부 뱀성 내부 → 나가의 숲 심층부(능이도사의 공터 및 오두막 앞)"
          },
          {
            "type": "heading",
            "text": "0. 아수라 별채의 정비와 나가 뱃사공과의 조우"
          },
          {
            "type": "narration",
            "text": "합찬전의 핏빛 충돌이 잦아든 뒤, 명왕 슈가 요시히로의 배려로 제5번대 아수라의 별채를 새로운 공동 거점으로 삼게 된 일행은 집사장 슈나이더 슬렉과 마족 메이드들의 극진한 시중 속에서 잠시나마 숨을 골랐다. 수많은 고서와 정갈한 다과가 놓인 고풍스러운 안식처에서 상처와 장비를 추스른 귀인들은, 곧 침식룡을 억제하고 종막을 거두기 위한 다음 행보로 여신의 전언이 가리킨 은인—‘능이도사’를 찾아 나서기로 뜻을 모았다."
          },
          {
            "type": "narration",
            "text": "별채를 나서 짙은 물안개가 피어오르는 나가의 강변 나루터에 당도한 일행은, 홀로 배를 저어 안개 너머를 오가는 기묘한 나가 뱃사공과 마주했다. 뱃사공의 서늘한 시선과 기이한 뱃길의 안내를 받아 안개 낀 강을 건넌 일행은, 비릿한 비늘 내음과 음산한 영기가 감도는 동부 뱀성의 영역으로 발을 들였고, 그곳을 가로막던 거대한 괴이 요코즈나를 토벌·갈무리한 끝에 마침내 능이도사의 거처가 자리한 나가의 숲 심층부에 도달했다."
          },
          {
            "type": "heading",
            "text": "1. 세 영수의 합공과 절체절명의 위기"
          },
          {
            "type": "narration",
            "text": "요코즈나를 토벌하고 갈무리한 뒤 숲 심층부 공터에 당도한 일행은, 능이도사의 오랜 벗들인 세 영수(무영학 · 고목거북 · 연수식인꽃)와 맞닥뜨렸다."
          },
          {
            "type": "combat",
            "text": "무영학의 도술: 그림자와 거리감을 지우는 「무영의 장막」과 영기 깃털 「백우풍」으로 시야를 교란함."
          },
          {
            "type": "combat",
            "text": "고목거북의 「단단해지기」 & 연수식인꽃의 「왕 삼키기」: 고목거북이 철벽 방벽을 세워 아군의 모든 공격을 막아 내는 사이, 연수식인꽃이 독기 덩굴과 거대한 흡인력으로 공세를 퍼부음."
          },
          {
            "type": "combat",
            "text": "얼음벽 붕괴: 베아트리체가 간신히 세운 얼음벽이 깨지며, 필립스와 주빈이 연수식인꽃의 입안으로 삼켜지는 처절한 위기에 몰림. 능이도사는 \"귀한 혼들이라고 만능은 아닌가 보오\"라며 관망함."
          },
          {
            "type": "heading",
            "text": "2. 영수들의 희생과 버섯화, 그리고 「빙안」의 반격"
          },
          {
            "type": "narration",
            "text": "위기 속에서 영수들은 서로를 위해 기꺼이 스러지며 연수식인꽃을 극한으로 강화시켰다."
          },
          {
            "type": "combat",
            "text": "무영학 & 고목거북의 소멸: 무영학은 「하늘날기」로 연수식인꽃에 날아들어 정기를 모두 채워 준 뒤 스스로 소멸했고, 등껍질이 깨져 방어력이 0이 된 고목거북 역시 남은 정기를 모두 넘겨주고 사그라들었다."
          },
          {
            "type": "combat",
            "text": "연수식인꽃(버섯화)과 클로비스 피격: 두 영수의 정기를 흡수해 거대한 버섯 형상으로 뒤틀린 연수식인꽃이 다시 아가리를 벌려 클로비스마저 집어삼킴."
          },
          {
            "type": "combat",
            "text": "베아트리체의 「빙안(氷眼)」 발동: \"그것들 사이비에 양아치긴 해도 일단 동료거든? 뱉어내.\" 베아트리체의 빙속성 패시브가 발동하며 버섯화된 연수식인꽃에게 동상(凍傷)을 부여하고 카운터 태세를 갖춤."
          },
          {
            "type": "heading",
            "text": "3. 여의주의 일격과 동료 구출"
          },
          {
            "type": "combat",
            "text": "연수식인꽃 완전 토벌: \"여의주여, 내게 동료를 구할 힘을 빌려줘라.\" 여의주의 빛을 머금고 고속으로 쇄도한 연속 참격이 얼어붙은 연수식인꽃을 산산이 베어 냈고, 거대한 얼음 꽃은 눈꽃으로 산화하며 흩날렸다."
          },
          {
            "type": "result",
            "text": "전원 구출 완료: 삼켜졌던 필립스, 주빈, 클로비스가 눈꽃 속에서 무사히 탈출하며 영수전은 귀인 일행의 승리로 끝맺음됨."
          },
          {
            "type": "heading",
            "text": "4. 능이도사의 영술과 충격적인 재회"
          },
          {
            "type": "narration",
            "text": "전투를 마친 능이도사는 일행이 영수들의 쉼터에 발을 들여 생긴 오해를 풀며, 영수들을 길들인 것이 아니라 \"자연을 벗 삼고 안분을 나누니 친해진 것\"이라 설명했다. 이어 자신이 다루는 것은 주술이 아닌 영술(靈術)이라며 주문을 외웠다."
          },
          {
            "type": "narration",
            "text": "이내 능이도사는 필립스의 염원을 묻고, 그에 관련한 주문을 빔."
          },
          {
            "type": "narration",
            "text": "푸르른 소환진 현현: 필립스의 등 뒤에 거대한 푸른 소환진이 열리며 두 개의 음영이 모습을 드러냈다."
          },
          {
            "type": "result",
            "text": "겟쇼우: 과거 일행과 지독한 마찰을 빚고 엇갈린 칼날을 겨누었던 백면의 자객."
          },
          {
            "type": "result",
            "text": "메피스타: 사라진 줄로만 알았던 필립스의 마도의 반려. 그러나 그녀는 ‘피니티(아이)’에 대한 기억만 남은 채 다른 모든 기억을 잃은 상태였다."
          },
          {
            "type": "narration",
            "text": "능이도사는 \"일단 저 영수들의 부산물도 있을 텐데, 오두막으로 들어와 추위를 녹이는 게 어떤가?\"라며 일행을 안으로 안내함."
          },
          {
            "type": "heading",
            "text": "제2막 0장 정산 요약"
          },
          {
            "type": "result",
            "text": "이동 경로: 제5번대 아수라 별채(정비·출발) → 나가의 강변(나가 뱃사공 조우·도강) → 동부 뱀성(요코즈나 토벌) → 나가의 숲 심층부(세 영수전)"
          },
          {
            "type": "result",
            "text": "토벌 대상: 요코즈나, 무영학(소멸), 고목거북(소멸), 연수식인꽃(버섯화 · 산화)"
          },
          {
            "type": "result",
            "text": "전투 성과: 베아트리체 「빙안」으로 동상 부여 후, 여의주의 힘 + 고속 연속 베기로 완전 토벌 및 필립스 · 주빈 · 클로비스 구출 완료"
          },
          {
            "type": "result",
            "text": "조우 및 합류: 나가 뱃사공 안내 완료 / 능이도사의 영술로 겟쇼우, 메피스타(기억 상실 · ‘피니티’만 기억) 현현"
          },
          {
            "type": "result",
            "text": "정식 동료 합류: 겟쇼우, 메피스타"
          }
        ]
      },
      {
        "id": "act-2-chapter-1-root-memories",
        "category": "main",
        "session": "뿌리의 추억",
        "date": "여신력 1788년 1월 16일",
        "participants": [
          "주빈",
          "필립스",
          "얄타",
          "베아트리체",
          "라파엘라",
          "이미스",
          "겟쇼우",
          "메피스타 (기억 상실)",
          "블뢰사르 프로스트 (예티)"
        ],
        "cast": [
          "능이도사 (부재중)",
          "호인 레이바라 (제8번대 마허라 당주)",
          "샹그리아 사사라키 (부관)"
        ],
        "act": "2막 주인 잃은 참백궁",
        "chapterNumber": 1,
        "chapter": "제2막 1장",
        "lines": [
          {
            "type": "heading",
            "text": "1. 나기의 숲 오두막과 버섯무침"
          },
          {
            "type": "narration",
            "text": "여정의 시작: 클로비스의 빈자리를 느끼며 오두막에서 깨어난다. 그러나 오두막의 주인인 능이도사는 이미 떠난 뒤였다."
          },
          {
            "type": "narration",
            "text": "만찬과 단서: 일행은 빈 오두막에 남겨진 버섯무침을 함께 나누어 먹으며 기력을 추슬렀다. 이 자리에서 챙긴 능이버섯과 잔향은 이후 동부 마허라 성채의 금지된 식신을 깨우는 매개체가 되었다."
          },
          {
            "type": "narration",
            "text": "전이: 오두막 조사를 마친 일행은 주빈이 그린 불안정한 마호진을 통해 동부 마허라 성채로 이동했다."
          },
          {
            "type": "heading",
            "text": "2. 봉인된 계단과 마법진 개방"
          },
          {
            "type": "narration",
            "text": "돌파: 주빈이 예전에 부관 샹그리아 사사라키와 들어갔던 집무실 아래 지하실로 향했으나 하부 계단은 굳게 봉인되어 있었다. 블뢰사르 프로스트가 마지막으로 마력을 주입하자 일행 전원의 마력이 공명하며 푸른빛과 백금빛의 거대한 마법진이 개방되었고, 일행은 아스라한 하얀 연기와 포자로 가득한 백색 공간으로 전이되었다."
          },
          {
            "type": "heading",
            "text": "3. 하얀 포자의 공간과 식신 마허라의 부활 시도"
          },
          {
            "type": "narration",
            "text": "조우: 금지된 하얀 뿌리 형상으로 묶여 있던 식신 마허라가 저주받은 음성으로 주빈을 부르며 버섯을 가져왔는지 물었다."
          },
          {
            "type": "narration",
            "text": "흡수와 형상화: 식신의 뿌리가 오두막에서 가져온 능이버섯을 휘감고 귀인들의 혼을 점쳐 보더니, 허공에 연보랏빛 구슬 하나를 형상화해 그것마저 삼키려 들었다."
          },
          {
            "type": "narration",
            "text": "폭주: 능이버섯과 연보랏빛 구슬을 모두 흡수한 식신이 “자, 이제 내가 태어날 수 있어, 주빈……! 이 몸이—!”라며 껍데기를 깨고 본래 모습으로 강림하려 했다."
          },
          {
            "type": "heading",
            "text": "4. 식신 제압 및 드러난 진실"
          },
          {
            "type": "narration",
            "text": "합공: 일행은 즉시 식신의 뿌리를 향해 맹공을 퍼부었다. 겟쇼우와 이미스가 뿌리를 베어 내고, 필립스가 청염으로 소각했으며, 베아트리체와 블뢰사르가 동결시켰다. 뒤이어 블뢰사르가 소환한 그라이엔트 예티가 남은 뿌리 잔해를 전부 파헤쳐 초토화했다."
          },
          {
            "type": "dialogue",
            "text": "『구슬만 있으면...된다... 적어도 지금 그 구슬을 줄지 판단하기 어렵다면. 나중에 다시와도 좋다.......』"
          },
          {
            "type": "dialogue",
            "text": "『허나 이곳에서 내 뿌리들이 절멸한다면.... 이몸 식신 마허라는... 또다시 천년을 기다려야 할테다... 잘 생각해라 잘 판단해라 주빈 그리고 귀인들이여......』"
          },
          {
            "type": "dialogue",
            "text": "『정말로... 이렇게 끝내는 것인가... 새로운 육도...준비해놓았을턴데.....젠장.....할.......』"
          },
          {
            "type": "dialogue",
            "text": "『나를 이리...보낼셈이냐!!!!!! ......』"
          },
          {
            "type": "narration",
            "text": "식신의 절규와 진실: 식신은 공격할 의사가 없다며, 연보랏빛 구슬은 “너희의 혼과 무관하며, 당장 현현하기 위해 필요한 반듯하고 야무진 육(肉)을 대체할 그릇”이라고 주장했다. 구슬을 주기 싫다면 이미스가 든 여의주라도 넘기라고 요구했다."
          },
          {
            "type": "narration",
            "text": "마지막 순간, 자신이 초대 호인 당주와 법신에 의해 천 년 이상 이곳에 갇혀 있었다는 원망을 토로했다."
          },
          {
            "type": "heading",
            "text": "5. 주빈의 선택과 식신의 소멸"
          },
          {
            "type": "narration",
            "text": "최후의 대치: 식신은 마지막 30초 동안 “너의 음성으로 연보랏빛 구슬을 넘긴다고 말하라”며 압박했으나, 필립스가 “소중한 것은 잃기 전에 지켜라”라고 일갈했고 주빈은 끝내 식신을 신용하지 못한 채 쥐고 있던 손을 놓아 버렸다."
          },
          {
            "type": "narration",
            "text": "유물 발견: 식신의 뿌리가 붉은 불꽃에 휩싸여 재로 소멸한 자리 아래에서 새하얀 보옥(제8번대의 보옥)이 모습을 드러냈고, 일행은 연보랏빛 구슬도 온전히 지켜 냈다."
          },
          {
            "type": "heading",
            "text": "6. 호인 레이바라 강림과 아공간 전개, 그리고 암전"
          },
          {
            "type": "narration",
            "text": "대치: 푸른 마법진에서 제8번대 당주 호인 레이바라와 부관 샹그리아 사사라키가 나타났다. 레이바라가 보옥을 내놓으라며 위협하자 블뢰사르가 기운을 무시하고 다가섰고, 필립스는 기억을 잃은 메피스타를 향한 미안함 속에서 청염의 사리단검을 움켜쥐었다. 주빈이 “거래를 하지—.”라고 제안하자 레이바라는 먼저 물리적 피해를 입혀 보라며 도발했다."
          },
          {
            "type": "dialogue",
            "text": "\" 🪼 개전 · 아천세계 · 청합신유발해 靑合神幽渤海 \""
          },
          {
            "type": "narration",
            "text": "아공간 전개: 하얗던 지하 공간이 바닥은 푸른 장미, 하늘은 푸른 달이 떠오른 아공간으로 변화했고, 일행 전원의 이마에 푸른색 인장이 박혀 청염으로 맥동했다."
          },
          {
            "type": "narration",
            "text": "돌발 사태와 암전: 그 일촉즉발의 순간 주빈이 바닥의 새하얀 보옥을 꿀꺽 삼켜 버렸다. 레이바라와 샹그리아가 경악하는 사이, 주빈의 내면에서 순백의 보옥 기운과 이마의 청염 인장이 충돌·폭발하며 산본발해(山本渤海)의 아공간이 붕괴했고 일행 전원의 눈앞이 칠흑같이 암전되었다...."
          }
        ]
      },
      {
        "id": "act-2-chapter-2-child-without-light",
        "category": "main",
        "session": "빛을 보지 못한 아이",
        "participants": [
          "이미스",
          "필립스",
          "얄타퀴드",
          "메피스타 (기억 상실)",
          "라파엘라",
          "베아트리체 (5번대 5석)",
          "주빈"
        ],
        "cast": [
          "겟쇼우 (간수지기)",
          "샹그리아 사사라키 (제8번대 부관)",
          "나락의 상위 트롤들",
          "라피스 아퀼라",
          "아스란 (+ 작은 트롤)",
          "명왕 슈가 요시히로",
          "슈나이더 슬렉 (집사장)",
          "피니티 프리오 (호수 위의 잔영)"
        ],
        "act": "2막 주인 잃은 참백궁",
        "chapterNumber": 2,
        "chapter": "제2막 2장",
        "lines": [
          {
            "type": "narration",
            "text": "작중 무대: 제8번대 마허라 지하 폐감옥 → 제5번대 아수라 「나락의 눈」 (입구 · 지하 채굴장 · 별채 · 지하 성휘)"
          },
          {
            "type": "heading",
            "text": "1. 지하 폐감옥에서의 각성과 샹그리아의 방문"
          },
          {
            "type": "narration",
            "text": "수감: 푸른 장미와 달빛의 아공간 산본발해(山本渤海)가 붕괴한 뒤, 일행 7인(이미스, 필립스, 얄타퀴드, 메피스타, 라파엘라, 베아트리체, 주빈)은 제8번대 마허라의 지하 폐감옥에서 눈을 떴다. 철창 너머에서는 제7석 겟쇼우가 재월천검을 들고 간수지기로 문을 지키고 있었다."
          },
          {
            "type": "narration",
            "text": "방문과 문답: 구두 소리와 함께 나타난 부관 샹그리아 사사라키는 보옥을 삼켜 버린 주빈의 상태를 살핀 뒤, “이 세계를 구할 사고뭉치라면 어쩌겠냐”며 체념 섞인 한숨을 내쉬었다. 그녀의 지시로 겟쇼우가 까치 만능철쇠를 사용해 자물쇠를 풀어 주면서 일행 전원이 족쇄에서 벗어났다."
          },
          {
            "type": "narration",
            "text": "비밀 엄수와 호인 당주에 대한 진심: 샹그리아는 자신이 풀어 주었다는 사실을 호인 레이바라 당주에게 비밀로 해 달라고 당부하며 이동마법진을 열어 주었다. 호인 당주가 어떤 분인지 묻는 말에, 그녀는 “어린 나이에 급작스레 당주 자리에 올랐으나 아천세계를 깨우칠 만큼 가능성이 높으신 분이며, 겉은 차갑지만 속은 누구보다 따스하신 분”이라고 답했다."
          },
          {
            "type": "heading",
            "text": "2. 「나락의 눈」 현현과 지하 채굴장의 재회"
          },
          {
            "type": "narration",
            "text": "이동: 샹그리아가 펼친 이동마법진을 통해 일행 7인은 제5번대 아수라의 성—「나락의 눈」 앞에 무사히 현현했다."
          },
          {
            "type": "narration",
            "text": "상위 트롤의 안내: 문 앞의 나락의 상위 트롤들이 제5석 베아트리체에게 정중히 인사한 뒤, 일행을 지하 채굴장으로 안내했다."
          },
          {
            "type": "narration",
            "text": "폭발 냄새와 조우: 사로나이트 채굴장 안쪽으로 주빈이 독단적으로 달려가자 매캐한 폭발 냄새가 풍겨 나왔고, 연기 너머에서 고글을 쓴 작은 트롤을 품에 안고 있는 라피스 아퀼라와 아스란의 형체가 발견되었다."
          },
          {
            "type": "heading",
            "text": "3. 아수라 별채의 밤 — 의식 불명과 깨어 있는 자들"
          },
          {
            "type": "narration",
            "text": "치료: 이후 일행은 제5번대 아수라 별채로 옮겨졌다. 베아트리체, 겟쇼우, 메피스타, 라파엘라 네 사람을 제외한 나머지 일행(주빈, 필립스, 이미스, 얄타퀴드, 라피스, 아스란 등)은 심각한 부상으로 치료를 받고 있으나 아직 의식이 돌아오지 않았다."
          },
          {
            "type": "narration",
            "text": "일행은 라피스를 따라 수정침굴로 들어가 전투를 벌였다. 그 아비규환 속."
          },
          {
            "type": "narration",
            "text": "수정무상이라고 하는 거대한 큐브가 일행을 마력파동으로서 공격했다. 그 와중 명왕이 뒤늦게 일행을 구출하며 아수라 여섯 손으로 큐브를 갈기갈기 찢었다."
          },
          {
            "type": "heading",
            "text": "4. 지하 성휘(聖彙) 개방 — 빛을 보지 못한 아이, 「피니티 프리오」"
          },
          {
            "type": "narration",
            "text": "성휘 개방: 그 시각, 굳게 닫혀 있던 나락의 눈 지하 성휘가 마치 누군가를 기다리고라도 있었다는 듯 소리 없이 스스륵 열렸다."
          },
          {
            "type": "narration",
            "text": "영롱한 호수의 잔영: 성휘 내부의 영롱한 호수 수면 위로 일곱 살 정도로 보이는 어린 아이의 형상이 비춰졌다. 태어날 때부터 눈을 가린 저주를 안고 태어난 아이—피니티 프리오(Finity Frio). 그는 끝내 세상의 온전한 빛을 보지 못한 채, 악마와 악신에 의해 허망하게 운명을 달리한 비극적인 아이였다..."
          },
          {
            "type": "narration",
            "text": "그니실라는 얄타의 혈명검과 라피스의 금쇄창.. 그리고 푸르른 심장까지 모두 들고서 마지막으로 그 아이의 심장까지 개걸스럽게 먹어치웠다... 그리고 메제펠리스의 자유를 선언하고 하늘로 아스라히 사라진다."
          },
          {
            "type": "heading",
            "text": "5. 명왕 요시히로의 방문과 종막의 이름 「그니실라」"
          },
          {
            "type": "narration",
            "text": "알현: 고요한 아수라 별채 안으로 집사장 슈나이더 슬렉을 대동한 명왕 슈가 요시히로가 찾아왔다."
          },
          {
            "type": "narration",
            "text": "종막의 계시: 명왕은 밤을 지키던 네 사람 앞에서 무겁게 가라앉은 음성으로 삼천세계의 종막을 예언했다."
          },
          {
            "type": "dialogue",
            "text": "“그래도…… 뚜렷히 보였습니다. 이 삼천세계의 종막은…… 푸르른 아지랑이……. 그 이름은…… ‘그니실라’라고…….”"
          },
          {
            "type": "narration",
            "text": "까마귀 소집령: 명왕은 “팔부의 단결과 새로운 도약을 위해, 지금 당장 각 부에 까마귀를 보내겠다”고 선언하며 칠흑의 밤하늘을 향해 수십 마리의 까마귀를 팔부 각 번대로 날려 보냈다."
          },
          {
            "type": "heading",
            "text": "제2막 2장 핵심 정산"
          },
          {
            "type": "result",
            "text": "현재 위치: 제5번대 아수라 별채 (야간 치료 중)"
          },
          {
            "type": "result",
            "text": "깨어 있는 인원: 베아트리체, 겟쇼우, 메피스타 (기억 상실), 라파엘라 / 명왕 요시히로, 슈나이더 슬렉"
          },
          {
            "type": "result",
            "text": "의식 불명 / 치료 중: 주빈 (몸속에 새하얀 보옥 잠복), 필립스, 이미스, 얄타퀴드, 라피스 아퀼라, 아스란 등"
          },
          {
            "type": "result",
            "text": "피니티 프리오: 눈을 가린 저주를 안고 태어나 세상의 빛을 보지 못한 채 악마와 악신에게 운명을 달리한 7세 아이의 잔영이 지하 성휘의 호수에 비춰짐."
          },
          {
            "type": "result",
            "text": "그니실라: 명왕 요시히로가 지목한 삼천세계 종막의 이름 (푸르른 아지랑이)."
          },
          {
            "type": "result",
            "text": "팔부 소집: 명왕이 팔부의 단결과 새로운 도약을 위해 1~8번대 각 부로 까마귀를 발송함."
          }
        ]
      },
      {
        "id": "act-2-chapter-3-general-council",
        "category": "main",
        "session": "소집, 신장총회",
        "date": "여신력 1788년 1월 20일",
        "participants": [
          "모든 귀인들의 혼"
        ],
        "cast": [
          "상왕 파르바티",
          "비연 살무사",
          "흑왕 파이몬",
          "뇌신 쿠지야 아쿠사베",
          "명왕 요시히로",
          "가루다 신장 대리 오이란토 아즈란",
          "호인 레이바라",
          "법신"
        ],
        "act": "2막 주인 잃은 참백궁",
        "chapterNumber": 3,
        "chapter": "제2막 3장",
        "lines": [
          {
            "type": "heading",
            "text": "1. 백궁의 정적과 7석좌"
          },
          {
            "type": "narration",
            "text": "백옥 같은 총회실 안은 짙은 침향의 연기와 무거운 정적으로 가득 차 있었다. 원탁 가장 안쪽, 연기 너머에 앉은 상왕 파르바티가 나른하게 눈꺼풀을 들어 올리며 낮고 엄숙한 목소리로 명을 내렸다."
          },
          {
            "type": "dialogue",
            "text": "상왕 파르바티: \"귀인…… 조용히 7석좌에 앉아라. 나머진 뒤에 서 있고.\""
          },
          {
            "type": "narration",
            "text": "그 한마디가 백옥 기둥 사이로 묵직하게 가라앉은 직후, 총회실의 문이 다시 한 번 열리며 푸르른 도복 자락을 흩날리는 호인 레이바라가 들어섰다. 어린 나이에도 주변의 공기를 서늘하게 가라앉히는 그녀의 바로 곁에는 라피스가 함께 서 있었다. 호인 레이바라는 창백한 푸른 눈빛으로 상왕을 똑바로 응시하며 입을 열었다."
          },
          {
            "type": "dialogue",
            "text": "호인 레이바라: \"이 녀석도 귀인이야. 참석을 허용해 줘, 상왕님.\""
          },
          {
            "type": "narration",
            "text": "그러자 원탁 한쪽에 이미 자리하고 있던 명왕 요시히로가 조용히 시선을 들어 상왕을 향해 고개를 살짝 숙였다."
          },
          {
            "type": "dialogue",
            "text": "명왕 요시히로: \"예…… 이번 안건이 안건인지라……. 저의 미천한 권한으로 이들도 이 자리에 있게 하였습니다. 예우와 천륜, 그리고 법도를 어지럽힐 자들은 아니니…… 부디 너그러이 용서하소서, 상왕 폐하.\""
          },
          {
            "type": "narration",
            "text": "나긋하지만 무게감 있는 그 음성이 정적 속으로 낮게 스며들 무렵, 육중한 발걸음이 대리석 바닥을 울리며 거대한 몸체의 흑왕 파이몬이 총회실 안으로 진입했다. 그의 등 뒤 어둠을 따라, 은밀히 암투하던 두 혼도 소리 없이 스며들듯 문턱을 넘었다."
          },
          {
            "type": "dialogue",
            "text": "흑왕 파이몬: \"……지겹군…… 침식룡을 죽일 방도라도 찾은 게냐…… 요시히로!!!\""
          },
          {
            "type": "narration",
            "text": "거칠고 묵직한 포효가 공기를 짓누른 뒤, 문이 소리 없이 다시 열리며 가녀린 체구의 여성 오이란토 아즈란이 조용히 안으로 들어섰다. 그녀는 흐트러짐 없이 상왕을 향해 정중히 고개를 숙이며 맑고 단정한 목소리로 예를 올렸다."
          },
          {
            "type": "dialogue",
            "text": "오이란토 아즈란: \"가루다 신장 대리…… 오이란토 아즈란, 입장을 요청드리는 바입니다…… 상왕 폐하.\""
          },
          {
            "type": "heading",
            "text": "2. 비연의 당주와 묵천의 살기"
          },
          {
            "type": "narration",
            "text": "퍽—."
          },
          {
            "type": "narration",
            "text": "그때였다. 조용히 회의를 관찰하던 귀인들의 숨이 턱 막힐 만큼 압도적인 패기가 회문을 뚫고 쏟아져 들어왔다. 2번대 신장, 비연의 당주 살무사였다."
          },
          {
            "type": "dialogue",
            "text": "살무사: \"……네놈들의 얘기에 어울려 줄 작정이 없어, 요시히로……. 그저…… 귀인들의 낯짝들을 한 번 훑으러 온 거다……. 원수가 있어서 말이여…… 귀인(貴人)에…….\""
          },
          {
            "type": "narration",
            "text": "서늘한 살기를 품은 시선이 침향의 연기를 가르며 원탁 뒤의 혼들을 천천히 훑어 내리더니, 끝내 라피스와 얄타퀴드의 위에서 멈추어 섰다. 뱀처럼 가늘게 찢어진 두 눈을 매섭게 치켜뜬 살무사가 검을 천천히 들어 올렸다."
          },
          {
            "type": "dialogue",
            "text": "살무사: \"드디어 찾았구만…… 내 묵천을 가져간 도둑놈들……. 끝을 볼까나?..\""
          },
          {
            "type": "narration",
            "text": "일촉즉발의 칼끝이 두 사람을 향한 찰나, 상왕의 나직하고 엄중한 음성이 총회실 안을 묵직하게 가로막았다."
          },
          {
            "type": "dialogue",
            "text": "상왕 파르바티: \"언동을 자제해 주겠나?…… 비연의 당주여.\""
          },
          {
            "type": "narration",
            "text": "상왕의 제지에 칼끝을 멈춘 살무사가 비틀린 미소를 흘리며 낮게 조소를 터뜨렸다."
          },
          {
            "type": "dialogue",
            "text": "살무사: \"하? 갑골이 죽고…… 법신은 법도를 져버렸지……. 이 삼천이 손아귀에 있다 착각하는 게냐? 파르바티!!!\""
          },
          {
            "type": "narration",
            "text": "팽팽하게 맞부딪힌 살기 사이로, 명왕 요시히로의 나직하고 정중한 음성이 조용히 끼어들었다."
          },
          {
            "type": "dialogue",
            "text": "명왕 요시히로: \"2번대 신장 살무사님…… 부디…… 이 삼천의 종막에 대한 얘기를…… 시작해도 괜찮겠습니까?\""
          },
          {
            "type": "narration",
            "text": "무거운 침묵 속에서, 원탁 한쪽에 앉아 있던 쿠지야 아쿠사베가 큼지막하게 하품을 한 번 하더니 선글라스 테를 검지로 톡 밀어 올리며 느긋하게 끼어들었다."
          },
          {
            "type": "dialogue",
            "text": "쿠지야 아쿠사베: \"아이고, 살무사 양반! 총회 와서부터 칼바람 쌩쌩 불면 안 되는 거여. 애들 숨 막혀 쓰러지겄네잉. 어차피 피 볼 거면 나중에 보고, 지금은 다들 엉덩이 붙이고 명왕 양반 얘기나 좀 들어 보자고.\""
          },
          {
            "type": "narration",
            "text": "구수하고 능청스러운 그 한마디에도 살무사는 싸늘하게 웃으며 검을 탁자 위에 거칠게 탁 올려놓았다."
          },
          {
            "type": "dialogue",
            "text": "살무사: \"엉덩이 붙이고 명왕 양반 얘기나 들어 보라고? 크하하…… 간다르의 벼락쟁이는 여전히 속 편한 소리만 지껄이는군. 허나, 내 묵천을 빼돌린 도둑놈들이 코앞에서 숨을 쉬고 있는데, 그 얘기를 곱게 들어줄 아량이 내게 있을 것 같냐? 좋다, 요시히로. 네놈이 그토록 떠들어 대는 '그니실라'인지 뭔지…… 그 삼천세계의 종막 얘기를 어디 한 번 들어나 보지. 단, 명심해라. 이 자리가 끝난 뒤에도 네놈들이 이 도둑놈들을 감싸고돈다면, 그때는 비연의 이빨이 누구 목덜미를 물게 될지 장담 못 한다.\""
          },
          {
            "type": "dialogue",
            "text": "호인 레이바라: \"도둑이라 칭하기엔 어폐가 있군요, 살무사님. 이 자리에 선 귀인들은 삼천의 명운을 걸고 움직이는 자들. 사사로운 원한은 총회가 끝난 뒤, 나가의 늪이든 백궁의 밖이든 알아서 푸시는 게 어떻겠습니까?\""
          },
          {
            "type": "dialogue",
            "text": "쿠지야 아쿠사베: \"그래그래, 마허라 당주 말이 백번 맞제! 자, 살무사 양반도 칼 내려놨응게, 명왕 양반? 인자 본격적으로 시작해 보쇼. 우리 다들 귀 쫑긋 세우고 있응게.\""
          },
          {
            "type": "narration",
            "text": "비연의 서늘한 인정과 함께, 백궁 총회실의 모든 시선이 다시 명왕 요시히로에게로 모였다."
          },
          {
            "type": "heading",
            "text": "3. 귀인들의 기록과 명왕의 폭탄 선언"
          },
          {
            "type": "dialogue",
            "text": "명왕 요시히로: \"우선 귀인분들…… 여태까지의 기록들을, 이 자리에 계신 신장분들께…… 얘기해 주시겠습니까?\""
          },
          {
            "type": "narration",
            "text": "귀인들의 보고가 이어졌다. 라그니스의 부활을 원하는 무리들을 쫓는 과정에서 데블다이스라는 신물과 메제펠레스라는 악마의 가능성을 확인했고, 정복왕의 혈맹사도이자 라그니스 그니실라 라그송의 아들인 필립스 프리오가 형제와 힘을 합쳐 부활을 저지하려 했으나 녀석은 살아 있었으며 많은 것을 잃고 빼앗긴 채, 다이스를 파괴하기 위해 동굴을 찾았다가 습격을 받았다는 기록이었다."
          },
          {
            "type": "narration",
            "text": "이야기가 끝나자, 쿠지야 아쿠사베가 턱을 문지르며 특유의 구수한 어조로 내용을 정리했다."
          },
          {
            "type": "dialogue",
            "text": "쿠지야 아쿠사베: \"음…… 그러니까 내 머리로 한 번 정리를 해 보자면 말이지. 저쪽에서 라그니스의 부활을 노리는 무리들이 움직이고 있고, 그 과정에서 메제펠레스라는 악마 놈이랑 데블다이스라는 신물이 얽혀 있다는 거구마잉. 거기다 정복왕의 혈맹사도라는 필립스 양반이랑 형제가 부활을 막으려 애썼는데, 녀석이 아직 살아 있어서 많은 걸 잃고 빼앗겼고…… 동굴에 숨어 있는 그 다이스를 부수려다 습격을 당해서 여기까지 굴러들어 왔다는 소리지? 허어…… 이야기가 꽤나 복잡하게 돌아가고 있었구마잉. 인자 저쪽 사정은 대충 그림이 그려졌응게, 명왕 양반이 생각한 대책이 뭔지나 한 번 들어 볼까?\""
          },
          {
            "type": "narration",
            "text": "나른하던 명왕의 눈빛이 백옥 기둥처럼 서늘하고 단호하게 가라앉았다."
          },
          {
            "type": "dialogue",
            "text": "명왕 요시히로: \"……뭐, 일부는 맞습니다. 허나 상황이 급박해졌습니다. 침식의 종막, ‘그니실라’라는 파혼이 힘을 깨우쳤나이다. 녀석이 침식룡과 같은 침귀들을 군세화하여, 이 백궁과 전면전을 벌일 가능성도 존재합니다……. 그러니…… 제 제안은……. 이 귀인들에게 각 번대의 ‘신수’의 힘을 개방시켜 주시고…… «아천세계»를 일깨워 주시는 것입니다.\""
          },
          {
            "type": "narration",
            "text": "그 한마디가 떨어진 순간, 총회실의 공기가 단숨에 얼어붙었다. 원탁을 둘러싼 모든 신장들이 흠칫 놀라며 일제히 숨을 들이켰으나, 오직 침향의 연기 너머의 상왕 파르바티만이 고개를 까딱이며 느릿하게 졸고 있었다."
          },
          {
            "type": "dialogue",
            "text": "살무사: \"……지금 제정신으로 지껄이는 거냐, 요시히로? 내 묵천을 도둑맞은 것도 모자라, 이제는 각 번대의 신수와 아천세계까지 저 외지인 놈들 손에 넘기자고? 크하하! 차라리 백궁의 목을 쳐서 침식룡 뱃속에 던져 넣자고 해라!\""
          },
          {
            "type": "dialogue",
            "text": "흑왕 파이몬: \"……오만하기 짝이 없구나, 명왕. 아천세계가 애들 장난감이라도 되는 줄 아는 게냐? 저 연약한 혼들이 신수의 무게를 감당할 수 있을 거라 장담하는 거라면…… 내 북부의 흑염이 녀석들을 잿더미로 만들기 전에, 그 자격부터 증명해 보라고 해라!\""
          },
          {
            "type": "dialogue",
            "text": "오이란토 아즈란: \"송구하오나…… 명왕님. 신수의 개방은 가루다의 신장님께서도 쉽게 허락지 않으실 금기이옵니다. 천륜의 법도를 어기는 이 파격적인 제안에…… 대체 어떤 보장이 있다는 것이옵니까?\""
          },
          {
            "type": "dialogue",
            "text": "호인 레이바라: \"……흥미롭군요. 허나, 실패한다면 아천세계의 반동으로 귀인들은 물론 번대의 근간마저 무너집니다. 명왕님께선…… 그 모든 대가를 감수할 만큼의 확신이 있으신 겁니까?\""
          },
          {
            "type": "dialogue",
            "text": "쿠지야 아쿠사베: \"아이고, 나락의 양반이 또 어마무시한 폭탄을 던졌구마잉……! 하긴, 지금처럼 각자 웅크리고 있다간 그니실라인지 뭔지한테 다 쓸려 나갈 판이니께. 미친 소리 같긴 헌데…… 영 틀린 말은 또 아니라서 골치가 아프네잉.\""
          },
          {
            "type": "dialogue",
            "text": "상왕 파르바티: \"……음? 시끄럽구나…… 아천세계를 열어 준다고……? 뭐…… 요시히로 네가 그렇게까지 말한다면야…….\""
          },
          {
            "type": "heading",
            "text": "4. 법신의 왕림과 결정된 거취"
          },
          {
            "type": "narration",
            "text": "무거운 반발과 논쟁이 원탁을 가득 메운 바로 그때, 총회실의 문이 소리 없이 다시 열렸다. 낡은 차림새의 늙은 도사—이 삼천을 세운 법신(法身)이 아스라한 혼 하나와 함께 천천히 안으로 들어선 것이었다. 그가 문턱을 넘은 그 찰나, 백옥 기둥을 짓누르던 모든 살기와 언성이 거짓말처럼 가라앉았다."
          },
          {
            "type": "narration",
            "text": "원탁을 둘러싼 팔부신장 전원이 한 치의 망설임도 없이 일제히 자리에서 기립했다."
          },
          {
            "type": "dialogue",
            "text": "명왕 요시히로: \"……법신님. 이 누추한 자리에 친히 왕림하시어…… 영광이옵니다.\""
          },
          {
            "type": "dialogue",
            "text": "살무사: \"……법신님. 낡은 뼈를 이끌고 여기까지 기어나오실 줄은 몰랐구만.\""
          },
          {
            "type": "dialogue",
            "text": "흑왕 파이몬: \"……법신님! 오셨습니까……!\""
          },
          {
            "type": "dialogue",
            "text": "쿠지야 아쿠사베: \"아이고, 법신님! 오랜만에 뵙는구마잉! 건강은 좀 어떠신지 모르겄네잉.\""
          },
          {
            "type": "dialogue",
            "text": "오이란토 아즈란: \"가루다의 대리, 오이란토 아즈란…… 법신님께 삼가 예를 올리옵니다.\""
          },
          {
            "type": "dialogue",
            "text": "호인 레이바라: \"……법신님. 강녕하셨습니까.\""
          },
          {
            "type": "dialogue",
            "text": "상왕 파르바티: \"……오셨습니까, 법신님.\""
          },
          {
            "type": "narration",
            "text": "법신은 침향의 연기 사이로 묵직한 지팡이를 한 번 탁 짚으며, 거역할 수 없는 단호한 일갈을 내렸다."
          },
          {
            "type": "dialogue",
            "text": "법신: \"……언제까지 공론을 치고 있을 거여……. 그 요시히로의 말이 맞다…… 어서 이 귀인들을 각 번대에 데리고 가그래이……. 거기서…… 신수의 개방을 전파하고, 아천세계를 깨우치도록 하라!!\""
          },
          {
            "type": "narration",
            "text": "그 말로 모든 공론은 끝이 났다."
          },
          {
            "type": "dialogue",
            "text": "살무사: \"……법신님께서 직접 그리 명하신다면야, 이 이상 토를 달 순 없겠군. 허나 내 묵천과 관련된 빚은 아직 끝나지 않았다는 걸 명심해라, 도둑놈들.\""
          },
          {
            "type": "dialogue",
            "text": "쿠지야 아쿠사베: \"아이고, 법신님께서 딱 잘라 정해 주셨으니 인자 더 왈가왈부할 것도 없구마잉! 자자, 다들 들었제? 얼른 귀인들 하나씩 챙겨서 각 번대로 돌아가 보자고.\""
          },
          {
            "type": "dialogue",
            "text": "명왕 요시히로: \"……혜안에 감복할 따름입니다, 법신님. 이제 삼천의 질서와 종막의 향방은…… 각 번대와 저 귀인들의 손에 달리게 되었군요.\""
          },
          {
            "type": "heading",
            "text": "5. [훈련의 길 선택]"
          },
          {
            "type": "narration",
            "text": "이제 거취가 결정되었다. 귀인들은 아지랑이 그니실라의 현현과 침악에 맞서, 각 번대 신장들에게 신수(神獸)의 힘과 《아천세계》를 깨우칠 혹독한 훈련을 받게 될 것이다."
          }
        ]
      },
      {
        "id": "act-2-chapter-4-training-paths",
        "category": "main",
        "session": "특훈, 저마다의 길",
        "date": "여신력 1788년 1월 24일 ~ 2월 25일",
        "participants": [
          "얄다바오트",
          "필립스",
          "이미스"
        ],
        "cast": [
          "갑골왕(목소리)",
          "슈나이더",
          "라크네시온",
          "요시히로",
          "비연 무자치",
          "비연 살무사"
        ],
        "act": "2막 주인 잃은 참백궁",
        "chapterNumber": 4,
        "chapter": "제2막 4장",
        "lines": [
          {
            "type": "heading",
            "text": "1. 카르빈의 길"
          },
          {
            "type": "narration",
            "text": "등장인물: 얄다바오트 / 갑골왕(목소리)"
          },
          {
            "type": "narration",
            "text": "폐허가 된 카르빈 성채에 홀로 당도한 얄타퀴드(얄다바오트)는 “아버지께서 남기신 카르빈을 태운 이 증오스러운 청염을 모두 꺼트리고 싶군… 결국 그 누구도 없는 건가…”라며 회한을 삼켰다. 그러나 잿더미 속에서 불과 다른 쇠의 비린내를 쫓아 무너진 갑골옥좌 너머로 향했을 때, 형체 없는 음성이 “다시 와 주었나… 돌이킬 수 없게 되었더군”이라며 말을 걸어왔다. 얄타퀴드가 종막이 계약의 악마임을 밝히고 카르빈을 지키지 못한 자책을 토로하자, 목소리는 “악마를 멸하기 위해선 봉인에 대한 힘도 필요할 터… 우선 그대에게 카르빈 극의를 전수해 주지”라며 발치 아래 검붉은 피웅덩이를 피워 올렸다. “저 혈류에 정신을 집중해 보거라”라는 인도에 따라 피의 흐름을 받아들인 얄타퀴드 앞에 수백 개의 해골 껍데기가 솟아올랐고, “무엇을 소환하고자 하느냐, 공격·체력·민첩을 한데 두거라, 하나의 심지에 촛불을 켜거라!”라는 조상의 외침 속에서 그는 꼬박 나흘 동안 골수와 혈액만으로 버텨 낸 끝에 마침내 세 가지 기운을 하나로 엮은 《공명(共鳴)》을 깨우쳤다."
          },
          {
            "type": "narration",
            "text": "이윽고 지박령의 잔재가 청빛 가루로 흩어지며 남긴 “이제 지박령으로서 존재하는 것도 무리군… 스스로의 렌 술식을 만들어라, 얄다바오트여. 그리고 레벨이 30에 다다르면 다시 이곳으로 오도록 해라, 그때 아천의 비밀을 알려 주겠노라”라는 마지막 유언과 함께 특훈은 막을 내렸다."
          },
          {
            "type": "heading",
            "text": "2. 아수라의 길"
          },
          {
            "type": "narration",
            "text": "등장인물: 필립스, 슈나이더, 라크네시온, 요시히로"
          },
          {
            "type": "narration",
            "text": "고요한 아수라 별채에서 눈을 뜬 필립스는 기존의 붉은 불과 청염을 융합해 흑염(黑炎)의 시초를 발현해 내고, 불꽃을 본 노집사가 \"흑염을 깨우치시려는 겝니까?\"라고 묻자 \"불꽃보다는 그니스를 없애버릴 새로운 힘을 깨우치고 싶소\"라며 그림자처럼 회피하고 접근하는 은밀한 기동 ‘슬라이딩’을 반복 끝에 체득했다. 이어 무뇌단검으로 어두운 칼날을 빚던 그에게 카게히메 라크네시온이 \"아니야! 팬텀은 그렇게 쓰는 게 아니라구! 영검 여덟 자루를 한꺼번에 허공에 띄워 소환한 다음—그 모든 끝을 단 하나의 점에, 망설임 없이 그대로 꽂아 버리는 거야!\"라며 일갈하여 판넬 오브 팬텀을 습득했고, 그림자의 본질은 빈틈을 채우는 것이라는 조언과 함께 \"자, 이제 요시히로한테 가 봐. 슬슬 렌(練)을 깨우쳐야지, 너도!\"라는 재촉을 받았다."
          },
          {
            "type": "narration",
            "text": "바로 그 순간 별채의 녹그릇이 불타며 불의 원소(자연술식)를 쟁취한 필립스는, \"나를 구원하는 건 결국 나뿐이군. 이 굴레에서 벗어나기 위해선 강해지는 것뿐만 아니라, 내려놓고 나를 받아들여야겠어.\"라 독백하며 양팔을 벌려 불길을 온몸으로 받아들였고, 피부가 검게 그을려 다크 엘프처럼 변모한 끝에 흉부로 불꽃을 흡수해 아수라의 검은 일본식 갑주(쇼군의 모습)를 현현하며 《공명(共鳴)》에 성공했다."
          },
          {
            "type": "heading",
            "text": "3. 나가의 길"
          },
          {
            "type": "narration",
            "text": "등장인물: 이미스, 비연 무자치, 비연 살무사"
          },
          {
            "type": "narration",
            "text": "악몽 같은 안개의 바다를 건너 적색머리 나가 무자치의 안내로 뱀성 도감에 들어선 이미스는, 붉은 전류와 벚꽃, 거대한 용의 형상을 현현하는 검 ‘사쿠라이’를 뽑아 들고 무자치와 열삼 합을 겨루어 \"그래도 검을 쥐는 방법은 아는 듯하군!\"이라는 인정을 받아냈다. 이어 양짓물 사발에 사력을 집중해 자신의 렌(練) 계통이 육체와 도구의 능력을 극한으로 끌어올리는 「증폭(增幅) 술식」임을 확인한 직후, 묵천 도둑을 쫓아 도감 문을 박차고 들어온 2번대 신장 살무사가 \"내 묵천을 가져간 도둑놈이냐!!!\"며 매섭게 살기를 뿜어냈으나, 이미스는 주눅 들지 않고 \"뱀신이여, 미안하군. 노여워치 마시고 수련이나 같이 하면 안 되겠나?\"라며 호탕하게 악수를 청해 그의 배짱을 인정받았다. 곧이어 \"일깨워 봐. 네가 널 증명해 봐!\"라는 살무사의 선공 앞에서 초록색 식갑(式甲)을 두르고 역린(逆鱗)을 눈부시게 밝히며 압도적인 증폭의 기세로 일격을 받아 쳐 낸 이미스는.."
          },
          {
            "type": "dialogue",
            "text": "\" 🐍 너, 우리 번대에 들어오지 않겠어? '4'석을 주마! 하하 어때? \""
          },
          {
            "type": "dialogue",
            "text": "\" 아주 많은 금화만 준다면, 뭐 누구의 밑에서도 일해줄 수야 있지. \""
          },
          {
            "type": "dialogue",
            "text": "\" 🐍 하하하 좋다! 착수금으로 200실링 어떠냐? 공적을 쌓으면 더 많은 돈을 내어주지! \""
          },
          {
            "type": "dialogue",
            "text": "\" 200실링이라... 바로 들어가지. \""
          },
          {
            "type": "narration",
            "text": "이 혹독한 특훈의 끝에서 마침내 나가 2번대 4석이라는 자리를 당당히 거머쥐었다."
          }
        ]
      },
      {
        "id": "act-2-chapter-5-training-paths-ii",
        "category": "main",
        "session": "특훈, 저마다의 길 II",
        "date": "여신력 1788년 1월 25일 ~ 3월 2일",
        "participants": [
          "베아트리체",
          "주빈",
          "라파엘라"
        ],
        "cast": [
          "능이도사",
          "샹그리아 사사라키",
          "호인 레이바라",
          "식신 마허라",
          "풀쉬메트",
          "엔젤릭들",
          "상왕 파르바티 살사"
        ],
        "act": "2막 주인 잃은 참백궁",
        "chapterNumber": 5,
        "chapter": "제2막 5장",
        "lines": [
          {
            "type": "heading",
            "text": "1. 아천세계의 길"
          },
          {
            "type": "narration",
            "text": "스스르륵 바람이 스치는 낡은 오두막 안으로 발을 들인 베아트리체는, 나막신을 끄는 소리와 함께 나타난 능이도사와 마주했다. 도사가 “어이구야…… 흑왕성도나 가루다엔 아무도 없던데, 하필 내한테 온 게냐…… 허허”라며 맞이하자, 베아트리체는 자리에 앉아 “삼천대세계, 제가 궁극으로 목표하는 스킬이라서요. 아천세계부터 배우려고요”라며 포부를 밝혔다. 그러나 능이도사는 낡은 넓적 소파에 길게 누워 배만 긁적일 뿐 아무것도 하지 않았고, 그 침묵 속에서 베아트리체는 홀로 20일에 걸친 지독한 집중에 들어갔다. 스무 날째 되던 날, 그녀는 아천세계의 범주조차 벗어난 금기—세상에 존재해서는 안 될 술식인 《이형술식》을 일깨웠으나, 그 끔찍한 반동으로 창백하게 식어 버린 안색과 시린 여운을 안은 채 깨어났다. 이내 베아트리체가 눈앞의 버섯을 냠냠 삼키며 내면의 공명을 일깨우자, 20일 동안 억지로 파고들던 때와 달리 자연스러운 파동이 혈맥을 타고 흘러들며 반동 없이 온전히 《이형술식》을 손에 넣는 데 성공했다. 이를 지켜보던 능이도사는 헛웃음을 흘리며 “허어…… 이놈 보게. 20일 동안이나 끙끙 앓던 걸, 고작 버섯 한 입에 공명으로 툭 일깨워 버리는구나. 복도 지독시리 많은 녀석일세”라는 감탄을 남겼고, 품속의 쿠르르 다이스 역시 한결 맑아진 공명을 머금으며 조용히 빛났다."
          },
          {
            "type": "heading",
            "text": "2. 마허라의 길"
          },
          {
            "type": "narration",
            "text": "동부 마허라 성채 내부에서 영겁과도 같은 시간을 견딘 주빈은, 부관 샹그리아 사사라키의 지도 아래 와인 잔에서 거대한 버섯을 소환하며 자신의 렌 타입이 ‘소환계’임을 확인하고, 열흘간의 수련 끝에 마침내 「주력 마호진」을 깨우쳤다. 이어 호인 레이바라 당주의 집무실 문턱 앞에서 푸르른 주력들이 몸에 달라붙어 마력·체력·민첩을 심장에 끼워 넣으라고 속삭이자, 주빈은 정확히 공명 33을 달성해 거대한 푸른 빛의 파동을 일으켰고, 순식간에 새하얀 화산이 펼쳐진 심상의 공간에서 완전 현현된 식신 마허라와 마주했다."
          },
          {
            "type": "dialogue",
            "text": "\"그래, 네가 져버린 마허라님이다.\""
          },
          {
            "type": "dialogue",
            "text": "\"....\""
          },
          {
            "type": "dialogue",
            "text": "\"너조차....믿지 못해서.... 미안해...\""
          },
          {
            "type": "dialogue",
            "text": "\".... 사과는 되었어... 지금은 악을 무찌르는게 우선이다...\""
          },
          {
            "type": "dialogue",
            "text": "\".....지켜야지...응...삼천....\""
          },
          {
            "type": "dialogue",
            "text": "\"우선 아천세계를 깨우쳐라. 주빈... 그러면 아마... 나를 언제든 현현할 수 있을 게야.... 그 전엔 그 보옥으로 한번 나를 현현 할수 있다.... 그리고 구슬이 있다면 몇번이고 현현할 수 있겠지... 이 답답한 세계를... 구해줘라. 주빈. 그건 너만이 가능한 일이야.\""
          },
          {
            "type": "heading",
            "text": "3. 데바의 길"
          },
          {
            "type": "narration",
            "text": "참백궁에서 눈을 뜬 라파엘라는 \"연약한 소녀인 네가 정녕 데바신수의 권능을 이을 수 있겠느냐\"는 풀쉬메트의 엄격한 추궁 앞에서도 여신이나 상왕이 아닌 \"제 동료들을 위해서\" 싸우겠다는 단단한 진심을 밝혔다. 이에 천사의 본질을 인정한 풀쉬메트와 엔젤릭들이 내어 온 백수(白水) 앞에서, 라파엘라는 시선이 아닌 내면 한가운데로 마력의 점을 내려놓아 가장 순수한 자연의 렌(練)을 깨우쳤고, 곧장 찾아든 13가지 원소 가운데에서도 가장 상위에 자리해 다루기 까다로운 신성(神性)을 택해 한 달의 특훈 끝에 자유자재로 통제하는 경지에 이르렀다. 이윽고 세 시간의 긴 잠에서 깬 상왕 파르바티 살사가 \"그저 손끝에서 피워 올리는 빛만으로는 부족하다\"며, 동료들의 숨결과 고통을 같은 박자로 맞추어 빛을 낮추고 품을 줄 알아야 한다는 공명(共鳴)의 조언을 건네면서—과연 라파엘라는 등불과 백익에 깃든 별빛 속에서 진정한 공명을 달성해 냈을까?"
          }
        ]
      },
      {
        "id": "act-2-chapter-6-tragedy-in-ashes",
        "category": "main",
        "session": "잿더미의 비극",
        "date": "여신력 1788년 3월 3일 아침",
        "participants": [
          "라파엘라",
          "라피스",
          "이미스"
        ],
        "cast": [
          "에레티치",
          "그니실라",
          "풀쉬메트",
          "상왕 파르바티 살사",
          "명왕 슈가 요시히로",
          "호인 레이바라",
          "샹그리아 사사라키",
          "뇌신 쿠지야 아쿠사베"
        ],
        "act": "2막 주인 잃은 참백궁",
        "chapterNumber": 6,
        "chapter": "제2막 6장",
        "lines": [
          {
            "type": "heading",
            "text": "1. 어두운 냄새와 불온한 손님들"
          },
          {
            "type": "narration",
            "text": "데바 백궁에서 혹독한 수련을 마치고 진정한 공명(共鳴)의 경지에 닿은 라파엘라는, 제1번대 제5석으로서의 첫 숨결을 고르며 잠시 정적을 누리고 있었다."
          },
          {
            "type": "narration",
            "text": "그러나 그 평화는 채 몇 숨도 이어지지 못했다. 은은하게 감돌던 침향의 향기 사이로, 난데없이 짙고 역겨운 어두운 냄새와 매캐한 쇠 냄새가 참백궁의 순백 회랑까지 밀려 들어온 것이다. 곧이어 불길한 먹구름 아래로 잿빛 군단을 이끈 첫 번째 파편, 에레티치와 파편들의 신, 그니실라가 백궁의 문턱에 모습을 드러냈다."
          },
          {
            "type": "dialogue",
            "text": "에레티치: \"하하! 잿빛 군단을 이끌고 나 에레티치, 여기 섰노라!\""
          },
          {
            "type": "narration",
            "text": "순백의 위엄을 지키던 풀쉬메트가 백금 갑옷의 서늘한 기운을 뿜어내며 창을 고쳐 쥐고 앞으로 나섰다."
          },
          {
            "type": "dialogue",
            "text": "풀쉬메트: \"……어두움의 군대…… 소속을 밝혀라…… 백궁에 출입한 불온한 아이들아!\""
          },
          {
            "type": "dialogue",
            "text": "에레티치: \"그래. 소속을 밝히마. 파편들의 첫 번째 아이 에레티치다. 내 창이 네놈의 피를 원하는구나.\""
          },
          {
            "type": "heading",
            "text": "2. 플레어 슬래쉬와 푸르른 업화"
          },
          {
            "type": "narration",
            "text": "말이 끝나기가 무섭게, 에레티치의 분노에 가득 찬 창끝이 맹렬한 불길에 휩싸이더니 백궁의 마당을 갈라 버릴 듯한 「플레어 슬래쉬(Flare Slash)」를 시전했다. 붉은 화염의 궤적이 순백의 기둥들을 집어삼키듯 쇄도하자, 이를 목격한 라파엘라가 참지 못하고 앞으로 나서며 외쳤다."
          },
          {
            "type": "dialogue",
            "text": "라파엘라: \"그만둬! 이 끔찍한 녀석들.\""
          },
          {
            "type": "narration",
            "text": "그 절박한 외침을 비웃듯, 하늘 위에 떠 있던 그니실라가 차갑고 기괴한 침묵을 깨며 낮은 음성을 흘렸다."
          },
          {
            "type": "dialogue",
            "text": "그니실라: \"업화로 돌아가거라.\""
          },
          {
            "type": "narration",
            "text": "콰아아앙—!"
          },
          {
            "type": "narration",
            "text": "그 한마디와 함께 모든 빛을 집어삼킬 듯한 푸르른 업화(業火)가 전장 전체로 거세게 발산되었다."
          },
          {
            "type": "dialogue",
            "text": "에레티치: \"아둔한 녀석. 백궁을 넘기고 순순히 물러날 것을.\""
          },
          {
            "type": "narration",
            "text": "에레티치가 오만한 웃음과 함께 잿빛 돌격대를 소환하여 일행을 사방에서 에워싸자, 물러설 곳 없는 포위망 속에서 라피스가 창을 고쳐 쥐고 용감하게 앞을 가로막으며 맞서 싸웠다."
          },
          {
            "type": "dialogue",
            "text": "에레티치: \"하하하하! 벌레 같은 놈들. 죽기 싫다면 물러나는 것이 좋을 터, 이것이 내 마지막 자비다.\""
          },
          {
            "type": "narration",
            "text": "에레티치가 무자비한 「불의 심판」을 시전하자, 거대한 화염의 폭풍이 포위망 한가운데로 내리꽂혔다. 처절한 굉음 속에 라피스가 쓰러지자 라파엘라가 비명처럼 그의 이름을 부르며 달려갔다."
          },
          {
            "type": "dialogue",
            "text": "라파엘라: \"라, 라피스!\""
          },
          {
            "type": "narration",
            "text": "라파엘라는 피와 그을음으로 엉망이 된 라피스의 곁에 무릎을 꿇고, 서둘러 치유의 오러를 문지르며 그를 부축해 급히 외진 곳으로 몸을 피했다."
          },
          {
            "type": "heading",
            "text": "3. 아천세계의 개전(開戰)"
          },
          {
            "type": "narration",
            "text": "참백궁이 흑염과 업화로 불타오르던 바로 그 순간, 굳게 닫혀 있던 백옥 문이 열리며 제1번대 상왕 파르바티 살사가 모습을 드러냈고, 그 옆의 검은 마법진에서는 제5번대 명왕 슈가 요시히로가 소환되었다."
          },
          {
            "type": "dialogue",
            "text": "상왕 파르바티 살사: \"🐘……시끄럽구나. 감히 이 백궁의 문턱까지 기어와, 내 낮잠을 방해할 셈이냐?\""
          },
          {
            "type": "dialogue",
            "text": "명왕 슈가 요시히로: \"🍥……이거 참, 예정보다 훨씬 요란한 손님들이 찾아오셨군요. 백궁을 태우는 불길이 제법 거셉니다만—상왕 폐하, 이번 판은 조금 일찍 시작된 모양입니다.\""
          },
          {
            "type": "narration",
            "text": "두 신장의 시선이 불타는 백궁과 침략자들을 향해 마주 닿는 찰나, 전장을 뒤덮는 거대한 영역이 동시에 개전되었다."
          },
          {
            "type": "dialogue",
            "text": "명왕 슈가 요시히로: \"🍥 개전 · 아수라 · 명왕삼천지계(冥王三千之界)\""
          },
          {
            "type": "dialogue",
            "text": "상왕 파르바티 살사: \"……참으로 시끄럽구나. 잠시 눈 좀 붙이거라.\""
          },
          {
            "type": "narration",
            "text": "상왕 파르바티 살사가 나른하게 눈꺼풀을 내리깔자, 침향의 연기를 뚫고 태산 같은 백색 코끼리가 조용히 걸어 나와 발을 디딘다—「白象寂滅天宮(백상적멸천궁)」."
          },
          {
            "type": "heading",
            "text": "4. 파편 속으로 스러진 왕, 그리고 늦어버린 구원"
          },
          {
            "type": "narration",
            "text": "거대한 백색 코끼리가 잿빛 군단을 짓밟으며 전세를 단숨에 역전시켰으나, 그 찬란함은 오래가지 못했다. 궁지에 몰린 그니실라가 자신의 파편을 무리하게 폭주시키며 상왕 파르바티 살사를 그대로 파편 속으로 흡수해 버린 것이다."
          },
          {
            "type": "narration",
            "text": "그 끔찍한 격돌의 여파 속에서 명왕 슈가 요시히로 역시 얼굴 한쪽이 반파되는 큰 피해를 입고 정신을 잃었고, 풀쉬메트마저 기절하며 참백궁의 수호자들은 모두 무너져 내렸다."
          },
          {
            "type": "narration",
            "text": "뒤늦게 이미스가 잔해 너머로 두 대상을 지목해 날카로운 검풍을 날렸으나, 칼날이 허공을 갈랐을 때 이미 에레티치와 그니실라는 푸르른 아지랑이 너머로 자취를 감춘 뒤였다."
          },
          {
            "type": "narration",
            "text": "이윽고 매캐한 연기가 가라앉은 폐허 위로 마력 마법진이 개전되며 제8번대의 호인 레이바라와 샹그리아 사사라키, 그리고 붉은 뇌전을 흩뿌리는 제4번대 뇌신 쿠지야 아쿠사베가 급히 당도했으나—무너져 내린 백궁과 잿더미가 된 마당 위에는 이미 모든 상황이 종료된 뒤의 참혹한 정적만이 감돌고 있었다."
          }
        ]
      },
      {
        "id": "act-3-chapter-0-empty-heaven",
        "category": "main",
        "act": "3막",
        "chapterNumber": 0,
        "chapter": "제3막 0장",
        "session": "11인의 공천명(空天名)",
        "date": "여신력 1788년 3월 10일 오후",
        "participants": [
          "라파엘라",
          "필립스",
          "얄타퀴드"
        ],
        "cast": [
          "쿤 모스틱스"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "라파엘라가 먼저 정신을 차리며 나직하게 주변을 불렀다."
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"으, 정신이 들어 다들?\""
          },
          {
            "type": "narration",
            "text": "그녀의 물음에 시야를 뜬 이들의 눈앞을 가득 채운 것은 오직 황금이었다. 사방이 온통 눈이 부실 만큼 찬란한 황금빛으로 물들어 있었다. 발밑을 디디고 선 매끄러운 바닥도, 저 높이 치솟아 끝이 보이지 않는 거대한 기둥도, 허공을 가로지르는 난간과 벽면마저 티끌 하나 없는 순금으로 빚어져 있었다. 어디선가 쏟아져 내리는 정체 모를 빛을 받아 사방의 표면이 쉴 새 없이 광택을 뿜어내며 세 사람의 윤곽과 라파엘라의 순백의 날개를 비추고 있었다."
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...금빛이군.\""
          },
          {
            "type": "narration",
            "text": "얄다바오트가 낮게 중얼거렸고, 곁에 있던 필립스 역시 눈을 찌푸리며 탄성을 흘렸다."
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"눈이 부시군...\""
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"......온통 황금이야.\""
          },
          {
            "type": "narration",
            "text": "라파엘라의 중얼거림 뒤로, 몸을 일으킨 얄다바오트가 다시금"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"너무 눈부시군...\""
          },
          {
            "type": "narration",
            "text": "하고 읊조렸다. 그 광경을 둘러보던 필립스가 불현듯 한 사람을 떠올린 듯 말했다."
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"황금이라면 이미스가 좋아할 거 같은데.\""
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"아마 환장했을걸......\""
          },
          {
            "type": "narration",
            "text": "라파엘라가 작게 대꾸했다. 잠깐의 정적 속에서, 얄다바오트의 공명하던 심지도, 필립스의 손등 위 검은 인장도, 라파엘라가 쥔 천사의 등불도 이곳의 거대하고 고요한 황금빛 질서 앞에서 숨을 죽인 듯 고요히 맥동했다."
          },
          {
            "type": "narration",
            "text": "파닥, 파닥."
          },
          {
            "type": "narration",
            "text": "그 눈이 부신 황금빛 정적 속에서, 라파엘라의 곁에 머물던 하얀 나비가 투명한 날개를 힘차게 파닥거렸다. 마치 오랜만의 기척을 반기듯, 혹은 어딘가로 인도하듯 날아오르는 나비를 따라 일행이 발걸음을 옮겼다."
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"이 소린....\""
          },
          {
            "type": "narration",
            "text": "라파엘라는 나비를 따라가며 홀린 듯 중얼거렸다. 필립스 역시 말없이 일행과 나비의 뒤를 쫓았다."
          },
          {
            "type": "narration",
            "text": "딩—. 딩, 딩, 딩."
          },
          {
            "type": "narration",
            "text": "바로 그 너머, 끝없이 이어진 황금 기둥들과 눈부신 광택이 부서지는 저 앞의 공간에서, 맑고도 서늘한 비파 소리가 공기를 가르며 고요히 울려 퍼지기 시작했다. 라파엘라가 천천히 서늘한 음색을 가르며 앞으로 나아갔고, 곧 마주친 존재를 향해 필립스가 경계심을 담아 물었다."
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"거기 누구십니까...?\""
          },
          {
            "type": "narration",
            "text": "그곳에는 황금으로 축조된 가면을 쓴 파계승, 태초의 바드가 자리하고 있었다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"잘 당도했구나... 플레이어들이여... 이곳은 레전드리.. 기원의 차원이다...\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...당신은... 누구신지요?...\""
          },
          {
            "type": "narration",
            "text": "얄다바오트의 물음에, 라파엘라도 눈을 이리저리 굴려대며 우물쭈물하다 입을 열었다."
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"기원의......, 차원?\""
          },
          {
            "type": "narration",
            "text": "대화가 이어지자, 필립스는 현 상황을 알리기 위해 본론을 꺼냈다."
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"11인의 공천명 중 그니스가 삼천 세계를 파괴시키려 하고 있습니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"호오.. 그니스를 아는가.....\""
          },
          {
            "type": "narration",
            "text": "황금 가면의 바드는 흥미롭다는 듯 말을 이었다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"역시... 그녀석의 본질은 파괴·방화·혼돈이니라... 모든 것을 재로 돌려보내는 것이 빨간 색력이 품은... 핵이니라....\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"——그니스를 막고 싶습니다.\""
          },
          {
            "type": "narration",
            "text": "필립스의 단호한 선언에 바드는 슥 일행을 둘러보더니, 라파엘라를 보며 말했다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"너는 분홍의 색력.\""
          },
          {
            "type": "narration",
            "text": "그리고는 필립스에게 시선을 옮겼다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"자넨 흑색 아니면 백색이겠군.\""
          },
          {
            "type": "narration",
            "text": "그때, 얄다바오트가 조심스럽게 정정했다."
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...제가 본 그니스는... 청색이었습니다. 청염이었습니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"하필이면 지금의 그니스는... 청염의 힘을 손에 넣었습니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"..........?!\""
          },
          {
            "type": "narration",
            "text": "바드의 기색이 순간 흔들렸다. 라파엘라가 거들었고, 필립스는 한숨을 삼켰다."
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"맞아요. 청염의 힘을 손에 넣었어요.\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"그를 어떻게 막아내야할지...\""
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"그 자가 진정 그니스가 맞더냐... 공천명은 오직 하나의 색에서 태어난 자들.... 다른 색을 가지는 것은.... 하데스만의 권능인데....\""
          },
          {
            "type": "narration",
            "text": "태초의 바드는 잠시 말을 멈추고 조용히 명상에 잠겼다. 깊은 침묵 끝에 그가 낮고 무거운 음성을 뱉었다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"......그니스의 기척이 사라졌군..... 그니스는 죽었다...... 그리고 그 힘은... 다른 누군가가 쥐고 있구나...\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...그 말은 지금의 청색의 그니스가... 그 힘을 지니고 있단 뜻입니까?\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"설마... 종막이 쥐고 있다는 겁니까?\""
          },
          {
            "type": "narration",
            "text": "얄다바오트와 필립스의 잇따른 물음에 바드는 조용히 고개를 저었다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"....나는 너희 차원에 대해 잘 알지 못한다.\""
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"이런, 더 심각해진 걸까.\""
          },
          {
            "type": "narration",
            "text": "라파엘라의 우려 속에서 바드는 색력(色の力), 곧 이 세계를 지탱하는 근원의 힘에 대해 입을 열었다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"...허나 레전드리와 11인의... 색의 힘, 이로노 치카라..... 색력.. 세키레키....\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"그렇다면 청색을 막을 수 있는 힘은 어떤 것입니까.\""
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"레전드리의 강자들은 본디... 스스로가 가지고 태어나는 하나의 색에 집중한다.\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"색력에 대해 알려주시기를...\""
          },
          {
            "type": "narration",
            "text": "얄다바오트의 청과 고개를 끄덕이며 경청하는 라파엘라를 보며 바드는 설명을 이었다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"열한 가지의 색이 있다. 새하얀 힘은 모두가 사용하며, 어두운 힘은 그 누구도 사용할 수 없지.\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"색력에 대해 배우겠습니다.\""
          },
          {
            "type": "narration",
            "text": "필립스의 말에 바드가 청색을 막는 힘은 연두와 초록이라고 짚어 주자, 라파엘라는 조용히 되뇌었다."
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"연두와 초록.\""
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"색력을 깨우치는 데 도움을 줄 수는 있다... 하지만 내가 일깨워 줄 수 있는 것은 노란색뿐...\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...그렇군요.\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"음... 이로노 치카라는 어떤 것입니까.\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"이로노 치카라. 색력이다.\""
          },
          {
            "type": "narration",
            "text": "필립스의 물음에 얄다바오트가 즉각 짚어 주자, 바드는 만족스러운 듯 응수했다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"그래 이해가 빠르군....\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"고맙군, 형제여. 노랑의 힘은 빛입니까?\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"금속, 낙뢰일 것 같군.\""
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"황금?\""
          },
          {
            "type": "narration",
            "text": "세 사람의 추측이 오가자 바드는 순금빛 가면 너머로 묵직한 위엄을 흘리며 답했다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"그러하다.. 노랑이 상징하는 것은 황금, 태양, 빛, 번개 등등 다양하지.. 이 여러 차원의 모든 노란색의 힘은 본디 나로서 시작한 것이야....\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"아주 강력한 힘을 가지셨군요.\""
          },
          {
            "type": "narration",
            "text": "필립스는 겉으로는 예를 갖추면서도, 속으로는 청염뿐만 아니라 만라의 요람을 잘 다룰 수 있을지 기대감을 품었다."
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"그렇구나......\""
          },
          {
            "type": "narration",
            "text": "라파엘라가 고개를 끄덕이는 사이, 얄다바오트가 다음 질문을 던졌다."
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...다른 공천명들에 대해 알려주실 수 있으십니까?...\""
          },
          {
            "type": "narration",
            "text": "얄다바오트의 물음에, 황금 가면의 바드는 순금빛 가면 너머로 낮은 울림을 흘리며 이야기를 이어 갔다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"그다음은 너희도 알겠듯이…… 그니스……. 적색의 공천명이다. 불꽃과 날벼락의 신을 자처하기도 했지…….\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"지하……라…….\""
          },
          {
            "type": "narration",
            "text": "필립스가 낮게 읊조리자, 바드는 말을 멈추지 않고 다음 이름들을 차례로 짚어 나갔다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"그리고…… 하늘색을 담당하는 자는 헤르메스·마하비트다…… 공천명 중 가장 막내이지……. 그 자는 천사들의 시초이기도 하지. 하늘을 자유로이 누비는 스카이워커이다…….\""
          },
          {
            "type": "narration",
            "text": "잠시 숨을 고른 바드의 목소리에 옅은 한탄과 어이없음이 묻어났다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"공천명은 모두 강하지만…… 위력과 거리가 먼 자도 존재하지. 바로 디오니소스·주파이다. 보라색을 담당하는 그에겐 술과 독, 오염의 주관이 있으나…… 백날 천날 술만 퍼붓고 있어서 그의 별명은 '태초의 주정뱅이'이니라…….\""
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"으.\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"흥미롭군요.\""
          },
          {
            "type": "narration",
            "text": "라파엘라가 작게 신음했고, 얄다바오트가 흥미를 드러내는 사이 바드는 더욱 깊고 무거운 이야기를 꺼냈다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"그리고…… 파문당한 공천명이 존재하지…… 바로 싱이다……. 그 자는 새하얀 힘의 근원이지만…… 셀 브레이커는 모두가 사용할 수 있는 하양을 색력의 범위에서 제외시켰다.\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"공천명의 힘은 대단하군요…… 백색의 힘은 도대체 무엇이었기에.\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"시그 싱…….\""
          },
          {
            "type": "narration",
            "text": "필립스와 얄다바오트가 그 이름을 되뇌자, 바드가 묵직하게 말을 이었다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"그래서 싱은 파문당해, 차원의 틈 밖으로 밀려났지…… 그 뒤론 XY·'갓·세븐'들 같은 자들의 무기를 빚는 일에만 집중하는 팔자가 되었지.\""
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"확실히 대단하네. 어디서 들어 본 이름 같기도 하고.\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"XY와 갓 세븐들이라?\""
          },
          {
            "type": "narration",
            "text": "라파엘라와 얄다바오트의 호기심 어린 물음에, 바드는 고개를 끄덕이며 마지막 공천명의 이름을 꺼냈다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"그러하다. 그리고…… 다른 공천명들에 대해 더 설명해 주지…… 연두색의 아르테미스는 태초의 아처이며 달의 여신이란 칭호도 있지. ……그리고…….\""
          },
          {
            "type": "narration",
            "text": "더 많은 진실이 풀려 나오려던 바로 그때, 필립스가 조급한 기색으로 말을 잘랐다."
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"슬슬 색력을 배워야 될 거 같습니다.\""
          },
          {
            "type": "narration",
            "text": "그 말이 떨어지기가 무섭게, 눈부신 황금 바닥을 디디고 선 일행의 발이 서서히 가루처럼 사라지기 시작했다."
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"이 무슨…….\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"하아…… 이야기에 너무 많이 시간을 썼군…….\""
          },
          {
            "type": "narration",
            "text": "얄다바오트가 당황했고 필립스가 짧게 탄식하자, 바드의 다급한 목소리가 황금의 공간을 가르며 울려 퍼졌다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"타차원의 아이들아…… 색력을 깨우치려면…… 그 색의 핵심인 천명을 만나거라……!\""
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"분홍색은 뭔데!\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"적색은…… 죽었으니…….\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"공천명을 만나려면 어떻게 해야 합니까. 특히 흑색의 공천명을 만나려면 말입니다.\""
          },
          {
            "type": "narration",
            "text": "다급한 물음들이 엇갈리는 가운데, 쿤 모스틱스는 헤어지기에 앞서 눈부신 황금빛 광택이 일렁이는 허공 속에서 마지막 정중한 합장을 올렸다. 그리고는 품에 안고 있던 자신의 물건들을 꺼내어 세 사람에게 차례로 건네주었다."
          },
          {
            "type": "narration",
            "text": "라파엘라에게 자신의 비파를."
          },
          {
            "type": "narration",
            "text": "얄타퀴드에게 오랜 세월 손때가 묻어 묵직한 기운을 품은 자신의 염주 목걸이를."
          },
          {
            "type": "narration",
            "text": "필립스에게 짧고도 깊은 울림을 머금은 자신의 종(鐘)을."
          },
          {
            "type": "narration",
            "text": "얄다바오트가 말없이 물건을 정중히 받았고, 각각의 유품이 세 사람의 손바닥에 안착하는 순간 티끌 하나 없던 순금빛 가면 위로 잔잔한 빛의 파문이 스쳐 지나갔다."
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"감사하옵니다.\""
          },
          {
            "type": "narration",
            "text": "필립스의 마지막 인사가 울리자, 황금 가면의 바드는 멀어져 가는 세 사람을 향해 나직한 작별의 말을 남겼다."
          },
          {
            "type": "dialogue",
            "speaker": "kun-mostix",
            "text": "\"……또, 이야기를 나누러 찾아오거라…… 난 이 공간에서 연주를 하고 있을 터이니…….\""
          },
          {
            "type": "narration",
            "text": "그 잔향과 함께, 파도처럼 일렁이는 황금빛 물결 속에서 라파엘라의 정신이 서서히 몽롱해져 갔다."
          }
        ]
      },
      {
        "id": "act-3-chapter-1-erosion-dragon",
        "category": "main",
        "session": "침식룡 토벌전",
        "date": "여신력 1788년 3월 4일 저녁 ~ 3월 5일",
        "participants": [
          "베아트리체",
          "라피스",
          "필립스",
          "주빈",
          "이미스",
          "얄타퀴드",
          "렌 카쿠라",
          "라파엘라",
          "블뢰사르"
        ],
        "cast": [
          "겔 사이퍼",
          "슈나이더 슬렉 (집사장 · 아수라 3석)",
          "흑왕 파이몬",
          "알페 슬렉",
          "검은 오니 투사들 (정예 15명 및 수비병)",
          "침식룡",
          "그니실라"
        ],
        "act": "3막",
        "chapterNumber": 1,
        "chapter": "제3막 1장",
        "lines": [
          {
            "type": "narration",
            "text": "경로: 아수라 별채 → 검은 마차 → 흑왕 알현 → 침식룡 둥지 → 베아트리체 산화 → 복귀(그니실라의 개입)"
          },
          {
            "type": "heading",
            "text": "1. 아수라 별채 — 겔 사이퍼의 이탈"
          },
          {
            "type": "narration",
            "text": "아수라 별채에서 깨어난 일행들 사이 위로 라피스 & 사이퍼· 얄타퀴드 · 필립스가 떨어짐 (슈겐의 수수께끼 여담과 이어짐)"
          },
          {
            "type": "narration",
            "text": "그와중 일행은 겔 사이퍼를 쏘아대며 '데블 다이스'를 달라고 함."
          },
          {
            "type": "narration",
            "text": "사건 개요: 마족 소녀 겔 사이퍼는 자신의 오빠가 ‘역병전도 게로’임을 실토하며 데블다이스에 대한 협조를 강하게 거부했다."
          },
          {
            "type": "narration",
            "text": "중재와 소멸: 베아트리체가 일행을 제지하고 겔 사이퍼를 설득하려 했으나, 그녀가 풀어 달라고 볼멘소리를 내뱉는 찰나 발치에서 짙은 보랏빛 파동이 터져 나오며 흔적도 없이 자취를 감췄다. 그와중에 블뢰사르는 눈이 돌아 사이퍼를 칼로 찔렀으나 피해를 주지 못하고 사멸당함."
          },
          {
            "type": "heading",
            "text": "2. 검은 마차 — 흑왕성도 입성"
          },
          {
            "type": "narration",
            "text": "이후 노집사 슈나이더의 중재로 흑왕성도로 진입... 침식룡 토벌을 위해서..."
          },
          {
            "type": "narration",
            "text": "이동: 제5번대 아수라 번대의 휘장을 단 검은 마차가 검은 달빛 아래 북부의 돌길을 달려 흑왕성도(黑王城都)에 도착했다."
          },
          {
            "type": "narration",
            "text": "통과: 성문을 지키던 검은 오니 투사들은 아수라의 휘장과 선두에 선 집사장 슈나이더(아수라 3석)를 알아보고 정중히 예를 표했다. “침식룡을 토벌할 귀인들이 계십니다. 속히 문을 여시길.”이라는 슈나이더의 명에 흑왕성문이 활짝 열렸다."
          },
          {
            "type": "heading",
            "text": "3. 흑왕 알현 — 파이몬의 분노와 하사품"
          },
          {
            "type": "narration",
            "text": "대치: 옥좌에 앉은 흑왕 파이몬과 그를 보좌하는 마족 소녀 알페, 등 뒤의 검은 오니 정예 투사 15명이 일행을 맞았다. 알페가 무릎을 꿇고 예우를 갖출 것을 요구했으나, 슈나이더가 시급함을 들어 저지하며 팽팽한 긴장이 흘렀다."
          },
          {
            "type": "narration",
            "text": "추궁과 분노: 흑왕은 어제 백궁에서 일어난 소동과 상왕의 생사를 추궁하며, “야차의 비수를 깨우쳤다면 그 유약한 아지랑이 따위 날릴 수 있었을 터”라고 격노했다."
          },
          {
            "type": "narration",
            "text": "도깨비 경단 하사: 이후 흑왕은 백합상자에 담긴 도깨비 경단을 일행에게 하사하며, “적어도 중간에 죽어 버리진 말아라…… 상왕님의 희망이던 자들아”라며 무거운 당부를 남겼다."
          },
          {
            "type": "heading",
            "text": "4. 침식룡 둥지 — 토벌 레이드와 극적인 연계"
          },
          {
            "type": "narration",
            "text": "진입: 출발 직전 주빈의 주변으로 백색 홍룡이 감돌기 시작했다. 일행은 알페의 안내를 받아 검은 오니 투사들이 지키는 지하동굴 입구의 전이진을 통과해 침식룡의 둥지로 진입했다."
          },
          {
            "type": "narration",
            "text": "전투 전개 (KHP 480)"
          },
          {
            "type": "narration",
            "text": "1페이즈: 침식룡이 첫 광역기인 [침식 숨결]을 쏟아냈으나, 필립스가 쌍수로 맞선 가운데 브레스 중 하나가 스스로를 옭아매며 침식룡이 피를 흘리고 큰 틈을 노출했다."
          },
          {
            "type": "narration",
            "text": "2페이즈: 침식룡의 껍질이 벗겨지며 푸르른 아지랑이(그니실라의 그림자)가 천장까지 솟구쳤고, 일행은 아지랑이 침식 속에서 절멸 직전까지 내몰렸다."
          },
          {
            "type": "narration",
            "text": "결정타: 마지막 찰나, 주빈(백색 홍룡·건틀릿), 이미스(여의주·사쿠라이), 베아트리체(빙결속성) 세 사람의 완벽한 연계가 작렬하며 침식룡을 완전히 토벌했다."
          },
          {
            "type": "heading",
            "text": "5. 베아트리체의 산화 — 그니실라와의 조우 및 복귀"
          },
          {
            "type": "narration",
            "text": "산화: 침식룡이 쓰러진 직후,"
          },
          {
            "type": "dialogue",
            "text": "그니실라: “벌써 첫번째 시련을 이겨낸건가?” “이건 정말 축하할 만한 일이군.”"
          },
          {
            "type": "dialogue",
            "text": "베아트리체: “오지마요, 주빈처럼 삼켜버리기 전에.”"
          },
          {
            "type": "narration",
            "text": "흩어진 줄 알았던 푸르른 아지랑이가 다시 피어올라 베아트리체를 감싸고 그대로 산화하며 사라졌다."
          },
          {
            "type": "narration",
            "text": "전후 대치 (그니실라의 개입)"
          },
          {
            "type": "narration",
            "text": "라피스: 말없이 베아트리체 앞에 서서 푸르른 적을 바라본다."
          },
          {
            "type": "dialogue",
            "text": "그니실라: “……베아트리체.”"
          },
          {
            "type": "dialogue",
            "text": "베아트리체: “진짜야, 내가 못할거 같아?”"
          },
          {
            "type": "dialogue",
            "text": "그니실라: “미안하군.” — 직후 순간적으로 다가가 목을 친다. (주사위 1~404 판정 결과: 93)"
          },
          {
            "type": "closing",
            "text": "(현재 세션 종료 시점: 베아트리체의 산화 및 아스란과의 충돌 직후 상황까지 기록 완료)"
          }
        ]
      },
      {
        "id": "act-3-chapter-2-cruel-angels-thesis",
        "category": "main",
        "act": "3막",
        "chapterNumber": 2,
        "chapter": "제3막 2장",
        "session": "잔혹한 천사의 태제",
        "date": "여신력 1788년 3월 9일 (낮)",
        "participants": [
          "이미스",
          "필립스",
          "얄타퀴드",
          "벨스고르 아퀼라",
          "주빈",
          "블뢰사르",
          "라파엘라",
          "아스란",
          "베아트리체"
        ],
        "cast": [
          "흑왕 파이몬",
          "슈나이더",
          "풀쉬메트",
          "호인 레이바라",
          "뇌신 쿠지야",
          "엠프리오"
        ],
        "lines": [
          {
            "type": "heading",
            "text": "1. 흑왕성도 출발 및 백궁 지하 진입"
          },
          {
            "type": "subheading",
            "text": "흑왕성도 하사품 수령 및 이동"
          },
          {
            "type": "narration",
            "text": "흑왕 파이몬에게 야차번대 국고의 현물 금닢(하사품 1,500실링)을 수령한 뒤, 집사장 슈나이더의 안내를 받아 성도를 떠났다."
          },
          {
            "type": "dialogue",
            "text": "“🖤야차번대의 국고에 운용 가능한 현물 금닢을 모두 가져오너라…….”"
          },
          {
            "type": "dialogue",
            "text": "“🖤 ……부족한 목숨값도, 상왕님의 은혜도 이깟 쇳덩이로 다 갚을 순 없지.....이런 금닢따위... 이 삼천이 평화로워야 그 가치가 있을 뿐이지...... 허나 이제 너희가 향할 길에는 피도, 눈물도, 그리고 이 빌어먹을 금닢도 산더미처럼 필요할 게다. 한 푼도 남기지 말고 챙겨 가거라..... 헛된 곳에 쓰지말고 스스로의 장비나 기술을 연마하는데 사용하도록 하여라!!!.”"
          },
          {
            "type": "narration",
            "text": "하얀 나비를 따라 잿더미가 된 백궁으로 향했고, 부상자들이 시신을 옮기는 참상 속에서 구호를 지휘하던 풀쉬메트와 조우했다."
          },
          {
            "type": "dialogue",
            "text": "풀쉬메트: “후..... 귀인들인가..... 침식룡을 토벌했다는 전서를 받았다... 고생이 많았겠어...”"
          },
          {
            "type": "dialogue",
            "text": "풀쉬메트: “.... 어느정도 치료를 받아서 할만 하다.. 아 그리고 라파엘라..... 너에게 해줄 말이 있었는데...”"
          },
          {
            "type": "dialogue",
            "text": "풀쉬메트: “상왕님이 ... 납치되셔서...... 1번대의 신장자리가 비게되어... 내가 대리직을 수행하게 되었다... 따라서... 바로 너가.... 나의 보좌직함을 받아야 겠다......”"
          },
          {
            "type": "narration",
            "text": "라파엘라에게 떨리는 소리로 말한다."
          },
          {
            "type": "dialogue",
            "text": "“단, 상왕님께서 돌아오시기 전 까지다..”"
          },
          {
            "type": "subheading",
            "text": "백궁 지하 — 호인 레이바라 · 뇌신 쿠지야 조우"
          },
          {
            "type": "narration",
            "text": "엔젤릭들의 안내를 받아 오염 증세가 번진 백궁 지하 내부로 들어섰다."
          },
          {
            "type": "narration",
            "text": "전이문 앞에서 명상 중인 뇌신 쿠지야와 그 앞을 지키던 호인 레이바라를 마주했고, 긴장을 늦추지 않던 레이바라는 일행을 확인하자마자 안도하며 칼을 검집에 도로 넣었다."
          },
          {
            "type": "dialogue",
            "text": "호인 레이바라 (조커): “휴... 뭐야 귀인놈들이었나..”"
          },
          {
            "type": "dialogue",
            "text": "“🪼 .... 그 놈들이 떠나고... 어떤 타락한 천사같은 녀석이 이곳 백궁위로 떠올랐어...”"
          },
          {
            "type": "dialogue",
            "text": "“🪼 나와 샹그리아. 그리고 뇌신과 호권.. 풀쉬메트가 합동해서.. 겨우 이 지하에 봉인해둔거야...... 그리고 그 존재는.........그래.... 아마... 그 빌어먹을 아지랑이의 파편......일거야”"
          },
          {
            "type": "heading",
            "text": "2. 보라색 차원문 개방 및 일행의 재회와 대치"
          },
          {
            "type": "subheading",
            "text": "차원문을 넘어온 귀환자들과 라피스의 변용"
          },
          {
            "type": "narration",
            "text": "보라색 차원문이 강하게 감돌며 이미스, 필립스, 얄타퀴드, 벨스고르 아퀼라 등이 합류했고, 이 과정에서 라피스의 육체 안에 다른 혼이 깃드는 기묘한 변용이 일어났다."
          },
          {
            "type": "narration",
            "text": "이를 지켜보던 주빈이 어이없다는 듯 한마디를 던졌고, 필립스와 얄타퀴드가 차분하지만 무거운 현실을 전했다."
          },
          {
            "type": "dialogue",
            "text": "주빈: “저거 왜저러냐 -..”"
          },
          {
            "type": "dialogue",
            "text": "필립스: “미안하군, 라피스. 그대의 제군들은... 지금은 없다.”"
          },
          {
            "type": "dialogue",
            "text": "얄타퀴드: “이곳에 말리볼제는 존재하지 않는다. 우리의 힘으로 죽여야하지. 기존의 육신에 다른 혼이 들어가서 그러하다.”"
          },
          {
            "type": "narration",
            "text": "소란이 커지자 블뢰사르가 “멈추게나.”라며 분위기를 다잡았고, 이미스는 “라파엘라나 블뢰사르라면 눈치채겠지.”라며 상황을 짚었다."
          },
          {
            "type": "narration",
            "text": "상황을 파악한 벨스고르 아퀼라는 “뭣이라? 그럼 설마 이 몸뚱아리 하나로 그니스를 상대하는 것이오?”라며 당황한 기색을 내비쳤다."
          },
          {
            "type": "subheading",
            "text": "라파엘라의 인사와 엇갈리는 반응들"
          },
          {
            "type": "narration",
            "text": "주빈이 “빨리 일단 타락한 천사랑 싸우러 가자고....”, “뇌신씨 힘들대잖아.”라며 발걸음을 재촉하는 사이, 변용을 마친 라피스의 육체에서 라파엘라가 익숙한 어조로 인사를 건넸다."
          },
          {
            "type": "dialogue",
            "text": "라파엘라: “안녕? 다시왔네.”"
          },
          {
            "type": "dialogue",
            "text": "블뢰사르: (라피스의 어깨를 토닥이며) “...익숙한 말투군.”"
          },
          {
            "type": "dialogue",
            "text": "이미스: “걱정하지마라, 그 육체는 강하다.”"
          },
          {
            "type": "dialogue",
            "text": "얄타퀴드: “...내가 아는 육체에, 내가 모르는 이가 들어있으니 기분이 기묘하군...”"
          },
          {
            "type": "narration",
            "text": "이어 이미스는 아스란을 향해 “아스란, 뭔가 달라보이는군.”이라며 변화를 짚었고, 벨스고르 아퀼라는 전이진으로 이동하는 와중에 자기소개를 시작하려다 말을 흐렸다."
          },
          {
            "type": "dialogue",
            "text": "벨스고르 아퀼라: “나는 아퀼라의 대공이자 스틱스의 충실한 권좌, 공민들의 아버지이자 그분의 세 번째 아들... 아니 잠깐, 내 소개는...”"
          },
          {
            "type": "heading",
            "text": "3. 전이진 집결 및 ‘쿠르르 주사위’ 양도 소동"
          },
          {
            "type": "subheading",
            "text": "전이진 위로 모이는 일행"
          },
          {
            "type": "narration",
            "text": "주빈과 아스란이 먼저 전이진으로 향했고, 필립스는 “벨스고르, 이 곳은 국가단위의 싸움은 어려울 것이다.”라는 조언을 남긴 뒤 곧바로 전이진에 올라섰다."
          },
          {
            "type": "narration",
            "text": "얄타퀴드 역시 “소개는 나중에하지.”라며 전이진으로 향했고, 뒤따라 선 이미스는 “갑자기 이 곳이 덥게 느껴지네.”라며 달라진 공기를 감지했다."
          },
          {
            "type": "subheading",
            "text": "베아트리체와 벨스고르의 실랑이"
          },
          {
            "type": "narration",
            "text": "전이진으로 향하는 벨스고르 아퀼라를 붙잡고, 베아트리체가 다급하게 자신의 물건을 돌려달라고 요청했다."
          },
          {
            "type": "dialogue",
            "text": "베아트리체: “벨스고르, 미안한데 주머니에 쿠르르 주사위란게 있을거야. 원래 내거거든? 양도받을수 있을까?”"
          },
          {
            "type": "dialogue",
            "text": "벨스고르 아퀼라: (전이진으로 향하며) “쿠르르 주사위? 그딴 장난감은 뭣이냐 대체.”"
          },
          {
            "type": "narration",
            "text": "베아트리체가 “중요한거야, 넘겨줄래?”라며 거듭 부탁하자, 얄타퀴드와 블뢰사르도 거들며 설득에 나섰다."
          },
          {
            "type": "dialogue",
            "text": "얄타퀴드: “말그대로 주사위이다. 베아트리체만 쓸수있지.”"
          },
          {
            "type": "dialogue",
            "text": "블뢰사르: “아퀼라. 그렇게 해줄수 있겠나.”"
          },
          {
            "type": "narration",
            "text": "주머니를 뒤적거리던 벨스고르가 “주사위는 이 상황에 왜 가져가느냐.”라고 묻자, 베아트리체는 “내 비장의 패라서. 늘 가지고 있어야해.”라고 답했다."
          },
          {
            "type": "narration",
            "text": "이에 주빈이 “저기 목숨줄이야 -.” / “배에 뺏기면 안되는거 있다고 -.”라며 상황을 거들었고, 얄타퀴드는 “쿠르르 다이스를 건넨다 라고 하면 된다네 아퀼라여”라며 마무리했다."
          },
          {
            "type": "heading",
            "text": "4. 엠프리오(Empyreo) 토벌전 — 실패"
          },
          {
            "type": "subheading",
            "text": "거대한 침식의 현장 진입 및 교전"
          },
          {
            "type": "narration",
            "text": "전이진을 넘어 들어선 침식의 현장에서 억지로 붉은 칼날을 든 타락한 아이, Empyreo(KHP 520 / MP 150)와 마주했다."
          },
          {
            "type": "narration",
            "text": "베아트리체를 제외한 일행 전원에게 ‘나태의 낙인’이 새겨진 상태에서 치열한 공세가 오갔다."
          },
          {
            "type": "subheading",
            "text": "전멸의 순간"
          },
          {
            "type": "narration",
            "text": "일행의 무차별적인 공격 끝에 사시나무처럼 떨던 Empyreo가 『나태옥(懶怠獄)』을 포효했고, 뒤이어 『원동천(原動天)』이 발동했다."
          },
          {
            "type": "result",
            "text": "보스 HP 5를 남기고 일행 전원 순실(소실) — 호인 레이바라전 이후 파티의 두 번째 전멸."
          },
          {
            "type": "loot",
            "text": "획득 부산물 (행운 판정: 4+5+10+2+2+3+1+20+15)"
          }
        ]
      },
      {
        "id": "act-3-chapter-3-cooled-heart",
        "category": "main",
        "act": "3막",
        "chapterNumber": 3,
        "chapter": "제3막 3장",
        "session": "식어버린 심장",
        "date": "여신력 1788년 3월 11일",
        "participants": [
          "이미스",
          "주빈",
          "벨스고르"
        ],
        "cast": [
          "비연 비바리",
          "비연 살무사",
          "에레티치"
        ],
        "lines": [
          {
            "type": "heading",
            "text": "[여담] 나가 합동강화 훈련 — 뱀성의 침입자와 초월극의"
          },
          {
            "type": "heading",
            "text": "1. 나가번대 도착과 뱀신 살무사의 도감"
          },
          {
            "type": "narration",
            "text": "아득한 어둠과 차가운 물안개, 비릿한 풀 내음을 뚫고 주빈, 이미스, 그리고 벨스고르 아퀼라 대공이 당도한 곳은 나가번대 · 뱀성이었다. 거대한 비늘처럼 깎아 맞춘 석조 성벽 너머로 짙푸른 원시림이 끝없이 펼쳐져 있었고, 회랑 곳곳을 순찰하는 병사들의 푸르스름한 호롱불만이 축축한 냉기를 밝히고 있었다."
          },
          {
            "type": "narration",
            "text": "우선 주빈이 나가의 사술 터득을 위해 비바리를 마주한다."
          },
          {
            "type": "dialogue",
            "text": "비바리:\"시간 낭비하기 싫으니까 말은 짧게 해. 네놈들 중 누가 감히 내 밑에서 기어 다닐 작정인지, 그리고 어디서 굴러온 뭘 믿고 이따위 문을 두드렸는지 지껄여 보라고.\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "주빈 : \"몽환 술식을 완성시킬거에요 -.\""
          },
          {
            "type": "narration",
            "text": "허공에 몽환 주박을 사용한다."
          },
          {
            "type": "dialogue",
            "text": "비바리: \"오라버니들 단단히 돌았군! 심지어 나가도 아니잖아! 비늘 한 장 없는 하찮은 외부인 껍데기를 4석 자리에 앉혀 놓고, 거기에 뱀신님까지 만나게 해 달라고? 정말이지 미쳐 돌아가는 꼴이 가관이네.\""
          },
          {
            "type": "narration",
            "text": "이들은 곧 비연 사술의 주인 비바리의 첨탑을 거쳐, 도감(道場) 내부에서 4시간이나 기다리다 극대노한 팔부신군 제2번대 신장 뱀신 살무사와 마주했다. 거친 사자후를 내뱉으며 검을 뽑아 든 살무사의 서늘한 투기 아래, 결국 피할 수 없는 합동강화 훈련이 시작되었다."
          },
          {
            "type": "heading",
            "text": "2. 초월극의(超越極意)의 각성"
          },
          {
            "type": "narration",
            "text": "검신을 타고 흐르는 시퍼런 검기와 이미스의 맹렬한 기운이 맞부딪치며, 뱀들이 똬리를 튼 석조 기둥들 사이로 서늘한 돌풍이 사방으로 터져 나갔다."
          },
          {
            "type": "dialogue",
            "text": "\"가자!!\""
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"쌍룡 검풍(雙龍劍風)!\""
          },
          {
            "type": "narration",
            "text": "검격으로 쌓아 올린 두 개의 폭풍이 적진을 갈랐다. 맞물린 두 검날 사이에서 불꽃이 터지는 찰나, 이미스의 심부 깊은 곳에서 이제껏 그 누구도—심지어 도감의 뱀신마저—감당하지 못할 압도적인 파동이 터져 나왔다."
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"!!!!!!\" (이미스)"
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"!!!!!\" (주빈)"
          },
          {
            "type": "narration",
            "text": "정면에서 힘으로 찍어 누르는 쇠질도, 그저 뱀처럼 비틀어 흘려보내는 술수(術數)도 아니었다. 이미스는 어깨의 힘을 완전히 빼고 숨결을 바닥 끝까지 낮게 가라앉힌 채, 살무사의 검기와 자신의 폭룡왕의 기세를 단 하나의 심지 위에서 완벽하게 융합시켜 버렸다."
          },
          {
            "type": "narration",
            "text": "콰아아아아앙—!"
          },
          {
            "type": "narration",
            "text": "거대한 굉음이 잦아들자, 이미스는 품에서 여의주를 꺼내 내려다보며 가볍게 숨을 고른다."
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"……후우, 꽤나 힘겨운 훈련이었군.\" (이미스)"
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"?\" (주빈)"
          },
          {
            "type": "narration",
            "text": "그 모습을 지켜보던 뱀신 살무사의 목소리에 짙은 경외와 흥분이 번졌다."
          },
          {
            "type": "dialogue",
            "speaker": "bien-salmosa",
            "text": "\"나가의 검기를 흘려보낸 것도 모자라…… 내 아천세계의 틈새를 그대로 꿰뚫어 초월극의까지 닿을 줄이야! 그래…… 네놈이라면, 4석의 자리가 아니라 그 이상도 아깝지 않겠어……!\" (살무사)"
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"무엇이더냐, 네 놈은.\" (이미스)"
          },
          {
            "type": "narration",
            "text": "주빈 역시 백색주력을 품은 홍룡(虹龍)을 소환하며 전열을 가다듬는 가운데, 살무사는 다시 한번 이미스를 향해 인정의 말을 건넸다."
          },
          {
            "type": "dialogue",
            "speaker": "bien-salmosa",
            "text": "\"너라면 나의 아천세계를 전수해 줄 만한 녀석이다…… 이미스!!\" (살무사)"
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"감사히 받도록 하지, 뱀신이여.\" (이미스)"
          },
          {
            "type": "heading",
            "text": "3. 침입자, 악의 잔상"
          },
          {
            "type": "narration",
            "text": "초월극의를 각성한 이미스를 보며 뱀신 살무사가 경외 어린 웃음을 터뜨리던 바로 그 찰나였다."
          },
          {
            "type": "narration",
            "text": "콰아아아아앙—!"
          },
          {
            "type": "narration",
            "text": "도감의 두꺼운 쇠장식 문과 젖은 석조 벽면이 통째로 무너져 내릴 듯 거세게 진동하며, 바깥쪽 뱀성의 성벽 너머에서 천지를 뒤흔드는 거대한 폭음이 터져 나왔다. 천장에 매달려 있던 돌가루와 오래된 부적들이 빗줄기처럼 쏟아져 내렸고, 푸르스름한 호롱불들이 일제히 불길을 잃고 위태롭게 흔들렸다."
          },
          {
            "type": "narration",
            "text": "연달아 터져 나온 폭음에 도감의 거대한 쇠장식 문이 끝내 안쪽으로 튕겨 나가며, 찢어질 듯한 쇳소리와 함께 자욱한 흙먼지와 청빛(靑光)의 불티가 도감 안으로 거칠게 들이닥쳤다. 성벽과 회랑 곳곳을 뒤덮은 차갑고 시퍼런 청염(靑炎)의 군세. 비릿한 풀 내음은 매캐한 유황과 타들어 가는 쇠 냄새에 완전히 지워져 있었고, 그 아비규환 속에서 악의 잔상이 모습을 드러냈다."
          },
          {
            "type": "image",
            "src": "assets/img/logs/snake-castle-evil-afterimage.webp",
            "text": "청염의 군세를 이끌고 뱀성을 습격한 악의 잔상"
          },
          {
            "type": "dialogue",
            "speaker": "evil-afterimage",
            "text": "\"뱀의 똬리가 아무리 깊다 한들, 창조주의 금빛 창끝 앞에서는 한낱 잿더미에 불과하지.\" (악의 잔상)"
          },
          {
            "type": "dialogue",
            "speaker": "evil-afterimage",
            "text": "\"어서 그 천박한 호롱불을 끄고 청염의 빛을 맞이하라!!!!!!!!\" (악의 잔상)"
          },
          {
            "type": "narration",
            "text": "예기치 못한 진동과 불길에 살무사의 안색이 굳었다."
          },
          {
            "type": "dialogue",
            "speaker": "bien-salmosa",
            "text": "\"……뭐지?! 이 진동은……!\" (살무사)"
          },
          {
            "type": "dialogue",
            "speaker": "bien-salmosa",
            "text": "\"네 녀석은 무엇이더냐!!!!!!!!\" (살무사)"
          },
          {
            "type": "narration",
            "text": "하지만 악의 잔상은 아랑곳하지 않고 뱀성의 병사들을 향해 광기 어린 선동을 퍼부었다."
          },
          {
            "type": "dialogue",
            "speaker": "evil-afterimage",
            "text": "\"나가의 병사들이여, 두려워 마라. 너희가 섬기던 좁은 늪은 죽었다. 이제 잿빛 돌격대의 일원이 되어 삼천세계의 이단을 꿰뚫을 영광을 누리거라.\" (악의 잔상)"
          },
          {
            "type": "dialogue",
            "speaker": "evil-afterimage",
            "text": "\"도감의 썩은 기둥들을 모두 허물어라. 신앙 없는 자들의 쉼터는 이제 없다. 오직 화염의 의지에 무릎 꿇는 자만이 살아남으리라!\" (악의 잔상)"
          },
          {
            "type": "narration",
            "text": "그의 손짓에 따라 청염의 잿빛 돌격대—푸르게 그을린 잿빛 창병들이 소환되어 도감 안으로 물밀듯이 쇄도했다."
          },
          {
            "type": "heading",
            "text": "4. 전면전의 격돌"
          },
          {
            "type": "narration",
            "text": "가장 먼저 칼을 빼 들고 튀어 나간 것은 벨스고르 아퀼라 대공이었다."
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"아니, 저 미친 잔상이!!\" (벨스고르)"
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"네놈 때문에 내 명예가 실추되고 그니스 쁘락치로 몰렸단 말이다!\" (벨스고르)"
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"저 처죽일 놈이 감히!!!\" (벨스고르)"
          },
          {
            "type": "narration",
            "text": "대공이 치밀어 오르는 분노를 담아 검을 휘둘렀으나, 악의 잔상은 「플레어 슬래쉬」로 전방을 크게 휩쓸고 거대한 불구덩이를 소환하는 「불의 심판」을 내리꽂으며 무자비한 화염을 퍼부었다."
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"아니, 미친 체력이 무슨!!\" (벨스고르)"
          },
          {
            "type": "narration",
            "text": "거센 화염과 청염의 기세에 일행이 밀려나자, 뱀신 살무사가 앞장서며 낮게 으르렁거렸다."
          },
          {
            "type": "dialogue",
            "speaker": "bien-salmosa",
            "text": "\"물러서라…… 귀인…… 저 녀석은 내가 씹어 주지.\" (살무사)"
          },
          {
            "type": "narration",
            "text": "그 살벌한 전장 한가운데서도 악의 잔상은 피와 비늘을 내려다보며 기괴한 환희에 젖어 들었다."
          },
          {
            "type": "dialogue",
            "speaker": "evil-afterimage",
            "text": "\"흐흐, 이토록 많은 피와 비늘이라니…… 아버지시여, 제2번대의 복종은 제 손으로 빚어낸 가장 아름다운 공물이 될 것이옵니다.\" (악의 잔상)"
          },
          {
            "type": "dialogue",
            "speaker": "evil-afterimage",
            "text": "\"거역하는 자는 뱀의 목을 베듯 도륙……\" (악의 잔상)"
          },
          {
            "type": "narration",
            "text": "그 순간, 이미스가 여의주의 힘을 끌어올리며 살무사의 앞을 든든히 받쳤다."
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"여의주여, 힘을 빌려주거라.\" (이미스)"
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"뱀신님…… 무리하지 말게.\" (이미스)"
          },
          {
            "type": "narration",
            "text": "이미스가 다시금 검풍을 모아 날린 「쌍룡검풍(改)」이 두 개의 폭풍이 되어 악의 잔상을 향해 맹렬히 쏘아지며, 무너져 내리는 도감 안의 전투는 한층 치열한 국면으로 접어들었다."
          },
          {
            "type": "heading",
            "text": "5. 아천세계 전개와 최후의 항전"
          },
          {
            "type": "narration",
            "text": "무너진 도감 안을 집어삼키던 푸른 화염의 파도 속에서, 뱀신 살무사가 기어이 자신의 마지막 비기를 펼쳐 보였다."
          },
          {
            "type": "image",
            "src": "assets/img/logs/salmosa-acheon.webp",
            "text": "흑룡과 함께 아천세계 흑린만독마경을 펼치는 살무사"
          },
          {
            "type": "dialogue",
            "speaker": "bien-salmosa",
            "text": "\"개전 · 아천세계 · 흑린만독마경(黑鱗萬毒魔境)!\" (살무사)"
          },
          {
            "type": "narration",
            "text": "쿠우우우웅—!"
          },
          {
            "type": "narration",
            "text": "거대한 흑룡(黑龍)의 포효와 함께 칠흑 같은 독기의 장막이 도감 전체를 덮쳤다. 그 틈을 놓치지 않고 주빈이 건틀릿에 검버섯 주령을 피워 올리며 「몽환 주박(改·강화)」을 날렸다."
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"받아라!!!\" (주빈)"
          },
          {
            "type": "narration",
            "text": "동시에 벨스고르 아퀼라 대공도 손끝에 번개를 모아 「발산조식: 심판자의 번류창」을 투척하며 거센 뇌격을 꽂아 넣었다. 치명적인 일격이 적중하자 악의 잔상의 미간이 일그러졌다."
          },
          {
            "type": "dialogue",
            "speaker": "evil-afterimage",
            "text": "\"크극…… 무슨 바보 같은 힘이냐! 나가 비린내가 역겹군. 내 당장 이곳을 불멸의 화염으로 정화하여, 아지랑이 신교의 가장 찬란한 제단으로 삼겠노라!\" (악의 잔상)"
          },
          {
            "type": "narration",
            "text": "분노한 악의 잔상이 다시금 거대한 화염검을 휘둘러 「플레어 슬래쉬」를 작렬시켰다."
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"도망친다.\" (벨스고르)"
          },
          {
            "type": "narration",
            "text": "벨스고르가 간신히 몸을 빼는 찰나, 주빈은 홍룡을 탄 채 온몸을 던져 그 불길을 정통으로 받아 냈고, 이미스는 \"여의주여……\"라며 나지막이 읊조렸다.",
            "quotes": [
              {
                "speaker": "imis-aquila",
                "text": "\"여의주여……\""
              }
            ]
          },
          {
            "type": "dialogue",
            "speaker": "bien-salmosa",
            "text": "\"……!!\" (살무사)"
          },
          {
            "type": "narration",
            "text": "무너진 도감의 문턱을 넘어 들이닥친 시퍼런 청빛 불길과 창끝들을 향해, 뱀신 살무사가 다시 한 번 거대한 흑룡의 위용을 펼치며 똬리를 틀었다. 칠흑 같은 비늘과 독기의 장막이 이미스, 주빈, 벨스고르 아퀼라 대공의 앞을 든든하게 가로막았으나—"
          },
          {
            "type": "dialogue",
            "speaker": "evil-afterimage",
            "text": "\"크흐흐…… 하하하하! 이제야 좀 재미있어지는군. 어디, 그 잘난 신념이 청염 속에서 얼마나 버티나 끝까지 구경해 주마!\" (악의 잔상)"
          },
          {
            "type": "narration",
            "text": "첫 번째 파편 에레티치(악의 잔상)의 손에 들린 금쇄창이 허공을 가를 때마다, 쏟아져 나오는 청염의 불길은 실로 대단했다. 거대한 흑룡의 두꺼운 비늘 위로 시퍼런 불꽃이 뱀의 혀처럼 들러붙으며 타올랐고, 닿는 곳마다 독기와 물안개조차 순식간에 증발해 버렸다."
          },
          {
            "type": "dialogue",
            "speaker": "evil-afterimage",
            "text": "\"잿더미가 되어 가는 저 꼴을! 아버지시여, 이 얼마나 황홀하고 아름다운 광경이옵니까!\" (악의 잔상)"
          },
          {
            "type": "narration",
            "text": "도감의 무너진 석조 벽면 너머로 약초와 침향의 쌉싸름한 내음과 보랏빛 사술의 연기가 물안개를 찢고 동시에 밀려들었다. 무자치와 비바리들이 마침내 전장에 합류해 흑룡의 옆구리를 지키고 섰으나, 금쇄창 끝에서 뿜어져 나오는 시퍼런 업화는 그 기세가 조금도 꺾이지 않은 채 뱀성의 하늘을 집어삼킬 듯 거세게 타올랐다."
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"제발…… 이대로 질 순 없다…….\" (이미스)"
          },
          {
            "type": "narration",
            "text": "이미스가 카타나 사쿠라이를 꽉 움켜쥔 가운데, 악의 잔상은 \"하하하하! 도망쳐 봐라, 쥐새끼들.\"이라며 조롱을 퍼부었다.",
            "quotes": [
              {
                "speaker": "evil-afterimage",
                "text": "\"하하하하! 도망쳐 봐라, 쥐새끼들.\""
              }
            ]
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"사신…… 이 쒸…… 좀 도와주던지 이럴 때…….\" (주빈)"
          },
          {
            "type": "narration",
            "text": "도망치던 벨스고르 역시 다시 검을 고쳐 잡고 악의 잔상을 향해 돌격했다."
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"그냥 나도 죽겠소!!!\" (벨스고르)"
          },
          {
            "type": "heading",
            "text": "6. 뱀신 살무사의 최후"
          },
          {
            "type": "narration",
            "text": "그러나 전황은 이미 걷잡을 수 없이 기울어 있었다. 기절한 살무사에게 다가간 악의 잔상을 보며, 주빈은 다급하게 이동 마법진을 전개해 살무사를 상왕의 백궁으로 날려 보내려 시도했다. 하지만 악의 잔상이 \"죽어라, 어린 것아!\"라며 벨스고르와 주빈을 걷어차고 파이어볼트를 쏘아대며 그 시도를 무참히 꺾어 버렸다.",
            "quotes": [
              {
                "speaker": "evil-afterimage",
                "text": "\"죽어라, 어린 것아!\""
              }
            ]
          },
          {
            "type": "narration",
            "text": "뼈와 혼까지 태워 버리는 지독한 청염의 파동과 매캐한 유황 연기가 숨통을 완전히 틀어막는 순간—타들어 가는 비늘 냄새와 뱀성의 무너지는 잔향 너머로, 끝내 귀인 셋 모두의 두 눈이 무겁게 감겼다."
          },
          {
            "type": "dialogue",
            "speaker": "evil-afterimage",
            "text": "\"귀인들아, 나에게 오고자 하는 녀석은 없나. 아쉽게 베아트리체는 없군, 그 싸가지 없는 녀석 말이야.\" (악의 잔상)"
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"죽어!!!!!!\" (벨스고르)"
          },
          {
            "type": "narration",
            "text": "악의 잔상이 다시금 거대한 불구덩이 「불의 심판」을 소환해 살무사의 머리 위를 강타하려 하자, 주빈이 막아서고 이미스 또한 살무사의 앞을 몸으로 가로막았다."
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"있을 거 같으냐…….\" (이미스)"
          },
          {
            "type": "narration",
            "text": "귀인들은 처절하게 저항했으나, 끝내 악의 잔상의 손길을 막아내지 못했다. 악의 잔상은 쓰러진 살무사의 가슴에 손을 찔러 넣어 심장을 꺼내어 그대로 삼켜 버렸다."
          },
          {
            "type": "dialogue",
            "speaker": "evil-afterimage",
            "text": "\"잘 발버둥 쳐라, 바보놈들 큭큭큭. 그리고 베아트리체에게 전달하거라.\" (악의 잔상)"
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"뱀신……!!!\" (이미스)"
          },
          {
            "type": "narration",
            "text": "그 참혹한 광경을 끝으로 악의 잔상은 자취를 감추었고, 칠흑 같은 어둠과 멀어지는 불길의 여운 속에서 의식을 잃어 가던 세 귀인의 절규만이 폐허가 된 뱀성을 울렸다."
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"아니, 저 미친 잔상이!!!!\" (벨스고르)"
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"제발 눈을 떠라…….\" (이미스)"
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"이 시발…….\" (주빈)"
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"나에게 아천세계를 전수한다고 약속했지 않나……!!!\" (이미스)"
          },
          {
            "type": "heading",
            "text": "7. 식어 가는 숨결과 마지막 유언"
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"……안 돼…… 이대로 쓰러질 순…….\" (이미스)"
          },
          {
            "type": "narration",
            "text": "이미스가 끝내 무거운 눈꺼풀을 감았을 때, 주빈은 용사의 긍지로 간신히 몸을 일으켜 세웠다. 그 희미한 기척 속에서, 숨이 꺼져 가던 뱀신 살무사의 갈라진 입술이 마지막으로 열렸다."
          },
          {
            "type": "dialogue",
            "speaker": "bien-salmosa",
            "text": "\"……어째서…….\" (살무사)"
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"없다…….\" (이미스)"
          },
          {
            "type": "narration",
            "text": "이미스가 여의주를 꽉 움켜쥐며 남은 기운을 받아 다시 몸을 일으키자, 살무사는 식어 가는 눈동자로 허공을 응시하며 쓸쓸하고도 짧은 후회를 남겼다."
          },
          {
            "type": "image",
            "src": "assets/img/logs/salmosa-last-moment.webp",
            "text": "피를 흘리며 마지막 숨을 내쉬는 살무사"
          },
          {
            "type": "dialogue",
            "speaker": "bien-salmosa",
            "text": "\"……이럴 줄 알았으면… 7번대나 5번대에게…… 좀 잘해 줄 걸 그랬어……….\" (살무사)"
          },
          {
            "type": "dialogue",
            "speaker": "bien-salmosa",
            "text": "\"내가 죽으면…… 그놈들 유리병…….\" (살무사)"
          },
          {
            "type": "heading",
            "text": "8. 차가워진 뱀신과 마지막 당부"
          },
          {
            "type": "narration",
            "text": "폐허가 된 도감의 찬 공기 속에서, 쓰러진 살무사의 체온이 점점 차갑게 식어 가고 있었다. 다급해진 이미스가 품에서 환신의 성물을 외치며 꺼내 들었다."
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"쿠링 다이스……!!!!\" (이미스)"
          },
          {
            "type": "narration",
            "text": "그러나 이미스의 간절한 외침에도 [쿠르르 다이스는 하얀색이다.] 이제는 그 어떤 빛도, 신격의 응답도 돌아오지 않는 차가운 침묵뿐이었다."
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"제발…….\" (이미스)"
          },
          {
            "type": "narration",
            "text": "이미스는 절박한 심정으로 쿠링의 다이얼이라도 꺼내 들어 보았고, 주빈 역시 살무사를 살릴 방법을 찾기 위해 오감을 곤두세워 주변을 더듬었다. 바로 그 순간, 피투성이가 된 뱀신 살무사가 마지막 남은 숨을 몰아쉬며 가느다란 목소리를 쥐어짰다."
          },
          {
            "type": "dialogue",
            "speaker": "bien-salmosa",
            "text": "\"빌어먹을 종막 녀석…… 놈이…… 뱀의 똬리를 불태운다 해도, 이 늪의 어둠과 묵천의 원한은 네놈의 발목을 끝까지 물고 늘어질 것이다…….\" (살무사)"
          },
          {
            "type": "dialogue",
            "speaker": "bien-salmosa",
            "text": "\"그리고 이미스… 네놈이 나가를 지켜라…… 넌…… '용'이야…….\" (살무사)"
          },
          {
            "type": "narration",
            "text": "그 말이 끝남과 동시에, 정신을 차리고 간신히 몸을 일으킨 벨스고르 아퀼라 대공이 주변을 둘러보며 뱀신의 이름을 찾았다."
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"커억. 뱀신…….\" (벨스고르)"
          },
          {
            "type": "narration",
            "text": "그러나 대공의 부름에 돌아오는 대답은 없었다. 비연 살무사가 사망하였고, 그의 육신은 흩어지는 불티와 함께 서서히 산화해 갔다."
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"아…….\" (주빈)"
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"뱀신이여… 내가 그 숭고한 의지를 이어받겠다.\" (이미스)"
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"뱀신!!!!!!!!\" (벨스고르)"
          },
          {
            "type": "narration",
            "text": "털썩."
          },
          {
            "type": "narration",
            "text": "마지막 절규마저 잦아든 무너진 도감 한가운데, 힘없이 주저앉은 세 귀인의 곁으로 깊은 정적만이 무겁게 내려앉았다."
          }
        ]
      },
      {
        "id": "aslan-library-voice",
        "category": "side",
        "chapter": "아스란 개인 세션 — 옮겨간 각인과 뇌성의 꿈",
        "session": "서고에서 들린 소리",
        "participants": [
          "아스란"
        ],
        "lines": [
          {
            "type": "heading",
            "text": "배경"
          },
          {
            "type": "narration",
            "text": "보호 숙소에서 잠든 아스란이 검은 대리석의 서고로 빨려 들어갔다."
          },
          {
            "type": "heading",
            "text": "조우 및 이상 현상"
          },
          {
            "type": "narration",
            "text": "볼로 옮겨간 흉터(각인)와 손등의 검은 인장이 반응했다. 정체불명의 목소리가 ‘서사침식’으로 인한 기억과 흔적의 왜곡을 경고했다."
          },
          {
            "type": "heading",
            "text": "판정 및 전개"
          },
          {
            "type": "narration",
            "text": "아스란은 『금제의 묵시록』의 보조를 받아 ‘붉은 류’를 일깨웠다."
          },
          {
            "type": "dice",
            "text": "기류 공명 판정 19 (대성공)"
          },
          {
            "type": "heading",
            "text": "결과 및 보상"
          },
          {
            "type": "result",
            "text": "간섭의 서고와 빈 석판을 파괴하고 귀환했다."
          },
          {
            "type": "narration",
            "text": "볼의 각인이 안정화되어, 이후 서사침식의 간섭이 일어나면 경고하고 저항한다."
          },
          {
            "type": "loot",
            "text": "1회용 영창 「붉은 류의 뇌격」 획득. 적중 시 마력 보정 +3, 감전 및 경직 부여."
          },
          {
            "type": "heading",
            "text": "복선"
          },
          {
            "type": "narration",
            "text": "사라져 간 목소리는 남부 간다르의 뇌성이 울리는 전장에서의 재회를 예고했다."
          }
        ]
      },
      {
        "id": "jubin-morning-walk",
        "category": "side",
        "date": "여신력 1788년 1월 2일",
        "session": "주빈의 아침 산책",
        "participants": [
          "주빈(건틀릿)",
          "클로비스",
          "얄다바오트(죽음의 낫)",
          "(신규 합류/조우) 뭉게구름을 풍기는 학자"
        ],
        "cast": [
          "삿갓 쓴 행인",
          "겁에 질린 꼬마",
          "팔부신군 제8번대 마허라 제7석 '겟쇼우(月影)'"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 암행 사거리 및 서쪽 뒷골목"
          },
          {
            "type": "heading",
            "text": "1. 주빈의 아침 산책과 검은 그을음"
          },
          {
            "type": "narration",
            "text": "아스라한 아침 안개가 걷힌 암행 사거리에 나온 주빈이 바닥 곳곳에 남은 검은 그을음 자국을 발견한다."
          },
          {
            "type": "narration",
            "text": "삿갓 쓴 행인의 경고에도 불구하고 주빈은 손끝에서 주력을 일으켜 그을음을 자극하고, 이내 자국을 밟아 서쪽 뒷골목으로 이어지는 붉은 선과 침식의 망령 2구를 깨워낸다."
          },
          {
            "type": "heading",
            "text": "2. 첫 번째 충돌과 클로비스의 치유"
          },
          {
            "type": "narration",
            "text": "망령들의 기습에 피를 흘리며 뒷골목으로 도주한 주빈(HP 14/20) 앞에, 짙은 꽃향기를 풍기는 여인 클로비스가 나타난다."
          },
          {
            "type": "result",
            "text": "클로비스가 엑스트라 힐링을 시전해 주빈의 상처를 완전히 회복시킨다(HP 20/20)."
          },
          {
            "type": "heading",
            "text": "3. 암행 사거리 교전 — 망령 2구 토벌"
          },
          {
            "type": "narration",
            "text": "주빈과 클로비스가 사거리로 돌아오자, 망령들이 죄 없는 꼬마를 노리고 있었다."
          },
          {
            "type": "combat",
            "text": "얄다바오트가 두꺼운 죽음의 낫을 들고 꼬마 앞을 가로막아 서며 망령의 반격(공격력 6)을 대신 받아낸다(HP 10/20)."
          },
          {
            "type": "combat",
            "text": "직후 주빈을 향해 쇄도하던 망령을 뭉게구름을 풍기던 학자가 장검으로 베어내며 큰 타격을 입힌다."
          },
          {
            "type": "result",
            "text": "크리티컬 발생: 주빈이 주력을 폭발시켜 망령 하나를 제압하고 흡수하는 데 성공, 망령은 작은 검버섯 형상의 주령이 되어 주빈의 어깨에 안착한다."
          },
          {
            "type": "subheading",
            "text": "전리품 (행운 수습 결과)"
          },
          {
            "type": "loot",
            "text": "얄다바오트 (행운 4): 그을린 망령의 잿주머니 [일반 / 소모품]"
          },
          {
            "type": "loot",
            "text": "클로비스 (행운 2): 찢어진 고서의 갈피 [일반 / 단서·재료]"
          },
          {
            "type": "loot",
            "text": "주빈 (행운 1): 작은 검버섯의 포자 가루 [일반 / 소모품]"
          },
          {
            "type": "heading",
            "text": "4. 백면의 자객 '겟쇼우(月影)'와의 조우"
          },
          {
            "type": "narration",
            "text": "일대가 정리되고 울음을 터뜨린 꼬마가 클로비스의 품에 안겨 감사를 전하던 찰나, 사거리 처마 너머에서 일행을 지켜보는 차가운 시선이 느껴진다."
          },
          {
            "type": "narration",
            "text": "순식간에 터진 새하얀 연막 속에서 누군가 일행의 곁을 스쳐 지나갔고, 연기가 걷히자 하얀 천에 감싼 긴 물건(혈명검)을 손에 든 새하얀 가면의 자객이 모습을 드러낸다."
          },
          {
            "type": "narration",
            "text": "그는 자신을 팔부신군 제8번대, 마허라 제7석 '겟쇼우(月影)'라 밝히며 혈명검은 마허라 분대가 보관한다고 선언한다."
          },
          {
            "type": "narration",
            "text": "등에 가로로 깊은 자상을 입었음에도 겟쇼우는 민첩한 몸놀림으로 얄다바오트의 하얀 물건을 챙겨 안개 너머로 자취를 감춘다."
          }
        ]
      },
      {
        "id": "phillips-missing-star",
        "category": "side",
        "session": "사라진 별과 고독",
        "participants": [
          "필립스"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "시점 및 배경 — 보호 숙소의 비극 이후, 서부 카르빈 성채로 향하는 가도의 밤\n주요 테마 — 상실과 고독, 꺼지지 않은 불씨, 재회의 의지"
          },
          {
            "type": "heading",
            "text": "1. 빈자리의 온기"
          },
          {
            "type": "narration",
            "text": "참백궁의 상첩실에서도, 서부 카르빈으로 향하는 낡은 마차 안에서도 유독 필립스의 등 뒤가 서늘하게 비어 있었다. 도도하고 깐깐하게 굴면서도 위험이 닥치면 가장 먼저 앞을 가로막아 주던 귀인 메피스타. 그녀의 부재가 낯선 차원의 찬 바람을 타고 뼛속까지 시리게 파고들었다."
          },
          {
            "type": "narration",
            "text": "보호 숙소의 검붉은 바닥 위에서 부여잡았던 그녀의 건틀릿은 아직도 차갑다. 상왕 파르바티 살사가 손아귀에 띄워 보였던 불타는 12개의 구슬이 분명 죽지 않았다는 증거처럼 눈앞에 어른거렸지만, 정작 등 뒤는 공허하기만 했다."
          },
          {
            "type": "narration",
            "text": "탐욕스럽고 오만한 내면을 단정한 외모와 화려한 화술로 감추던 예전과 달리, 모든 것이 타 버린 재이자 불타 버린 시체처럼 필립스는 그저 상황을 담담히 받아들일 뿐이었다. 언젠가 아내를 죽인 그들을 완전히 잿더미로 만들기 위해."
          },
          {
            "type": "narration",
            "text": "그는 메피스타의 차가운 건틀릿을 양팔에 찬 채, 마치 그녀가 곁에 있는 것처럼 빈자리를 묵묵히 버텨 냈다."
          },
          {
            "type": "heading",
            "text": "2. 식지 않은 잔향과 그을린 양피지"
          },
          {
            "type": "narration",
            "text": "바로 그 순간, 차가운 쇳덩이에 불과했던 건틀릿 안쪽에서 미세하지만 분명한 온기와 낮은 공명이 팔목을 타고 스며들었다. 손등의 검은 인장이 화답하듯 희미한 붉은빛을 토해 냈고, 창밖의 바람이 숨을 죽인 듯 멎었다."
          },
          {
            "type": "narration",
            "text": "짙은 쇠 냄새와 피비린내를 밀어내는 따뜻하고 맑은 홍차의 잔향이 코끝을 스치며, 텅 빈 허공에서 익숙하고 도도한 목소리가 들려왔다."
          },
          {
            "type": "dialogue",
            "text": "“……여전히, 참 못나게도 혼자 서 있군요.”"
          },
          {
            "type": "narration",
            "text": "환청처럼 스쳐 간 목소리가 밤안개 속으로 흩어지고 건틀릿이 다시 식었을 때, 금속 틈새로 타지 않고 남은 얇은 양피지 조각 하나가 필립스의 손바닥 위로 떨어졌다. 상왕의 손아귀에서 타오르던 구슬의 빛깔과 닮은 그을음 위로, 익숙한 필체가 단 한 줄을 남기고 있었다."
          },
          {
            "type": "dialogue",
            "text": "「동부 마허라의 달빛은, 아직 내 목숨을 베지 못했다.」"
          },
          {
            "type": "heading",
            "text": "3. 다시 뛰기 시작하는 심장"
          },
          {
            "type": "dialogue",
            "text": "필립스: “으음···, 이게 뭐지.”"
          },
          {
            "type": "narration",
            "text": "스스로가 미쳤다고 자조하며 낙담한 채 양피지 조각을 내려다보는 필립스. 과거의 과오를 청산하라는 말인지, 현재의 의지를 다시 불태우라는 것인지, 아니면 모든 것을 잊고 미래로 나아가라는 것인지 알 수 없었다."
          },
          {
            "type": "narration",
            "text": "그러나 조각 가장자리에 마지막으로 남아 있던 홍차의 잔향이 희미한 불씨의 온기처럼 손끝을 찔렀다. 망설이는 남편을 향해 똑바로 보라고 다그치는 듯한 감각이었다."
          },
          {
            "type": "dialogue",
            "text": "필립스: “흐흐···.”"
          },
          {
            "type": "narration",
            "text": "이내 일행들 사이에서 예전 특유의 의미심장한 미소가 필립스의 입가에 번졌다. 그는 그을린 양피지 조각을 품속 가장 깊은 안주머니에 밀어 넣었다. 멈춰 버렸던 줄만 알았던 시체의 심장이 다시 뛰기 시작했다."
          },
          {
            "type": "narration",
            "text": "아내를 다시 만나러 가는 길에 꽃단장을 안 할 수는 없는 노릇이다. 그때는 닿지 못했던 완전한 마염존속(魔炎尊屬)이 되어, 자신을 이겼던 스틱스 아이루스를 뛰어넘겠다는 의지가 다시금 필립스의 온몸을 감쌌다."
          },
          {
            "type": "heading",
            "text": "여담 정산 및 획득 내역"
          },
          {
            "type": "loot",
            "text": "은갈퀴 팬던트 [준서사] — 메피스타를 기억하는 자가 착용하는 그녀의 목걸이. 지능 +2 / 민첩 +2."
          },
          {
            "type": "loot",
            "text": "유지 단서 — 그을린 양피지 조각 (「동부 마허라의 달빛은, 아직 내 목숨을 베지 못했다.」)"
          },
          {
            "type": "result",
            "text": "서사 변화 — 상실과 체념에서 벗어나 완전한 마염존속으로 도약하고 스틱스 아이루스를 뛰어넘겠다고 다짐하며, 재회의 의지를 다시 불태운다."
          }
        ]
      },
      {
        "id": "lapis-white-deer",
        "category": "side",
        "session": "백록의 온유",
        "participants": [
          "라피스 (개인 세션)",
          "아기룡 에리스"
        ],
        "cast": [
          "상왕 파르바티 살사",
          "엔젤릭버스터(천상의 수호자들)",
          "하늘나루 선착장 관리인",
          "가루다 성채 경비병·공무원",
          "운해 정원 문지기들",
          "영롱한 백록(白鹿)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 참백궁(백옥 회랑 ~ 하늘나루 선착장) → 상공 가루다 공중성채(부유도 관문 ~ 운해 정원 호숫가)"
          },
          {
            "type": "heading",
            "text": "1. 레거시의 부화와 하늘색 번류 ‘에리스’"
          },
          {
            "type": "narration",
            "text": "서부 카르빈 성채로 향하는 길목의 고요한 틈, 라피스가 과거의 세계에서 레거시로 간직해 온 「알」에 균열이 생겼다. 껍데기를 깨고 태어난 것은 맑은 하늘색 번류(雷)의 스파크를 뿜어내는 아기룡이었다."
          },
          {
            "type": "narration",
            "text": "라피스가 자연스럽게 “에리스”라는 이름을 불러 주며 머리 위의 알껍데기를 치워 주고 검은 인장이 새겨진 오른손을 얹자, 인장과 아기룡의 심장이 따뜻하게 공명하며 첫 각인이 이루어졌다."
          },
          {
            "type": "heading",
            "text": "2. 삼천의 공후와 백록의 전언"
          },
          {
            "type": "narration",
            "text": "배고파하는 에리스를 위해 라피스는 엔젤릭버스터들과 상왕 파르바티 살사에게 우유를 구했다. 상왕은 뇌성의 레거시를 품은 아이에게 일반 젖은 해롭다며 임시방편으로 영목에서 맺힌 ‘천상의 이슬젖’을 내어 주었다. 에리스가 삼천세계의 탁한 공후(空候)에 적응하려면 가루다 공중성채에 사는 영롱한 백록(白鹿)의 젖이 반드시 필요하다는 전언을 남긴 뒤 잠이 들었다."
          },
          {
            "type": "heading",
            "text": "3. 하늘길 개방과 가루다 공중성채 도착"
          },
          {
            "type": "narration",
            "text": "라피스는 백금갑옷을 챙겨 입고 지능 판정(14/20 성공)으로 교통편을 파악한 뒤, 상왕의 부재를 틈타 엔젤릭버스터에게 하늘길 이용을 부탁했다."
          },
          {
            "type": "result",
            "text": "부분 성공(10/20)으로 공식 호송 대신 동쪽 끝 ‘하늘나루’ 정기 비공정에 오를 수 있는 임시 하늘나루 통행패를 받았다. 라피스는 관리인의 허락을 얻어 정기선에 탑승해 가루다 공중성채에 무사히 도착했다."
          },
          {
            "type": "heading",
            "text": "4. 운해 정원의 영기와 백록과의 조우"
          },
          {
            "type": "narration",
            "text": "성채 경비병과 공무원에게서 백록이 상층부 ‘운해 정원’에 머문다는 단서를 얻었다. 라피스는 입구 문지기들에게 상왕의 정식 통행패와 기사단의 묵인패를 내보이고 에리스의 사정을 설명해 출입을 허가받았다. 백록은 정원 가장자리에 스며든 서사침식의 기운 때문에 깊은 숲으로 숨은 상태였다."
          },
          {
            "type": "narration",
            "text": "라피스는 탁한 침식의 안개와 대비되는 맑은 영적 기운을 감지해 숲 깊숙한 곳으로 향했다. 은빛 안개가 깔린 호숫가에서 물을 마시는 영롱한 백록과 마주했다."
          },
          {
            "type": "heading",
            "text": "5. 호법과 백록젖 수유"
          },
          {
            "type": "narration",
            "text": "라피스는 겁먹은 에리스를 안심시키며 직접 인사를 나누도록 영수 앞에 살포시 내려놓았다. 에리스의 맑은 번류와 백록의 영기가 공명하며 경계가 풀리자 백록은 스스로 앞다리를 접고 엎드려 곁을 내어 주었다."
          },
          {
            "type": "narration",
            "text": "라피스는 두 존재의 시간을 방해하지 않도록 한 걸음 물러서서 호법(護法)의 자리를 지켰다. 백록젖을 삼킨 에리스는 가슴속 깊은 울림과 함께 불안정한 스파크가 또렷하고 투명하게 가라앉으며 공후 적응을 마쳤다. 감사의 예를 올린 라피스와 에리스를 배웅한 백록은 은빛 숨결을 남기고 안개 속으로 자취를 감추었다."
          },
          {
            "type": "heading",
            "text": "여담 종료 시점 상태 요약"
          },
          {
            "type": "result",
            "text": "현재 위치 — 상공 가루다 공중성채, 운해 정원 깊은 숲의 호숫가."
          },
          {
            "type": "narration",
            "text": "아기룡 에리스 (하늘색 번류) — 이름 각인과 삼천세계 공후 적응 완료. 배부름, 기분 최상. 검은 인장과 공명하며 번류의 빛과 파동이 안정되었다."
          },
          {
            "type": "loot",
            "text": "보유 아이템 — 임시 하늘나루 통행패, 천상의 이슬젖 (백옥 병)."
          },
          {
            "type": "narration",
            "text": "남겨진 단서 — 운해 정원 가장자리에 스며든 서사침식의 안개."
          }
        ]
      },
      {
        "id": "karbin-ivory-tower",
        "category": "side",
        "session": "지하 상아탑",
        "date": "여신력 1788년 1월 4일 밤",
        "participants": [
          "라피스(아기룡 에리스 동행)",
          "얄다바오트(얄타퀴드)",
          "역왕"
        ],
        "cast": [
          "청사신 알고르 펫사"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 제7번대 서부 카르빈 성채 내부 → 지하 「금단의 상아탑」 최하층"
          },
          {
            "type": "heading",
            "text": "1. 카르빈 성채 재회와 상아탑 개방"
          },
          {
            "type": "narration",
            "text": "가루다 공중성채에서 돌아온 라피스와 얄다바오트 앞에 백궁 보고를 마친 청사신 알고르 펫사가 나타났다. 펫사는 얄다바오트의 이름을 ‘얄티오 바우트’로 헷갈렸으나 곧 바로잡았고 라피스를 동료로 확인했다."
          },
          {
            "type": "narration",
            "text": "갑골왕 바란사가의 유언에 따라 국고의 일부인 지하 「금단의 상아탑」 열람을 허락받은 일행은 펫사의 청염 등불을 따라 최하층 서고로 내려갔다."
          },
          {
            "type": "heading",
            "text": "2. 도서 탐색과 서사침식의 진실"
          },
          {
            "type": "dice",
            "text": "역왕의 탐색 — 지능 12/20 성공."
          },
          {
            "type": "result",
            "text": "역왕은 서사침식의 본질이 세계의 파괴가 아니라 모든 이야기에 ‘완결된 결말’을 강제하려는 명(冥)의 지배자의 의지임을 확인했다. 「열 개의 열쇠(검은 인장)」와 「나락의 옥좌」가 핵심 단서로 떠올랐다."
          },
          {
            "type": "narration",
            "text": "라피스는 사계·명계·암·혈계의 금서가 의도적으로 한곳에 묶여 봉인된 사실을 알아냈다. 혈계의 잔향은 동부의 달빛 아래에, 암의 그림자는 나락의 옥좌에 이어져 있었다. 열 개의 열쇠(검은 인장) 중 하나가 공명하면 중앙 기록보관함이 열린다는 기록도 발견했다."
          },
          {
            "type": "heading",
            "text": "3. 심층 독파와 남은 과제"
          },
          {
            "type": "narration",
            "text": "고서와 갑골 석판을 독파한 라피스는 서사침식의 목적이 자유 의지를 꺾는 ‘만상종결(萬象終結)’이며, 이를 거부할 수 있는 것은 열 개의 미완성된 열쇠(검은 인장)뿐이라는 결론에 이르렀다."
          },
          {
            "type": "narration",
            "text": "펫사가 서사침식의 잔향을 우려해 만류하는 가운데 일행의 시선은 중앙 대리석 탁자 위의 「푸른 빛의 기록보관함」으로 향했다."
          },
          {
            "type": "heading",
            "text": "현재 상태 요약"
          },
          {
            "type": "result",
            "text": "위치 — 서부 카르빈 성채 지하 「금단의 상아탑」 최하층."
          },
          {
            "type": "narration",
            "text": "핵심 단서 — 만상종결(강제된 결말), 열 개의 열쇠(검은 인장), 나락의 옥좌, 동부의 달빛 아래 혈계의 잔향."
          },
          {
            "type": "result",
            "text": "다음 목표 — 중앙 대리석 탁자 위의 푸른 빛의 기록보관함을 조사한다."
          }
        ]
      },
      {
        "id": "dreaming-one",
        "category": "extra-dimensional",
        "session": "꿈꾸는 자",
        "date": "여신력 1788년 1월 4일 새벽녘",
        "participants": [
          "이미스",
          "클로비스",
          "헤르메스"
        ],
        "cast": [
          "쿠링 쿠르르"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 꿈결(유화선파) → 거대한 눈보라의 설산 → 설산 꼭대기(오로라의 중심)"
          },
          {
            "type": "heading",
            "text": "1. 유화선파와 설산의 혹한"
          },
          {
            "type": "narration",
            "text": "차가운 현실의 감각이 멀어지고 몽환적인 꿈결 한가운데에서 이미스, 클로비스, 헤르메스가 조우했다. 어둠 너머로 눈이 시릴 만큼 밝은 유화선파(油畫線波)가 일렁였으나, 찰나의 파동과 함께 꿈에서 억지로 깨어난 듯한 서늘함이 전신을 감쌌다."
          },
          {
            "type": "narration",
            "text": "거대한 눈보라의 설산이 펼쳐졌고 눈발을 헤치고 나타난 눈보라 늑대(서리발 자칼) 두 마리가 세 사람을 에워쌌다."
          },
          {
            "type": "heading",
            "text": "2. 설원의 교전과 오로라의 현현"
          },
          {
            "type": "combat",
            "text": "헤르메스의 마도총 사격에 서리발 자칼 A가 비명을 지르며 무너졌다. 이미스가 순식간에 파고들어 발도로 처치했다."
          },
          {
            "type": "narration",
            "text": "죽은 자칼의 서린 피가 눈밭 위로 흩뿌려지자 눈보라가 잦아들고 유화선파를 닮은 오로라가 펼쳐졌다. 남은 서리발 자칼 B는 그 틈을 타 설원 너머로 도주했다."
          },
          {
            "type": "narration",
            "text": "세 사람의 검은 인장은 설산 꼭대기에서 솟구친 오로라에 공명했다. 정상에 도착하자 연보랏빛 향취를 품은 구르미(구름)가 피어올랐다."
          },
          {
            "type": "heading",
            "text": "3. 쿠링 쿠르르와의 조우와 조사"
          },
          {
            "type": "narration",
            "text": "구르미 속에서 복슬한 귀를 지닌 신격 쿠링 쿠르르가 나타났다. 그는 ‘변경백’을 언급하며 네임드가 귀인의 혼으로 수육한 우연에 흥미를 보였다. 이미스와 악수하며 그녀가 자신을 기억하는 이미스 본인임을 확인했다."
          },
          {
            "type": "narration",
            "text": "이미스는 기억이 조금 끊겨 있다고 털어놓았다. 아버지가 다루었던 사계(四季) 계열의 힘과 명계, 암(暗), 혈계(血界)를 살피고 특이하다는 감상을 남겼다. 쿠링 쿠르르는 이미스에게 깃든 기운을 살피며 끊어진 실마리는 언젠가 다시 이어질 것이라고 위로했다."
          },
          {
            "type": "heading",
            "text": "4. 종막에 대한 경고와 가호"
          },
          {
            "type": "narration",
            "text": "쿠링 쿠르르는 지고(갑골왕 바란사가)의 산화를 씁쓸해하며 그의 진언을 신뢰할 수 있다고 말했다. 청염(靑炎)의 악마 코사키가 삼천세계 내부로 흘러들었으며, 그 악마가 종막일 가능성이 있다고 경고했다."
          },
          {
            "type": "loot",
            "text": "쿠링 쿠르르는 이미스에게 소통용 다이얼을 건넸다. 화룡 역시 많은 경험이 있을 터이니 귀인 일행이 산으로 가는 것을 막아 달라고 당부했다."
          },
          {
            "type": "narration",
            "text": "세 사람에게 아기곰자리의 가호를 내린 쿠링 쿠르르는 끝이 아무리 험하더라도 당당히 걸어가라고 응원한 뒤 현실의 삼천세계로 배웅했다."
          },
          {
            "type": "heading",
            "text": "비차원 여담 정산 요약"
          },
          {
            "type": "loot",
            "text": "획득 아이템 — 쿠링 쿠르르의 다이얼 (이미스, 쿠링 쿠르르와 소통 가능)."
          },
          {
            "type": "result",
            "text": "적용 버프 — 아기곰자리의 가호 (이미스, 클로비스, 헤르메스)."
          },
          {
            "type": "narration",
            "text": "핵심 단서 — 지고의 진언은 신뢰할 수 있다. 코사키는 삼천세계로 흘러들었으며 종막일 가능성이 있다. 이미스에게서 사계·명계·암·혈계와는 결이 다른 특이한 파동이 느껴졌다."
          },
          {
            "type": "combat",
            "text": "전투 기록 — 서리발 자칼 A 처치(헤르메스 사격과 이미스 발도), 서리발 자칼 B 도주."
          }
        ]
      },
      {
        "id": "dreaming-one-ii",
        "category": "extra-dimensional",
        "session": "꿈꾸는 자 II",
        "participants": [
          "라피스 아퀼라",
          "아스란",
          "이미스"
        ],
        "cast": [
          "쿠링 쿠르르",
          "서리발 자칼 두 마리"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 오로라가 흩날리는 설산 중턱 → 오로라가 번지는 설산 정상."
          },
          {
            "type": "heading",
            "text": "1. 오로라가 흩날리는 설산"
          },
          {
            "type": "narration",
            "text": "찬란한 오로라가 흩날리는 설산 중턱에서 라피스 아퀼라와 아스란이 눈을 떴다. 두 사람은 오로라가 빛나는 설산 위쪽으로 올라 상부의 작은 설원 공터에 이르렀다."
          },
          {
            "type": "heading",
            "text": "2. 다이얼의 응답과 서리발 자칼 습격"
          },
          {
            "type": "narration",
            "text": "손끝의 다이얼이 맑은 파동으로 응답하는 찰나, 설산 중턱에서 얼음 결정을 털 끝에 매단 서리발 자칼 두 마리가 내려왔다."
          },
          {
            "type": "combat",
            "text": "라피스가 창을 휘둘러 서리발 자칼 A(피의 늑대)의 목덜미를 꿰뚫었다. 때마침 나타난 이미스도 발도로 마무리를 도왔다. 겁에 질린 자칼 B는 눈안개 속으로 달아났다."
          },
          {
            "type": "narration",
            "text": "라피스의 창술과 피 냄새를 감지한 마환수들은 경계를 조금 풀고 푸른 눈으로 일행과 다이얼을 응시했다."
          },
          {
            "type": "heading",
            "text": "3. 꿈결 오로라와 쿠링 쿠르르의 격노"
          },
          {
            "type": "narration",
            "text": "정상 부근에 이르자 꿈결의 오로라가 사방으로 번지며 신격 쿠링 쿠르르의 거대한 흉상이 모습을 드러냈다."
          },
          {
            "type": "narration",
            "text": "붉은 섬광에 휩싸인 쿠링 쿠르르는 마환수가 금지된 영약이며 검신의 아이를 살해하는 일도 불허한다고 호통쳤다. 힘을 합쳐도 모자랄 때 귀인들이 서로의 이익을 좇아 칼을 겨누고, 지금도 왕을 자처하는 두 귀인이 칼을 맞대고 있다고 질타했다."
          },
          {
            "type": "heading",
            "text": "4. 아퀼라의 서약과 마지막 진언"
          },
          {
            "type": "narration",
            "text": "라피스가 독수리의 의지를 타고난 호인으로서 답하자 쿠링 쿠르르는 격노를 거두었다."
          },
          {
            "type": "dialogue",
            "text": "“사람은 속일지라도 신을 속일 순 없을지어다.”"
          },
          {
            "type": "narration",
            "text": "쿠링 쿠르르는 금지된 영약인 마환수에 손대지 말라고 거듭 당부했다. 쿠링 쿠르르는 라피스에게 중차대한 도움이 필요할 때 손을 내밀어 조력하겠다고 약조했다."
          },
          {
            "type": "result",
            "text": "사명 — 삼천의 종막을 부르는 원흉 ‘아지랑이’의 불온한 불을 잠재울 것."
          },
          {
            "type": "result",
            "text": "핵심 병기 — 백궁(白宮)에 잠든 금합(金合)의 창. 불온한 불을 깨뜨릴 이 창을 다룰 적임자는 라피스다."
          },
          {
            "type": "narration",
            "text": "쿠링 쿠르르는 창을 얻을 방도를 스스로 찾고 귀인들이 반드시 힘을 합쳐야 한다고 당부했다."
          },
          {
            "type": "closing",
            "text": "마지막 진언이 끝나자 설산 정상을 감싸던 오로라와 연보랏빛 구르미가 걷혔다. 다이얼의 황금빛 잔열이 사그라들면서 현실의 삼천세계로 복귀하기 시작했다."
          },
          {
            "type": "heading",
            "text": "비차원 여담 정산 요약"
          },
          {
            "type": "combat",
            "text": "서리발 자칼 A 처치(라피스 창격, 이미스 마무리 지원) / 자칼 B 도주."
          },
          {
            "type": "narration",
            "text": "금기 — 마환수(금지된 영약)에 손을 대지 말 것.\n주요 계시 — 아지랑이를 잠재우기 위해 백궁에 잠든 금합의 창을 확보할 것.\n당부 및 기약 — 귀인들은 힘을 합쳐야 하며, 쿠링 쿠르르는 라피스를 조력하기로 약조했다."
          }
        ]
      },
      {
        "id": "extra-dimensional-dreamer-iii",
        "category": "extra-dimensional",
        "chapter": "비차원 여담",
        "session": "꿈꾸는 자 III",
        "date": "1788년 1월 23일",
        "participants": [
          "베아트리체 (히노우의 후손 되는 육을 가진 자)"
        ],
        "cast": [
          "환신 쿠링 쿠르르"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 눈보라가 잦아든 설산 정상 (오로라의 중심)"
          },
          {
            "type": "narration",
            "text": "획득 아이템: 쿠르르 다이스 (연백옥색의 주사위)"
          },
          {
            "type": "narration",
            "text": "적용 축복: 거대한 십자가의 수호성"
          },
          {
            "type": "heading",
            "text": "1. 설산 등반과 오로라의 재회"
          },
          {
            "type": "narration",
            "text": "희부연 눈보라를 가르며 사뿐히 설산을 오르던 베아트리체는, 능선 위에서 앞길을 막아선 서리발 자칼과 치열한 공방을 벌인 끝에 서리숨결로 녀석을 얼려 쓰러뜨렸다. 거센 눈발이 잦아든 설산 위로 에메랄드빛과 보랏빛 오로라가 펼쳐지며, 환신 쿠링 쿠르르가 모습을 드러냈다."
          },
          {
            "type": "dialogue",
            "speaker": "kuring",
            "text": "\"🐾 잘도 등반했군, 그 연약한 체구를 끌고 말이야.\""
          },
          {
            "type": "dialogue",
            "speaker": "",
            "text": "\"그래, 여기까지 잘 왔다. 히노우의 후손 되는 육을 가진 자여.\""
          },
          {
            "type": "heading",
            "text": "2. 쿠르르 다이스 하사"
          },
          {
            "type": "dialogue",
            "speaker": "kuring",
            "text": "\"🐾 백 마디 말보다, 지금의 자네에겐 이게 필요하겠지… 실질적으로\""
          },
          {
            "type": "narration",
            "text": "쿠링은 베아트리체에게 연백옥색의 주사위를 선사한다."
          },
          {
            "type": "narration",
            "text": "(주사위를 건네받는다.)"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"이것은…?\""
          },
          {
            "type": "dialogue",
            "speaker": "kuring",
            "text": "\"🐾 쿠르르 다이스, 나의 걸작 중 걸작이지.. 이걸 받고 뜻하는 바에 대해 날개를 펴라.\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"하하, 이리 큰손일 줄은. 처음 알았는데요? 이전 육들에 대해서와 종막에 대한 단서만 얻어도 본전이라 생각했는데.\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\" 쿠르르님의 뜻을 받듭니다.\""
          },
          {
            "type": "heading",
            "text": "3. 삼천세계의 위기와 아지랑이의 3하위 악마"
          },
          {
            "type": "dialogue",
            "speaker": "kuring",
            "text": "\"🐾 사태가 급박해졌다, 바로 내일 그 삼천이란 차원이 사라져도 이상할 게 없는 정도이지\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"코사키 그것이 역시 움직였나 보네요. 지금 함께하는 귀인은 클로비스인가요?\""
          },
          {
            "type": "dialogue",
            "speaker": "kuring",
            "text": "\"🐾 함께하는 귀인?… 무슨 뜻이지\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"코사키 그것이 자력으로 그리 큰 영향력을 못 행사하는 건 적명으로 충분히 알고 있어요.\""
          },
          {
            "type": "dialogue",
            "speaker": "kuring",
            "text": "\"🐾 좋을 대로 해라. 그 주사위는 환력이란 것을 먹어 치운다. 그 아지랑이의 악마가 데려온 3하위 악마를 먼저 처리하는 것을 목표로 해라… 그 주사위는 너희의 길을 밝혀 주기도 할 것이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"그럼 틀림없이 완전현현을 위해 빌붙고 있는 귀인이 있을 텐데. 여신 시해를 시도한 클로비스가 적절한 용의자 아니겠어요?\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"네, 쿠링님의 뜻대로.\""
          },
          {
            "type": "dialogue",
            "speaker": "kuring",
            "text": "\"🐾 적어도 지금, 클로비스는 악마와 함께하고 있지 않다……\" (이하 소실)"
          },
          {
            "type": "heading",
            "text": "4. 거대한 십자가의 수호성과 신탁"
          },
          {
            "type": "narration",
            "text": "거대한 십자가의 수호성이 베아트리체에게 감돈다. (주사위 판정: 745 / 808)"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"히노우의 후손 되는 육이라면… 그녀의 검을 배워야겠네요. 어디 있는지 아시나요?\""
          },
          {
            "type": "dialogue",
            "speaker": "kuring",
            "text": "\"🐾 환신 쿠링 쿠르르, 그대에게 신의 신탁을 내리지\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"…\" (예를 갖추며 허리를 숙인다.)"
          },
          {
            "type": "dialogue",
            "speaker": "kuring",
            "text": "\"🐾 잘 들어라, 그 주사위를 품고서… 아지랑이의 3악마를 꺼뜨리고 마지막 불씨까지 꺼뜨리거라…\""
          },
          {
            "type": "heading",
            "text": "5. 무장 및 성장 조언과 소멸"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"여기 있었다면 날개하고 무기는 챙겨 갈 생각이었는데 아쉽네요. 무리인가…\""
          },
          {
            "type": "dialogue",
            "speaker": "kuring",
            "text": "\"🐾 언젠가 만나게 되겠지.. 스스로의 무기를 만들거라… 네놈들은 공예라는 것을 할 수 있으니 재료만 있다면…\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\" 장비 이외에 스텟을 올릴 방법이 없을까요?\""
          },
          {
            "type": "dialogue",
            "speaker": "kuring",
            "text": "\"🐾 그 정진해야 할 뿐이지.. 렌쟌에서는 아직 비차원급 신기들을 얻을 수 있을 테니 그걸 노려 보아라\""
          },
          {
            "type": "narration",
            "text": "마지막 조언을 남긴 뒤, 쿠링 쿠르르의 모습은 에메랄드빛 오로라와 눈보라 속으로 서서히 아스라히 사라지며 여담이 종료되었다."
          }
        ]
      },
      {
        "id": "hermes-destruction-device-surgery",
        "category": "extra-dimensional",
        "session": "파괴장치 수술",
        "participants": [
          "헤르메스",
          "로던"
        ],
        "cast": [
          "강철 팔 수리공"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 우버 클래스 부둣바다판 (「녹슨 닻과 톱니」 야매 의체 공방 → 방파제 끝 로던의 연구소)"
          },
          {
            "type": "heading",
            "text": "1. 고향에서의 각성과 야매 의체 시술"
          },
          {
            "type": "narration",
            "text": "연보랏빛 향취의 꿈결에서 깨어난 헤르메스는 파돗바람과 돛, 낭만 럼주의 도시이자 고향인 우버 클래스 부둣바다판에서 눈을 떴다. 약한 생살로는 삼천세계의 위협을 버티기 어렵다고 판단한 그는 기계장치를 이식하기 위해 부두 뒤편 야매 의체 공방 「녹슨 닻과 톱니」로 향했다."
          },
          {
            "type": "narration",
            "text": "강철 팔 수리공에게 마취제 대신 공짜 럼주 한 병을 받고 외상으로 오토파츠 레그(기공 의족) 시술을 받았다."
          },
          {
            "type": "dice",
            "text": "파괴장치 시술 14 성공 — 투박하지만 튼튼한 기공 의족을 다리에 장착했다."
          },
          {
            "type": "heading",
            "text": "2. 스승 로던과의 재회와 이음새 제련 실패"
          },
          {
            "type": "narration",
            "text": "헤르메스는 새 다리로 기억을 더듬어(17 성공), 옛날 파괴장피술을 가르쳐 준 스승 로던의 연구소를 찾아갔다. 툴툴거리면서도 반가워하는 스승에게 오토파츠 레그의 정밀 조율을 맡겼으나, 공방에서 조잡하게 엮어 둔 내부 배선이 문제를 일으켰다."
          },
          {
            "type": "dice",
            "text": "1차 이음새 제련(D20) 실패 — 마력 회로가 과부하되어 불꽃과 증기가 튀었다. 정밀 조율은 중단됐고 그을음이 남았다."
          },
          {
            "type": "heading",
            "text": "3. 재제련 대성공과 스팀 부스터 특화"
          },
          {
            "type": "narration",
            "text": "회로를 통째로 갈아엎자는 헤르메스의 능청스러운 제안에 로던이 흔쾌히 응해 재제련에 돌입했다."
          },
          {
            "type": "dice",
            "text": "2차 이음새 재제련 D20 20 대성공 — 최상급 청동 코일과 절연 배선이 맞물려 기동력·내구도·파괴장피술 순환이 크게 강화된 완성형 오토파츠 레그가 탄생했다."
          },
          {
            "type": "loot",
            "text": "특화형 — 스팀 부스터(Steam Booster). 종아리 뒤쪽의 고압 증기 배기관을 이용해 순간 공중 기동, 급회피, 변칙적인 측면·배후 사격에 특화했다."
          },
          {
            "type": "heading",
            "text": "4. 가루가 되어 흩어지는 귀환"
          },
          {
            "type": "narration",
            "text": "특화형을 결정한 순간 헤르메스의 몸과 의족 끝에서 균열이 번졌다. 로던이 다급히 손을 뻗었으나 헤르메스는 고향의 짭조름한 바닷바람과 함께 고운 빛가루로 흩어져 현실의 삼천세계로 돌아왔다."
          },
          {
            "type": "heading",
            "text": "개인 여담 정산 요약"
          },
          {
            "type": "loot",
            "text": "획득·강화 장비 — 오토파츠 레그(대완성), 스팀 부스터 특화. 캐릭터 시트에는 서사급 스팀부스터 레그로 장착."
          },
          {
            "type": "result",
            "text": "판정 — 의족 시술 14 성공, 연구소 기억 더듬기 17 성공, 1차 이음새 제련 실패, 2차 재제련 20 대성공.\n결말 — 시술 및 특화를 마친 직후 빛가루가 되어 삼천세계 본편으로 복귀했다."
          }
        ]
      },
      {
        "id": "desert-creator-sand-castle",
        "category": "extra-dimensional",
        "session": "사막의 조물주",
        "participants": [
          "클로비스(클로비스 트리아)",
          "금갑 용기사 라피스 (아기룡 에리스 동행)"
        ],
        "cast": [
          "만라 (고대신이자 장난꾸러기 신)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 그라니칸의 사막, 아지랑이 너머의 ‘모래의 성’."
          },
          {
            "type": "heading",
            "text": "1. 그라니칸의 사막에서의 재회"
          },
          {
            "type": "narration",
            "text": "화기로운 꽃향기를 머금은 클로비스가 끝없는 황금빛 모래 사막에서 눈을 떴다. 뒤이어 깨어난 금갑 용기사 라피스와 함께 그리운 그라니칸의 사막임을 알아차렸다."
          },
          {
            "type": "narration",
            "text": "정오의 태양빛이 걷히며 명랑한 꼬마 모습의 고대신 만라가 등장했다. 클로비스는 망설임 없이 무릎을 굽혀 예를 갖추고 라피스와 오랜 재회의 인사를 나눴다."
          },
          {
            "type": "heading",
            "text": "2. 여신의 직함과 새로운 이름 ‘클로비스 트리아’"
          },
          {
            "type": "narration",
            "text": "만라는 의지를 꺾는 존재의 이름조차 모르는 상황에 혀를 찼다. 악마에게 봉인당한 착하고 무른 여신 샤리아의 자리를 대신해 ‘여신님’이 되어 보지 않겠느냐고 클로비스에게 제안했다."
          },
          {
            "type": "narration",
            "text": "만라는 가문명이 없던 클로비스에게 「클로비스 트리아」라는 이름을 붙여 주며 흡족해했다."
          },
          {
            "type": "heading",
            "text": "3. 부두교의 손과의 약조 및 가호 부여"
          },
          {
            "type": "narration",
            "text": "만라가 부두교의 손이 어떻게 도울 것인지 묻자, 클로비스는 위기나 필요한 순간에 아군이 되어 주고 지루한 생활 속 작은 여흥을 함께하자고 제안했다."
          },
          {
            "type": "narration",
            "text": "제안이 마음에 든 만라는 손바닥에서 황금 풍뎅이를 날려 클로비스의 머리 위에 안착시켰다. 클로비스에게 「고대신의 가호」를, 라피스의 품에 안긴 아기룡 에리스에게 「대지의 가호」를 내렸다."
          },
          {
            "type": "heading",
            "text": "결과 요약"
          },
          {
            "type": "loot",
            "text": "클로비스 — 「고대신의 가호」 획득. 서사급 사역마 황금 풍뎅이 등록. 여신 직함과 ‘클로비스 트리아’라는 이름을 제안받았다."
          },
          {
            "type": "result",
            "text": "아기룡 에리스 — 「대지의 가호」 획득."
          },
          {
            "type": "result",
            "text": "성립 약조 — 위기나 필요한 순간에 부두교의 손이 아군으로 합류해 여흥을 돕기로 했다."
          }
        ]
      },
      {
        "id": "getsou-moonlight-under-white-mask",
        "category": "side",
        "session": "백면(白面) 아래의 달빛",
        "participants": [
          "겟쇼우 (도란 / 팔부신군 제8번대 마허라 분대 제7석)"
        ],
        "cast": [
          "호인 레이바라(제8번대 신장)",
          "샹그리아 사사라키(부관)",
          "어떤 소녀",
          "라파엘라 및 1번대 일행",
          "푸른 오니 가면 문지기"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 배경 — 백궁 뒷골목 → 동부 마허라 성채 → 나락의 틈 · 나락의 눈"
          },
          {
            "type": "heading",
            "text": "1. 검신의 가호, 그리고 ‘겟쇼우’라는 이름"
          },
          {
            "type": "narration",
            "text": "아직 이름 없던 그림자 도란은 검신의 가호를 받으며 동부 마허라의 문을 두드렸다. 샹그리아 사사라키의 인도로 묵향과 서늘한 공기가 감도는 집무 장소에 들어선 그는 어린 나이에 동부 마허라를 이끄는 호인 레이바라와 마주했다. 새하얀 피부, 창백한 푸른 눈빛, 검청 도복 차림의 가녀린 신장은 서늘한 위압감 속에서 백면(白面)의 가면과 제8번대 제7석 ‘겟쇼우’라는 이름을 내렸다."
          },
          {
            "type": "heading",
            "text": "2. 백궁의 밤과 어떤 소녀와의 조우"
          },
          {
            "type": "narration",
            "text": "겟쇼우는 백궁 근처 보호 숙소에서 한 귀인의 붉은 칼날을 되찾아 오는 임무를 마치고 돌아오는 길에 어떤 소녀와 스쳐 지나갔다. 동부 마허라 성채로 복귀하자 문지기들은 그가 정식으로 제8번대 제7석에 임명됐다고 전했다."
          },
          {
            "type": "heading",
            "text": "3. 호인 레이바라의 질책과 처소의 명상"
          },
          {
            "type": "narration",
            "text": "1번대 일행이 당주 집무실로 향했다는 전언을 들은 겟쇼우는 레이바라에게 나아갔다. 레이바라는 임무 완수를 인정하면서도 “덜미를 너무 내주었다”며 질책했다. 겟쇼우는 변명 없이 사과하고 대기 명령을 받았다. 석조 처소로 돌아온 그는 재월천검 위로 피어난 푸른 월령(月靈)을 다듬으며 명상에 잠겼다."
          },
          {
            "type": "heading",
            "text": "4. 청염(靑炎)의 음양술사와 새로운 밀명"
          },
          {
            "type": "narration",
            "text": "샹그리아 사사라키는 붉은 인장이 찍힌 서찰을 건네며 백궁 뒷골목과 동부 일대의 소문을 전했다. 영혼을 태우거나 환각으로 껍데기를 빚는다는 ‘청염의 음양술사’가 이번 사건과 5번대 손님들 사이에 얽혀 있을지 모른다며, 실마리를 확인하러 5번대 나락으로 향하라고 했다."
          },
          {
            "type": "heading",
            "text": "5. 배신자의 오명과 나락의 탑"
          },
          {
            "type": "narration",
            "text": "월령의 창백한 빛을 따라 걷던 겟쇼우는 귀인들의 숙소에 잠입했을 때 들은 ‘배신자’라는 말을 떠올렸다. 정식 제7석이 됐어도 그들의 동료가 될 수 없을지 모른다는 고독이 월령의 빛을 더 시리게 했다."
          },
          {
            "type": "closing",
            "text": "겟쇼우는 걸음을 멈추지 않고 매캐한 쇠 냄새가 감도는 나락의 틈으로 들어섰다. 빛과 소리가 끊긴 공허 너머에서 월령은 나락의 눈 한가운데 하늘 끝까지 솟은 기괴한 탑을 서늘하게 비췄다."
          }
        ]
      },
      {
        "id": "child-in-bathtub",
        "category": "side",
        "session": "욕조속 아이",
        "date": "여신력 1788년 1월 6일 오전",
        "participants": [
          "블뢰사르 프로스트",
          "메리(호문쿨루스)",
          "라피스",
          "살사"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 백궁 뒤편 지하실 → 백옥 회랑 → 상왕 알현실 → 백궁 바깥 하늘 아래"
          },
          {
            "type": "narration",
            "text": "블뢰사르 프로스트는 백궁 뒤편 작은 지하실에서 깨어나 하얀 물욕조에 담긴 호문쿨루스 소녀 메리와 재회했다. 급히 끌어안는 과정에서 불안정하게 직조된 메리의 사지가 절단되자, 아이를 살리기 위해 상왕을 찾기로 결심했다."
          },
          {
            "type": "narration",
            "text": "백금 갑옷을 걸치고 라피스를 대동한 블뢰사르는 엔젤릭버스터들의 제지를 넘은 끝에 홀로 상왕 파르바티 살사를 알현했다. 옥좌에 기댄 상왕의 경멸스러운 시선이 한층 더 차갑게 가라앉았다."
          },
          {
            "type": "dialogue",
            "text": "“🐘신의 자리나 율법의 온상도 아닌 한낱 인간 따위가 감히 생명의 순리를 어지럽힌다는 건가…… 귀인이여…….”"
          },
          {
            "type": "narration",
            "text": "낮게 읊조리는 목소리가 알현실의 백옥 기둥을 타고 서늘하게 내려앉았다. 블뢰사르는 상왕에게서 메리를 복원할 유일한 재료가 백록의 뿔과 심장이라는 사실을 들었다."
          },
          {
            "type": "dialogue",
            "text": "“백록의 뿔, 심장.. 이 두가지가 아이를 살릴 유일한 희망입니다..”"
          },
          {
            "type": "closing",
            "text": "알현실을 나온 블뢰사르는 라피스에게 그 사실을 전하고, 오늘따라 순백으로 빛나는 별을 응시했다."
          },
          {
            "type": "heading",
            "text": "획득 단서 및 신규 목표"
          },
          {
            "type": "result",
            "text": "메리 복원 재료 — 백록의 뿔, 백록의 심장."
          }
        ]
      },
      {
        "id": "raphaela-star-in-white-wings",
        "category": "side",
        "session": "백익에 서린 별",
        "participants": [
          "천사 라파엘라 (단독)"
        ],
        "cast": [
          "여신 (현현)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "시점과 배경 — 참백궁 최상층 순백의 발코니, 여명이 밝아오는 밤.\n주요 테마 — 안내자의 고독과 사명, 여신의 안부와 경고, 믿을 만한 은인의 인도."
          },
          {
            "type": "heading",
            "text": "1. 순백의 발코니와 떨어진 유성"
          },
          {
            "type": "narration",
            "text": "참백궁의 가장 높은 회랑—낮의 번잡함도, 백궁의 살벌한 긴장감도 잠시 닿지 않는 순백의 발코니. 라파엘라는 난간에 두 손을 얹은 채 잿빛 안개와 어둠이 내려앉는 삼천세계의 하늘을 조용히 올려다보고 있었다."
          },
          {
            "type": "narration",
            "text": "등 뒤에서 느리게 접혔다 펴지는 한 쌍의 백익(白翼). 언제나 맑고 아련한 혼의 향기를 머금고 상왕 파르바티 살사의 명을 받들어 귀인들을 안내하던 천사였지만, 이 고요한 밤 그녀의 깃털 끝에는 미세한 떨림과 서늘한 별빛의 잔해가 서려 있었다."
          },
          {
            "type": "narration",
            "text": "서사침식의 그림자 속에서 텅 비어 있던 상첩실의 옥좌와 백금 갑옷의 풀쉬메트, 그리고 자신이 보호 숙소로 이끌었던 귀인들의 손등 위 검은 인장과 핏빛 파문들이 떠올랐다. 바로 그때, 서늘한 밤바람을 타고 아득한 하늘에서 작은 유성(별) 하나가 소리 없이 내려앉아 라파엘라의 하얀 날개 끝자락에 스며들었다."
          },
          {
            "type": "dialogue",
            "text": "『백익을 지닌 안내자여. 열 개의 별이 모두 제자리를 찾기 전까지, 그대의 등불을 끄지 마라.』"
          },
          {
            "type": "heading",
            "text": "2. 등불로 스며든 별빛과 여신의 현현"
          },
          {
            "type": "narration",
            "text": "라파엘라가 조심스럽게 손을 뻗어 순백의 깃털 끝에 매달린 작은 별빛을 감싸 안았다. 닿는 순간 전해진 것은 차가운 밤공기가 아닌, 먼 곳에서 길을 잃지 않도록 타오르는 온화하고 맑은 온기였다."
          },
          {
            "type": "narration",
            "text": "은빛 가루가 손바닥으로 스며들며 눈앞을 스쳐 간 짧은 잔상—참백궁 광장에서 처음 마주 섰던 귀인들과, 각자의 아픔과 비밀을 안고 서부·동부·설산으로 흩어져 걸어가는 열 개의 빛줄기. 잔상이 옅어지자 별가루는 라파엘라의 천사의 등불 심지로 스며들어 한층 투명한 순백의 불꽃을 피워 올렸다."
          },
          {
            "type": "dialogue",
            "text": "『그대의 향기는 길을 잃은 혼들을 위한 이정표이니. 별이 흩어질지언정, 그 빛이 꺼지는 일은 없으리라.』"
          },
          {
            "type": "narration",
            "text": "이내 등불에서 피어오른 불꽃이 새벽빛과 겹쳐지며 거대하고 고요한 여신의 형상을 아스라이 그려 냈다. 바람에 흩날리는 긴 옷자락과 은하수를 엮은 듯한 아우라가 회랑을 경외감으로 채웠다."
          },
          {
            "type": "heading",
            "text": "3. 아지랑이에 대한 경고와 은인의 이름"
          },
          {
            "type": "dialogue",
            "text": "『……참으로 오래간만이구나, 순백의 아이여.』\n『나의 작은 딸이여, 잘 있었니?……』"
          },
          {
            "type": "narration",
            "text": "다정한 어머니의 안부가 백익과 등불을 포근히 감싸 안았지만, 이내 여신의 목소리는 낮고 엄숙한 공명으로 변해 갔다."
          },
          {
            "type": "dialogue",
            "text": "『……아지랑이가 너의 세계로 간 모양이다. 흑심을 품고 말이지…… 조심해야 한단다……』"
          },
          {
            "type": "narration",
            "text": "불길한 경고에 등불의 불꽃이 미세하게 흔들렸다. 여신은 마지막 안간힘을 다하듯 맑은 빛을 토해내며, 라파엘라의 귓가에 가장 중요하고도 믿음직스러운 이름 하나를 새겨 주었다."
          },
          {
            "type": "dialogue",
            "text": "『그 삼천에는 믿을 만한 은인이 계신단다…… 능이도사님을 찾으렴…… 그분께 도움을 받으렴……』"
          },
          {
            "type": "narration",
            "text": "당부가 밤안개와 새벽빛 사이로 흩어지며 여신의 실루엣은 작은 은빛 별가루가 되어 라파엘라의 백익과 등불 안으로 스며들었다. 지평선 너머로 맑은 아침의 여명이 밝아 오고 있었고, 라파엘라의 가슴속에는 결코 잊지 못할 이름—능이도사가 선명하게 남았다."
          },
          {
            "type": "heading",
            "text": "여담 정산 및 확보 내역"
          },
          {
            "type": "result",
            "text": "백익에 서린 별빛이 천사의 등불에 스며들어 한층 맑고 강한 빛을 냈다."
          },
          {
            "type": "narration",
            "text": "경고 — 흑심을 품고 삼천세계로 넘어온 ‘아지랑이’를 조심할 것.\n인도 — 믿을 만한 은인 ‘능이도사’를 찾아 도움을 받을 것."
          },
          {
            "type": "closing",
            "text": "라파엘라는 여신의 온기와 당부를 품고, 귀인들과 삼천세계를 비추는 안내자의 사명을 다시 다잡았다."
          }
        ]
      },
      {
        "id": "ren-kakura-full-moon-night",
        "category": "extra-dimensional",
        "session": "만월이 비친 밤",
        "participants": [
          "렌 카쿠라"
        ],
        "cast": [
          "도멘 프리오",
          "만월의 아르카나"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 배경 — 붉은 벨벳 연회장 → 누각 벨벳의 서루(西樓)."
          },
          {
            "type": "heading",
            "text": "1. 붉은 벨벳 연회장과 도멘 프리오의 안내"
          },
          {
            "type": "narration",
            "text": "깊고 농밀한 붉은 벨벳으로 꾸며진 고풍스러운 연회장의 불빛은 금방이라도 꺼질 듯 어두컴컴했다. 고요한 정적 속에서 눈을 뜬 렌 카쿠라는, 벨벳 기둥 옆 짙은 그림자 속에서 서서히 모습을 드러낸 도멘 프리오와 조우했다."
          },
          {
            "type": "narration",
            "text": "기묘한 녹색 피부에 검은 단안경을 쓴 그는 정중하면서도 어딘가 비틀린 미소를 머금은 채 연회장 안쪽, 붉은 융단이 깔린 계단을 가리켰다."
          },
          {
            "type": "dialogue",
            "text": "“오랜만이군… 단장님은 서루 위에 계신다.”"
          },
          {
            "type": "heading",
            "text": "2. 서루(西樓)의 만월, 그리고 언더왈츠를 순행시키는 방도"
          },
          {
            "type": "narration",
            "text": "위로 오를수록 고요하던 바람 소리가 날카롭게 귓가를 베는 듯했으나, 렌 카쿠라는 흔들림 없이 발걸음을 옮겨 누각 벨벳의 서루 꼭대기에 당도했다. 그곳에는 다시 떠오른 창백한 만월(滿月)의 빛을 등진 채, 만월의 아르카나(단장)가 서 있었다."
          },
          {
            "type": "narration",
            "text": "단장은 자신의 유일무이한 계약자인 렌 카쿠라를 반기며, 작금의 삼천(三千)세계를 덮친 서사침식의 비밀과 다가올 ‘종막’에 대해 나직하고 신중한 어조로 이야기를 꺼냈다. 그는 삼천세계의 흐름이 억지로 닫히려는 이 위태로운 균형 속에서, 이 모든 뒤틀림을 바로잡고 언더왈츠를 온전히 순행시킬 방도를 오랫동안 조사해 왔음을 암시했다."
          },
          {
            "type": "heading",
            "text": "3. 종막을 걷어 낼 두 가지 핵심"
          },
          {
            "type": "narration",
            "text": "창틈으로 쏟아져 내리는 시린 달빛 아래, 만월의 아르카나는 다가오는 ‘종막’의 장막을 걷어 낼 두 가지 핵심 열쇠를 렌 카쿠라에게 일러 주었다."
          },
          {
            "type": "result",
            "text": "상왕(上王)의 금창(金槍) — 백궁의 깊은 곳에 잠들어 있는, 불온한 침식과 종막의 기운을 정면으로 꿰뚫어 깨뜨릴 정통의 병기."
          },
          {
            "type": "result",
            "text": "능이버섯 (능이도사) — 삼천세계에 남아 있는 믿을 만한 은인이자, 닫혀 가는 서사의 매듭을 풀고 귀인들을 이끌어 줄 숨겨진 조력자."
          },
          {
            "type": "closing",
            "text": "두 가지 핵심이 언급되는 찰나, 서루를 감싸던 매서운 밤바람이 잠시 멎고 만월의 빛이 유난히 짙은 잔상을 남겼다. 그 시린 달빛 아래에서 렌 카쿠라는 단장이 건넨 힌트들을 가슴 깊이 새긴 채 조용히 다음 행보를 준비했다."
          }
        ]
      },
      {
        "id": "yaldabaoth-reclaimed-scar",
        "category": "side",
        "session": "되찾은 삭흔(削痕)",
        "participants": [
          "얄다바오트 (역왕 얄타퀴드)"
        ],
        "cast": [
          "필립스 프리오(마도왕)",
          "라그니스(아지랑이)",
          "아카샤르 아이번(혈명검)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 배경 — 불타는 서부 카르빈 성채 폐허."
          },
          {
            "type": "heading",
            "text": "1. 빈 폐허의 청염과 사라진 온기"
          },
          {
            "type": "narration",
            "text": "왕이 떠난 서부 카르빈 성채는 시퍼런 청염(靑炎)에 휩싸여 훨훨 불타오르고 있었다. 잿더미가 된 폐허 한가운데에서 얄타퀴드는 자신의 애검이자 모든 것을 다시 시작할 수 있는 유일한 희망인 아카샤르의 온기를 느끼며 절규했으나, 무너진 회랑과 빈 폐허에는 그 어떠한 온기도 남아 있지 않았다."
          },
          {
            "type": "heading",
            "text": "2. 마도왕 필립스 프리오와의 약조"
          },
          {
            "type": "narration",
            "text": "절망에 빠진 얄타퀴드에게 필립스 프리오가 다가와 「혈명검」이 지금 화신에게 있음을 밝히며 거래를 제안했다. 자신의 검을 훔친 제8번대 마허라를 함께 부수는 데 협조해 준다면, 아버지(그니실라)에게 검을 받을 수 있도록 길을 열어 주겠다는 것이었다. 얄타퀴드는 그 말의 진위를 온전히 가를 수 없었으나, 불길 너머로 자신을 바라보는 마도왕의 짙고 서늘한 눈빛만큼은 진실되어 보였다."
          },
          {
            "type": "heading",
            "text": "3. 푸른 불꽃의 아지랑이, 라그니스와의 격돌"
          },
          {
            "type": "narration",
            "text": "바로 그때, 폐허의 청염이 한 점으로 소용돌이치며 거대한 푸른 불꽃의 형상으로 솟구쳐 올랐다. 모습을 드러낸 라그니스(아지랑이)의 손아귀에는 얄타퀴드가 그토록 찾아 헤매던 아카샤르 아이번이 들려 있었다."
          },
          {
            "type": "dialogue",
            "text": "“이름은 들었다. 역왕, 이라더지.”"
          },
          {
            "type": "combat",
            "text": "라그니스는 자신도 모르게 폐허 사방으로 청염을 흩뿌리며 공간을 집어삼켰고, 얄타퀴드와 라그니스 사이에는 순식간에 숨 막히는 격전이 벌어졌다. 시퍼런 화염의 폭풍과 묵직한 대낫의 궤적이 수차례 엇갈리며 성채의 잔해를 갈라놓았으나, 압도적인 청염의 열기 속에서 얄타퀴드의 육신은 손끝부터 서서히 회색빛 재로 바스러지며 무너져 내리기 시작했다."
          },
          {
            "type": "heading",
            "text": "4. 되찾은 삭흔 — 탈환과 도주"
          },
          {
            "type": "narration",
            "text": "육신이 붕괴하는 절체절명의 찰나, 얄타퀴드는 마지막 힘을 쥐어짜 내 애검 아카샤르 아이번의 이름을 부르며 공명을 시도했다. 그 부름에 응답한 검신은 라그니스의 손아귀를 찢고 붉은 스파크를 폭발시키며, 안에 갇혀 있던 여장부 학살자의 기세등등한 목소리를 토해 냈다."
          },
          {
            "type": "dialogue",
            "text": "“갑갑한 푸른 아지랑이 손아귀에서 구출해 준 건 딱 한 번 고맙다고 해 주마.”"
          },
          {
            "type": "result",
            "text": "아카샤르 아이번은 붉은 잔광으로 얄타퀴드의 흩어지던 재를 강제로 붙들어 감싸며 라그니스의 청염을 일순간 밀어냈다. 그 틈을 놓치지 않은 얄타퀴드는 피투성이가 된 채 검신을 악물고 움켜쥐어 간신히 아카샤르 아이번을 탈환했다. 성채 전체를 뒤덮는 푸른 불바다를 등진 그는 처절한 사투 끝에 어둠 속으로 몸을 던져 도망쳤다."
          }
        ]
      },
      {
        "id": "special-committee-faintly-blue",
        "category": "special-committee",
        "chapter": "화신부활 특위 · 첫 번째 세션",
        "session": "아스라히 푸르른",
        "participants": [
          "필립스 프리오",
          "라그니스",
          "베아트리체(5번대 5석)",
          "겟쇼우(8번대 7석)"
        ],
        "cast": [
          "명왕",
          "호인 레이바라",
          "알고르 펫사"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "시점 — 필립스 프리오의 1인칭.\n주요 흐름 — 아버지 그니스와 재회 → 베아트리체·명왕 알현 → 나락 아래 겟쇼우와 조우 → 호인 레이바라 접견과 특위 발족 → 카르빈의 청염 전수, 기습 및 전소."
          },
          {
            "type": "heading",
            "text": "1. 아버지와의 조우, 그리고 명왕의 곁에서"
          },
          {
            "type": "narration",
            "text": "아내의 건틀릿 안쪽에서 떨어져 나온 그을린 양피지 조각을 품에 넣었을 때, 이미 잿더미가 되어 버린 줄만 알았던 내 심장은 다시 뛰기 시작했다. 동부 마허라의 달빛이 아직 그녀를 베지 못했다는 확신 속에서, 나는 단정한 미소 뒤에 복수심을 감춘 채 다시 발걸음을 내디뎠다."
          },
          {
            "type": "narration",
            "text": "가장 먼저 마주한 이는 나의 아버지, 라그니스 그니실라 라그송(그니스)—아지랑이의 신이셨다. 아버지와의 재회로 여정의 첫 매듭이 지어졌고, 뒤이어 팔부신군 제5번대 제5석 베아트리체를 만났다. 그녀의 인도와 함께 명왕을 알현하는 자리를 거치며, 우리는 이 뒤틀린 삼천세계의 흐름 속에서 무엇을 위해 움직여야 하는지 분명한 기둥을 세웠다."
          },
          {
            "type": "heading",
            "text": "2. 나락 아래의 조우와 동부 마허라의 칙령"
          },
          {
            "type": "narration",
            "text": "그 이후, 우리는 깊은 나락 아래로 내려가 동부 마허라 제8번대 제7석의 도사 겟쇼우와 조우했다. 서로의 목적과 기류가 한곳으로 모여들면서 일행이 꾸려졌고, 우리는 곧장 동부 마허라의 당주 호인 레이바라를 만나러 향했다."
          },
          {
            "type": "narration",
            "text": "침향이 짙게 깔린 집무실에서 마주한 레이바라는 우리에게 ‘화신부활 특위’로 활동할 것을 요구했다. 그리고 그 자리에서 아버지 그니스에게 8번대의 금제무기인 혈명검(혈요도)이 건네졌다. 검신 안에서 날뛰던 살육의 영혼 아카샤르 아이번을 아버지가 묵직한 협박과 기세로 잠재운 뒤, 청염이 달에 걸려 아스라히 강가를 태우던 마허라 성채 외곽에서 우리의 첫 본격적인 여정이 시작되었다."
          },
          {
            "type": "heading",
            "text": "3. 잿빛 문과 연보랏빛 소녀"
          },
          {
            "type": "narration",
            "text": "나는 하늘에 걸린 푸른 달을 올려다보며 서부의 잿빛 문 너머에 자리한 카르빈의 청사신, 알고르 펫사를 떠올렸다. 베아트리체의 태평한 제안에 따라 우리는 마허라 성채 내부의 주술사들에게 전이진을 요청했고, 겟쇼우가 꺼내 보인 레이바라의 칙령 덕에 단숨에 해골이 썩은 바람에 울부짖는 서부 카르빈 성채 앞에 당도했다."
          },
          {
            "type": "narration",
            "text": "성문을 지키던 영면기사들은 내가 귀인임을 알아보고 순순히 안쪽으로 길을 열어 주었다. 하지만 뼈 기둥이 줄지어 선 서늘한 회랑에 들어섰을 때, 돌바닥 위로 푸르른 달빛의 마도진이 개방되며 묘령의 소녀가 깨어났다. 그녀는 기류를 따라 아스라히 흩어져 버렸다."
          },
          {
            "type": "heading",
            "text": "4. 청염의 전수와 기습"
          },
          {
            "type": "narration",
            "text": "그 기묘한 잔광이 사라지자마자, 악마의 뿔 사이에 푸른 불꽃을 두른 청사신 알고르 펫사가 무거운 발걸음으로 나타났다."
          },
          {
            "type": "narration",
            "text": "나는 한 치의 망설임도 없이 그에게 아버지 라그니스를 소개했고, 베아트리체 역시 예의를 갖추어 명왕의 안부를 전하며 펫사의 경계를 허물었다. 옛 정을 떠올린 펫사는 빈 갑골옥좌가 있는 알현실로 우리를 안내했고, 이내 카르빈의 가장 맑은 불꽃인 청염(靑炎)을 전수해 주기 시작했다."
          },
          {
            "type": "narration",
            "text": "시린 푸른 불꽃이 소용돌이치며 내면으로 스며드는 순간, 나는 전율했다. 베아트리체와 아버지 역시 청염의 결을 깨우쳤으나, 식어 버린 재의 심장을 지닌 내 안에서 일어난 공명은 유독 깊고 거대했다."
          },
          {
            "type": "combat",
            "text": "허나 전수의 대가는 컸다. 기력이 몹시 허해진 알고르 펫사가 무거운 청검에 몸을 기대며 한쪽 무릎을 꿇은 찰나, 나는 뒷손에 감추고 있던 청염의 사리단검을 꺼내 들었다. 천천히 그에게 다가가, 한 치의 망설임도 없이 그 복부를 깊이 꿰뚫었다."
          },
          {
            "type": "dialogue",
            "text": "“청사신 알고르 펫사, 그대의 전수에 고마울 따름이겠네. 그러니 아버지의 피와 살이 되어 신좌에 앉을 영광을 함께 하게 해주지.”"
          },
          {
            "type": "narration",
            "text": "충격에 물든 그의 “어째서?”라는 신음이 알현실을 메아리쳤고, 곧이어 사방에서 영면기사들이 살벌하게 창을 치켜들었다."
          },
          {
            "type": "heading",
            "text": "5. 불타오른 카르빈, 그리고 도주"
          },
          {
            "type": "combat",
            "text": "수십 자루의 창끝이 우리를 조여 오던 찰나, 우리는 망설이지 않았다. 방금 깨우친 청염을 폭주시켜 빈 갑골옥좌와 뼈 기둥, 그리고 우리를 에워싼 영면기사들 위로 시퍼런 불꽃을 쏟아부었다."
          },
          {
            "type": "narration",
            "text": "불길은 성채 전체를 맹렬하게 집어삼켰다. 거대한 해골의 축조성이 굉음을 내며 무너져 내리는 참극을 등진 채, 나 필립스 프리오는 아버지 라그니스, 베아트리체, 겟쇼우와 함께 불타는 잿빛 문을 뚫고 서부의 황야로 내달렸다."
          },
          {
            "type": "closing",
            "text": "등 뒤로 밤하늘을 찌르며 시퍼렇게 타오르는 카르빈의 화염. 비록 삼천세계 전역에 큰 파장을 일으키고 쫓기는 신세가 되었지만, 내 손끝에는 이제 완전한 마염존속을 향한 시린 청염이 일렁이고 있었다."
          },
          {
            "type": "heading",
            "text": "여정 종료 시점 주요 확보 내역"
          },
          {
            "type": "result",
            "text": "획득 권능 — 청염(靑炎). 필립스는 대성했고, 라그니스와 베아트리체는 깨우쳤다."
          },
          {
            "type": "loot",
            "text": "챙겨 나온 물품 — 혈명검, 청염의 사리단검, 그을린 양피지 조각, 낡은 황동 너클 붕대, 식어버린 망자의 부적, 서사침식의 잿가루, 천상의 이슬젖."
          }
        ]
      },
      {
        "id": "special-committee-one-eyed",
        "category": "special-committee",
        "chapter": "화신부활 특위 · 두 번째 세션",
        "session": "외눈박이",
        "date": "여신력 1788년 1월 10일 저녁",
        "participants": [
          "필립스 프리오",
          "라그니스",
          "베아트리체(5번대 5석)",
          "겟쇼우(8번대 7석)"
        ],
        "cast": [
          "렌 카쿠라",
          "외눈박이 거인"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 서부 카르빈 외곽 → 북부 흑왕성도(黑王城都) 진입 대교"
          },
          {
            "type": "heading",
            "text": "1. 연보랏빛 재회와 금창쇄를 향한 탐욕"
          },
          {
            "type": "narration",
            "text": "서부의 카르빈 성채를 불태우고 청(靑)의 사신을 포식한 일행은 마침내 서부의 경계를 벗어나 한숨을 돌렸다. 그러나 잦아든 정적 속에서 허공이 일그러지며 렌 카쿠라가 다시 모습을 드러냈다."
          },
          {
            "type": "narration",
            "text": "환영처럼 나타난 그녀의 모습은 이전과 달리 위태로웠다. 한 손에 눈부신 금색 창—‘금창쇄(金槍鎖)’를 쥔 채, 어깨죽지에서 불타는 피를 흘리며 고통스러운 신음을 토해낸 것이다. 베아트리체는 즉시 얼다바람을 응용한 신규 스킬 ‘눈꽃의 치유’를 펼쳐 그녀의 상처를 감싸고 열기를 식혀 안정을 되찾아 주었다."
          },
          {
            "type": "narration",
            "text": "그러나 상처가 멎자마자, 청의 심장을 삼킨 라그니스의 눈에 짙은 탐욕이 번들거리며 그녀의 금창쇄에 못 박혔다. 긴장감이 감도는 가운데, 필립스는 결국 다른 귀인 무리와의 충돌을 피할 수 없음을 깨닫고 다음 행선지로 잠든 침식룡의 땅—북부 흑왕성도를 지목했다."
          },
          {
            "type": "heading",
            "text": "2. 흑왕성도의 대교, 외눈박이 거인과의 조우"
          },
          {
            "type": "narration",
            "text": "차가운 북부의 칼바람을 뚫고 당도한 곳은 까마득한 심연 위로 뻗은 거대한 검은 무쇠 다리였다. 일행이 다리 초입으로 다가서자, 안개 속에서 육중한 쇠사슬 소리와 함께 성에를 뒤집어쓴 거대한 외눈박이 거인이 몸을 일으켰다."
          },
          {
            "type": "narration",
            "text": "거인은 붉고 탁한 외눈을 치켜뜨며 누구의 허락을 받고 왔느냐고 추궁했다."
          },
          {
            "type": "dialogue",
            "text": "필립스: \"이 삼천 세계를 구하러 온 자들이니, 부디 염려치 마시게.\""
          },
          {
            "type": "dialogue",
            "text": "라그니스: \"청염의 라그니스다. '대화'를 위해서 왔다만.\""
          },
          {
            "type": "narration",
            "text": "그러나 거인은 \"싱거운 소리!\", \"같잖은 이름을 파는구나!\"라며 일갈했고, 제5번대와 제8번대의 기밀 전령이라는 말마저 단숨에 거짓으로 간파한 채 다리 난간을 부술 듯한 육중한 쇠방망이를 무자비하게 휘둘러 댔다."
          },
          {
            "type": "heading",
            "text": "3. 얼어붙은 실수와 월검류 7형, 그리고 흡수"
          },
          {
            "type": "narration",
            "text": "거친 전투 속에서 베아트리체가 급히 펼친 얼다바람이 역풍에 휘말려 본인이 투명한 얼음 기둥 속에 갇혀 버리는 실수가 벌어졌다."
          },
          {
            "type": "narration",
            "text": "그 위태로운 찰나, 겟쇼우가 재월천검을 뽑아 들고 지면을 박차며 거인의 사각으로 쏘아져 올라갔다. “……월검류 7형.” 푸른 월령의 빛을 머금은 하현내려치기가 거인의 거대한 몸집을 단숨에 양단해 버렸다. 얼음에서 빠져나온 베아트리체가 눈꽃을 흩뿌려 일행을 치유하는 사이, 필립스가 무너져 내린 거인의 잔해에 양손을 뻗었다."
          },
          {
            "type": "dialogue",
            "text": "\"예전처럼, 감각을 살려볼까.\""
          },
          {
            "type": "narration",
            "text": "시퍼런 청염이 거인의 남은 기력과 생기를 탐욕스럽게 빨아들이며 필립스에게 흡수되었다. 수문장의 수습을 마친 일행의 앞으로, 이제 굳게 닫혀 있던 흑왕성도로 향하는 길이 완전히 열렸다."
          },
          {
            "type": "heading",
            "text": "여정 종료 시점 주요 기록"
          },
          {
            "type": "result",
            "text": "신규 스킬 해금: 눈꽃의 치유 (베아트리체 — 얼다바람 응용 치유·진정기)"
          },
          {
            "type": "result",
            "text": "전투 성과: 흑왕성도 대교 수문장 외눈박이 거인 토벌 및 기력 흡수 (필립스)"
          },
          {
            "type": "result",
            "text": "현재 위치: 제3번대 야차 권역, 흑왕성도(黑王城都) 진입 직전"
          },
          {
            "type": "result",
            "text": "확보 단서: 렌 카쿠라의 무기 금창쇄 확인 (라그니스의 강한 탐욕 유발)"
          }
        ]
      },
      {
        "id": "special-committee-black-king-audience",
        "category": "special-committee",
        "chapter": "화신부활 특위 · 세 번째 세션",
        "session": "흑왕 알현",
        "date": "여신력 1788년 1월 12일",
        "participants": [
          "베아트리체",
          "렌 카쿠라",
          "라그니스(그니스)",
          "필립스 프리오"
        ],
        "cast": [
          "흑왕",
          "검은 오니"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 장소 — 흑왕의 알현실 → 나락의 눈 초입 (전장) → 나락의 눈 내부"
          },
          {
            "type": "heading",
            "text": "1. 흑왕 알현"
          },
          {
            "type": "narration",
            "text": "여신력 1788년 1월 12일, 귀인 일행은 흑왕을 알현하여 현재 삼천세계를 뒤덮은 서사침식과 향후 나아가야 할 향방에 대한 이야기를 나누었다."
          },
          {
            "type": "narration",
            "text": "겟쇼우는 이날의 알현 및 원정에 동행하지 않았다."
          },
          {
            "type": "dialogue",
            "text": "🖤 그래서 원하는 게 뭐지? 나의 흑염(黑炎)을 전수받고 싶다고……?"
          },
          {
            "type": "heading",
            "text": "2. 검은 오니와의 교전"
          },
          {
            "type": "narration",
            "text": "알현 중 흑왕은 일행을 시험하기 위해 검은 오니를 소환했다. 검은 오니가 일행을 가로막으며 무력 충돌이 벌어졌다."
          },
          {
            "type": "combat",
            "text": "치열한 공방 끝에 귀인들은 힘을 합쳐 검은 오니를 물리쳤다. 렌과 베아트리체만 시련을 견디고 흑염을 전수받았다."
          },
          {
            "type": "heading",
            "text": "3. 나락의 눈 진입"
          },
          {
            "type": "narration",
            "text": "검은 오니를 돌파한 일행은 짙은 어둠과 쇠 냄새가 감도는 나락의 눈 내부로 발을 들였다."
          },
          {
            "type": "narration",
            "text": "나락의 눈 안으로 들어선 귀인들은 이후 마주할 합찬전과 더 깊은 침식의 근원을 향해 여정을 이어갔다."
          }
        ]
      },
      {
        "id": "special-committee-unextinguished-ember",
        "category": "special-committee",
        "chapter": "화신부활 특위",
        "session": "아직 꺼지지 않은 불씨",
        "date": "여신력 1788년 1월 13일 새벽 심야",
        "participants": [
          "라그니스(아지랑이)",
          "클로비스"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 고독과 영겁으로 뒤틀린 아지랑이의 허공"
          },
          {
            "type": "heading",
            "text": "1. 라그니스의 독백"
          },
          {
            "type": "narration",
            "text": "적막한 허공 속에서 평소보다 머릿속이 더 울린다고 읊조린 라그니스는, 오히려 이쪽이 한결 명확한 결과가 나와 깔끔하다고 평한다. 그는 모든 것이 새로이 필요하다며, 우선 힘을 얻어낸 뒤 자신의 머릿속에 있는 '령'과 비슷한 존재들을 부하로 영입하겠다고 다짐한다. 그리고 자신에게 망설임조차 없앨 굴욕을 안겨준 '그 자들과 그 이'에게 처참한 복수만을 남겨주겠다며 증오를 불태운다."
          },
          {
            "type": "heading",
            "text": "2. 클로비스의 방문과 통성명"
          },
          {
            "type": "narration",
            "text": "밤을 보내려던 라그니스 앞에 묘한 기운의 여인이 소리 없이 모습을 드러낸다. 매캐한 재 냄새를 가르며 다가온 그녀가 발을 디딜 때마다 추하게 타오르던 아지랑이의 파동이 잠시 숨을 죽이고, 정체를 알 수 없는 서늘하면서도 아련한 기척이 번져 나간다."
          },
          {
            "type": "narration",
            "text": "\"얘기를 나누러 왔어요.\" / 자신의 이름을 클로비스라고 밝힌 여인에게, 라그니스는 귀인이 영락없는 몰락한 자의 말로나 구경하러 온 것이냐며 냉소적으로 '라그니스다. 지금은.'이라고 답한다."
          },
          {
            "type": "narration",
            "text": "클로비스는 가져간 것은 돌려받았으니 원한은 없으며, 단지 당신의 목적이 궁금해서 찾아왔다고 말한다."
          },
          {
            "type": "narration",
            "text": "이에 라그니스는 대답에 앞서 비체의 안부를 물었고, 클로비스는 저쪽에서 무척 잘 지내고 있다고 전해 준다."
          },
          {
            "type": "heading",
            "text": "3. 라그니스의 진실과 성유물의 행방"
          },
          {
            "type": "narration",
            "text": "라그니스는 이전의 목적은 '아지랑이의 계약을 이용한 자결'이었으며, 자신은 귀인 따위가 아니라고 선을 긋는다. 클로비스가 성유물 등을 가져간 이유를 묻자, 라그니스는 그것은 신격의 이름을 빌려갔을 뿐인 가짜에 불과하다며 자신이 시킨 일이 아니라고 일축한다. 이어 \"창염의 주인도, 본디 내 심장도, 금창도 전부 내 아들이라던 자식의 짓거리들이다!\"라며 강한 분노를 드러낸다."
          },
          {
            "type": "heading",
            "text": "4. 작은 불꽃의 억울함과 종말의 예고"
          },
          {
            "type": "narration",
            "text": "추하게 뒤틀린 아지랑이의 열기가 클로비스를 향해 서럽고도 원망 섞인 떨림으로 수그러들고, 거대한 재앙의 기세 대신 버려진 작은 불꽃의 가늘고 서러운 목소리가 피어오른다."
          },
          {
            "type": "narration",
            "text": "클로비스는 그 사정을 이해하면서도 이곳에서는 누구의 말도 믿기 어렵고, 자신이 돕더라도 의심을 받을 것이라며 거리를 둔다."
          },
          {
            "type": "narration",
            "text": "라그니스는 그렇다면 차라리 모든 개념조차 불타는 길로 세계가 향하는 것쯤은 막겠다며, \"악마와 계약을 할 것이다. 그때가 된다면 돌이킬 수 없는 시곗바늘이 종말을 향해 째깍일 것이다.\"라고 경고한다."
          },
          {
            "type": "narration",
            "text": "\"그런 내가 증오스럽나?\"라는 물음에 클로비스는 솔직히 이 세계에 크게 관심이 없다고 답한다. 소중한 것들조차 개념째로 사라질 텐데도 무덤덤한 그녀를 보고 라그니스는 웃기는 여자라며 헛웃음을 짓고, 돌아가거든 비체에게 '계약을 자유의지로서 파기하라'고 전해달라고 부탁한다."
          },
          {
            "type": "heading",
            "text": "5. 방관자와 반항자 — 엇갈린 태도"
          },
          {
            "type": "narration",
            "text": "클로비스는 운명은 운명대로, 시간은 시간대로 흘러갈 뿐이라며, 누군가는 부수고 누군가는 막으려 해도 다들 마음처럼 되지 않는 지금의 상황이 오히려 재미있다고 말한다. 마치 누군가(광대든 악마든)가 일부러 막는 것처럼 말이다. 그러면서 자신은 이번엔 무슨 일이 일어나든 바꾸지 않기로 타협했다고 밝힌다."
          },
          {
            "type": "narration",
            "text": "라그니스는 원래 끔찍한 복수를 주려 했으나, 자신조차 손을 더럽혔으니 의심받아도 상관없다는 클로비스처럼 무책임한 자는 이미 지옥일 터라며 복수의 의미마저 흔들린 듯한 기색을 보인다."
          },
          {
            "type": "narration",
            "text": "클로비스가 설득이 아닌 정말로 대화하러 온 것이라 못 박자, 라그니스는 이 대화 하나가 고정될지 모르는 운명을 바꿔 놓을지도 모른다고 중얼거린다. 클로비스가 마음을 바꿔 먹어도 악마는 가만두지 않을 거라 덧붙이자, 라그니스는 그녀의 '타협'은 사실 '무책임한 포기'일 뿐이라고 날카롭게 지적한다."
          },
          {
            "type": "narration",
            "text": "하지만 라그니스는 이미 알고 있음에도 불구하고, 거창한 복수니 종말이니 하는 말 뒤에 숨겨진 자신의 본래 목적—'해야 할 것을 마치는 것'을 위해 나름대로 이 운명에 저항하고 반항해 보겠다고 선언한다."
          },
          {
            "type": "heading",
            "text": "6. 대담의 마무리"
          },
          {
            "type": "narration",
            "text": "라그니스는 자신의 목적이 정해져 있기에 그 이상 원치 않는 것들을 끌어들이고 싶지 않다며 클로비스의 어떤 제안을 정중히 사양한다."
          },
          {
            "type": "narration",
            "text": "클로비스는 그렇다면 당신이 목적을 이룰 수 있도록 쓰러져도 일으키고 포기하려 해도 못 하게끔 응원하겠다며 미소 짓는다."
          },
          {
            "type": "narration",
            "text": "라그니스는 \"뭐, 한 번쯤 가보는 것도 좋겠지. 신은 변덕쟁이니 말이지.\"라며 한결 누그러진 태도를 보인다."
          },
          {
            "type": "narration",
            "text": "마지막으로 클로비스가 입이 무거우니 대화가 새어 나갈 걱정은 하지 말라고 안심시키자, 라그니스가 \"고맙군.\"이라며 짧게 감사를 표하며 심야의 대담이 마무리된다."
          }
        ]
      },
      {
        "id": "side-sacrilege",
        "category": "side",
        "chapter": "여담",
        "session": "모독 (冒瀆)",
        "date": "여신력 1788년 3월 4일 오후",
        "participants": [
          "필립스",
          "라파엘라",
          "얄타퀴드"
        ],
        "cast": [
          "명왕 슈가 요시히로",
          "집사장 슈나이더 슬렉",
          "악마 카벳굴라 (메피스타의 형상)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "작중 무대: 제5번대 아수라 별채 (야외 산등성이) → 「나락의 눈」 서특실 → 카벳굴라 강림 현장"
          },
          {
            "type": "heading",
            "text": "1. 야외 산등성이 — 묘비 아래, 안식과 청염(靑炎)"
          },
          {
            "type": "narration",
            "text": "백궁의 소동이 지나간 뒤, 필립스, 라파엘라, 얄타퀴드는 아수라 별채 뜰 옆 산등성이에 세워진 메피스타와 피니티의 간이 묘비 앞에 하얀 국화꽃을 들고 머물렀다. 라파엘라는 \"부디 좋은 곳에서…… 편히 쉬길.\"이라며 눈물을 삼켰고, 필립스는 상실을 내려놓고 형제와 진리만을 따르리라 다짐했다."
          },
          {
            "type": "narration",
            "text": "바로 그때 묘비 틈새에서 사특한 기운이 없는 푸른 청염(靑炎)이 피어올랐다. 메피스타의 혼이 아직 구천을 떠돌고 있음을 직감한 필립스는 \"나의 지옥은 이곳, 삼천세계이군. 여신이여, 나를 불태워라. 어찌 내 반려인에게까지 그러는가.\"라며 깊은 괴로움에 잠겼다."
          },
          {
            "type": "dialogue",
            "text": "\"🎼 넋을 달래는 것은 그쯤 두시지요…… 삼천에는 아직 살아가야 할 자들이 많습니다.\" · \"🎼명왕께서 하실 말씀이 있으신 모양입니다. 부디 알현하러 가시지요…….\" 노집사...."
          },
          {
            "type": "heading",
            "text": "2. 「나락의 눈」 서특실 — 명왕 알현과 검은 묘약"
          },
          {
            "type": "narration",
            "text": "노집사의 인도로 들어선 서특실에서 일행은 좌안이 반파되어 안대를 쓰고 오른손에 붕대를 감은 명왕 슈가 요시히로를 조우했다. 명왕은 나락 지하에 아지랑이 부활 제물이 있었음을 자책하며, 붉은 벨벳 안감에 담긴 검은 묘약 세 병을 내놓았다."
          },
          {
            "type": "narration",
            "text": "상처가 벌어져 고통을 호소하던 명왕은 아지랑이가 세 개의 파편악을 빚어냈음을 알리며 침식룡 토벌을 당부했다."
          },
          {
            "type": "dialogue",
            "text": "\" 🍥아수라 묘약이라는 것입니다.. 적어도.... 공명을 깨우는데 큰 도움이 될테지요..... 공명을 깨우친 자들은 총 8명이지요.... 우선, 얄타 라파엘라..필립스 하나씩 받으시고... 필립스 당신에게 5병을 맡기겠습니다.. 부디 다른 ........ 귀인들에게 전달해주세요.... 큭... \""
          },
          {
            "type": "narration",
            "text": "슈나이더 슬렉이 안정을 취하라며 말리는 가운데, 노집사는 흩어진 귀인들을 소집해 검은 묘약으로 공명을 늘리고, 이미 기별을 둔 3번대와 함께 침식룡을 토벌해 달라고 간청했다."
          },
          {
            "type": "heading",
            "text": "3. 카벳굴라 강림과 소멸 — 두 형제의 깊은 치욕"
          },
          {
            "type": "narration",
            "text": "그러나 평온은 오래가지 않았다. 메피스타의 모습을 한 악마 카벳굴라가 모습을 드러내며 서늘한 원망과 함께 청염(靑炎)을 사방으로 흩뿌렸다."
          },
          {
            "type": "dialogue",
            "text": "\"흉내? 드디어 저조차 믿지 못하시는 것입니까? 그대가 나를 저버린다고 생각하지 못했는데…….\""
          },
          {
            "type": "narration",
            "text": "그 기만적인 언사에 필립스와 얄타퀴드의 분노가 폭발했다."
          },
          {
            "type": "dialogue",
            "text": "\"메피스타를 모욕하지 마라───!!!! 당장, 그녀의 몸에서 나오거라, 악마여!!!\""
          },
          {
            "type": "dialogue",
            "text": "\"나의 형제를 우롱하는 건가, 사특한 악마여.\""
          },
          {
            "type": "narration",
            "text": "두 형제가 흑염과 살기로 맞서자, 카벳굴라는 끝내 자신을 부정한다며 짙은 조소와 함께 마지막 약속을 남겼다."
          },
          {
            "type": "dialogue",
            "text": "\"죽는다면 사랑하는 자에게 죽는 것이 좋겠지요…… '카르빈의 폐허 아래'서 기다릴 테니, 부디 날 죽이러 와주세요.\""
          },
          {
            "type": "narration",
            "text": "말을 마친 카벳굴라는 푸른 청염의 불티로 부서지며 서서히 사라졌다. 아내 메피스타의 껍데기와 목소리를 우롱하고, 아버지 갑골왕 바란사가의 마지막 처소인 카르빈의 폐허 아래를 결전지로 입에 올린 악마의 오만함 속에서—이날 필립스와 얄타퀴드 두 형제의 치욕(冒瀆)은 돌이킬 수 없을 만큼 깊어졌다."
          },
          {
            "type": "heading",
            "text": "핵심 정산 및 다음 과제"
          },
          {
            "type": "narration",
            "text": "확보 단서 및 물품"
          },
          {
            "type": "narration",
            "text": "검은 묘약 (8병): 공명을 증폭시킬 수 있는 영약."
          },
          {
            "type": "narration",
            "text": "메피스타의 혼 / 카벳굴라의 도발: 구천을 떠도는 진실된 청염과 별개로, 메피스타의 형상을 뒤집어쓴 악마 카벳굴라가 「카르빈의 폐허 아래」에서 두 형제를 기다리겠다고 선언하고 소멸함."
          },
          {
            "type": "narration",
            "text": "다음 목표"
          },
          {
            "type": "narration",
            "text": "흩어진 귀인들을 소집하고 검은 묘약으로 공명을 높여, 3번대와 함께 침식룡을 토벌할 것."
          },
          {
            "type": "narration",
            "text": "카르빈의 폐허 아래에서 기다리는 악마 카벳굴라를 처단하고 모독의 대가를 치르게 할 것."
          }
        ]
      },
      {
        "id": "jubin-voice-within",
        "category": "side",
        "date": "1788년 1월 17일 새벽녘",
        "session": "몸속의 목소리",
        "participants": [
          "주빈"
        ],
        "cast": [
          "보옥이 된 식신"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "아스라한 어둠이 내리앉은 침묵의 틈. 푸른 달과 장미의 아공간이 붕괴하고, 제8번대의 새하얀 보옥을 통째로 삼켜 버린 주빈의 내면 깊은 곳에서, 낯설고도 익숙한 저주받은 울림이 조용히 번져 나왔다."
          },
          {
            "type": "dialogue",
            "text": "“…….”"
          },
          {
            "type": "narration",
            "text": "짧은 침묵을 깨고, 그의 몸속에 자리 잡은 식신 마허라의 쉰 목소리가 핏줄과 뼈마디를 긁듯 서늘하게 울렸다."
          },
          {
            "type": "dialogue",
            "text": "『……주빈…… 그래도…… 아직…… 희망은 있을지 모르겠군……』"
          },
          {
            "type": "dialogue",
            "text": "“희망?”"
          },
          {
            "type": "narration",
            "text": "주빈의 건조한 되물음에, 보옥 속에 갇힌 식신은 아쉬움과 원망이 뒤섞인 한숨을 토해 냈다."
          },
          {
            "type": "dialogue",
            "text": "『거기서 그 구슬만 넘겼다면…… 손쉽게 조복현현(調伏顯現)했을 터……』"
          },
          {
            "type": "dialogue",
            "text": "“글쎄. 가져갈 거면 내 구슬이나 가져가라.”"
          },
          {
            "type": "narration",
            "text": "태연하게 내뱉은 주빈의 말에 식신의 파동이 미세하게 흔들렸다."
          },
          {
            "type": "dialogue",
            "text": "『설마…… 아직도 내 말의 진위를 의심하는 게냐?』"
          },
          {
            "type": "dialogue",
            "text": "“아니? 난 너 완전히 믿고 있어.”"
          },
          {
            "type": "narration",
            "text": "뜻밖의 대답이 맴도는 사이, 식신은 한층 낮고 차가운 어조로 바깥세상의 인연들을 끄집어냈다."
          },
          {
            "type": "dialogue",
            "text": "『그 렌 카쿠라라는 여성은…… 이미 주사사 일행에 붙었을 터……』"
          },
          {
            "type": "dialogue",
            "text": "“그것도 알고 있지—.”"
          },
          {
            "type": "dialogue",
            "text": "『그때 그 구슬을 넘겼어도 아무 일도 일어나지 않았을 것이다……』"
          },
          {
            "type": "dialogue",
            "text": "“그치만…… 그 아이는 거기서 진행이 끝났겠지.”"
          },
          {
            "type": "narration",
            "text": "그 말에 식신의 목소리가 날카롭게 찢어졌다."
          },
          {
            "type": "dialogue",
            "text": "『……네놈의 그…… 빌어먹을…… 위기의식 때문에…… 나의 육이……! 무슨 소리…… 그 아이의 진행은 이어진다고……』"
          },
          {
            "type": "dialogue",
            "text": "“식신의 상태로?”"
          },
          {
            "type": "dialogue",
            "text": "『무슨 소리냐…… 그저 빈 구슬을 삼킨 것뿐인데.』"
          },
          {
            "type": "dialogue",
            "text": "“왜 빈 구슬이야. 연보랏빛 일렁였잖아.”"
          },
          {
            "type": "narration",
            "text": "주빈의 추궁에 식신은 잠시 침묵하더니, 체념 섞인 낮은 목소리로 진실을 흘렸다."
          },
          {
            "type": "dialogue",
            "text": "『애초에…… 귀인의 혼을 멸할 힘은 너희에게도 나에게도 없다. ……그건 렌의 구슬이라는 표징일 뿐이다. 네놈이 그때 나에게 구슬을 넘겼어도…… 렌이라는 여성은…… 주사사와 함께 잘 여행할 수 있었을 터다.』"
          },
          {
            "type": "dialogue",
            "text": "“그렇게 따지면, 아까 렌 카쿠라가 주사사 일행에 붙었다고는 왜 말한 건데? 앞뒤가 안 맞잖냐.”"
          },
          {
            "type": "dialogue",
            "text": "『……무엇이 안 맞지? ……이젠 돌이킬 수 없게 되어 버렸다. 아니, 아니지…… 네놈을 설득할 만한 말을 꺼내 볼까……』"
          },
          {
            "type": "dialogue",
            "text": "“렌 카쿠라를 향한 증오를 일으켜서 건네주게 만들 수밖에 없게 해 놓고. 뭐?”"
          },
          {
            "type": "narration",
            "text": "식신이 마치 새로운 계시를 내리듯, 주빈의 의식 한가운데로 한 이름을 묵직하게 꽂아 넣었다."
          },
          {
            "type": "dialogue",
            "text": "『라그니스의 구슬을 찾아서 삼켜라……』"
          },
          {
            "type": "narration",
            "text": "그리고 이내 변명하듯, 혹은 서늘한 본심을 드러내듯 덧붙였다."
          },
          {
            "type": "dialogue",
            "text": "『난 증오 따위 바라지 않았어. 사실 그 구슬이 누구의 것이라도 상관없었다. 그저 그 자리에 렌이 없었기에 구슬은 비게 되었고, 그것이 적당하다고 느꼈기 때문이지.』"
          },
          {
            "type": "dialogue",
            "text": "“라그니스…… 구슬이 어딨는지 아나?”"
          },
          {
            "type": "dialogue",
            "text": "『그래…… 분명 이 삼천 어딘가에 있겠지. 푸르게 일렁이는 구슬이…… 적어도 이 보옥 상태로는 무엇도 감지할 수 없다…… 그저 네놈과 종종 얘기를 나누는 것밖엔……』"
          },
          {
            "type": "dialogue",
            "text": "“보옥 상태로는 아무런 힘도 못 준다 이거지?”"
          },
          {
            "type": "dialogue",
            "text": "『그렇지. 허나 귀인의 구슬과 조응을 이룬다면…… 흐음…… 뿌리들이 모두 잘라 나갔으나……』"
          },
          {
            "type": "dialogue",
            "text": "“이룬다면?”"
          },
          {
            "type": "dialogue",
            "text": "『……그래도 현현은 가능하겠지……』"
          },
          {
            "type": "dialogue",
            "text": "“조복은 불가능한 상태로?”"
          },
          {
            "type": "narration",
            "text": "식신의 목소리가 주빈의 뱃속 깊은 곳에서 다시금 서늘하고 탐욕스럽게 얽혀 들었다."
          },
          {
            "type": "dialogue",
            "text": "『……우선 너의 몸속에서 침식의 기운들을 빨아들이겠다. ……그럼 가능하겠지……』"
          },
          {
            "type": "dialogue",
            "text": "“흐응.”"
          },
          {
            "type": "dialogue",
            "text": "『……귀한 구슬을 가져오너라…… 주빈이여.』"
          },
          {
            "type": "narration",
            "text": "어둠 속에 가라앉은 주빈의 입가에 옅은 그림자가 스쳤다."
          },
          {
            "type": "dialogue",
            "text": "“알겠어—.”"
          }
        ]
      },
      {
        "id": "jubin-root-of-mahara",
        "category": "side",
        "date": "여신력 1788년 1월 9일 아침",
        "session": "식신의 뿌리",
        "participants": [
          "주빈 (단독)"
        ],
        "cast": [
          "샹그리아 사사라키 부관",
          "식신 마허라 (목소리)",
          "푸른 오니 가면 문지기들"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "배경 — 고요한 밤, 동부 마허라 성채 정문에서 지하실 비밀 복도 끝까지.\n주요 테마 — 식신 마허라의 금지된 진실, 배신과 구원의 부탁, 백마력 역류."
          },
          {
            "type": "heading",
            "text": "1. 초연한 진입과 부관의 집무실"
          },
          {
            "type": "narration",
            "text": "푸른 도깨비불이 낮게 일렁이는 동부 마허라 성채 앞. 주빈이 홀로 초연하게 일어나 성문으로 다가가자, 푸른 오니 가면을 쓴 문지기들이 일제히 창끝을 겨누며 경계했다."
          },
          {
            "type": "dialogue",
            "text": "문지기: “네..네놈! 감히 부관의 이름을 함부로 발설하는 게냐!”"
          },
          {
            "type": "narration",
            "text": "주빈은 사사라키가와 연이 깊다며 통행패를 꺼내 보였다. 문지기들은 잠시 눈빛을 주고받더니 문제를 일으키지 말라는 경고와 함께 무거운 성문을 열었다. 집무실에서 샹그리아는 주빈과 그의 어깨 위 작은 검버섯 주령을 훑어보고 혼잣말을 흘렸다."
          },
          {
            "type": "dialogue",
            "text": "샹그리아: “오펠님은 이런 아이를…… 뭐, 따라오도록. 네가 원하는 걸 보여 줄게.”"
          },
          {
            "type": "heading",
            "text": "2. 룬으로 열린 지하 복도와 금지된 모습"
          },
          {
            "type": "narration",
            "text": "지하실 왼편에서 샹그리아가 주문을 외자 석벽의 룬이 비스듬히 반응하며 서늘한 주력이 일궈졌다. 주빈의 방계가 공명하는 가운데 길고 어두운 복도가 드러났다. 끝에는 푸르스름한 전이진 위로 기괴하고 창백하게 피어난 하얀 뿌리, 식신 마허라의 금지된 모습이 있었다. 방계와 뼈를 직접 긁는 듯한 소음이 주빈의 귓가에 꽂혔다."
          },
          {
            "type": "dialogue",
            "text": "식신 마허라: 『주…..빈….왔….는….가…… 드….디….어…….왔….어』"
          },
          {
            "type": "heading",
            "text": "3. 백마력의 역류와 마지막 부탁"
          },
          {
            "type": "narration",
            "text": "주빈이 주력을 주입해 보았으나 미약한 주력으로는 해결할 수 없었다. 오히려 하얀 뿌리에서 역류한 서늘한 백마력(白魔力)이 온몸을 휘감았다. 주빈이 숨을 헐떡이며 고통에 겨워하는 사이 식신의 음성이 다시 들려왔다."
          },
          {
            "type": "dialogue",
            "text": "식신 마허라: 『삼…천….은…본…디…내…가…만….든….땅……허…나…그…녀…석…이…날…배…신…하…고…이….리….』\n식신 마허라: 『….부디….가져와….다오…..나의…근원이….되는….버섯을…..그것…만이…필요하다…』\n식신 마허라: 『법신의……법신의…..버섯이다……그게 필요해…………부디…..가져와다오……』"
          },
          {
            "type": "closing",
            "text": "백마력을 과다하게 흡입한 주빈은 그 자리에서 기절하고 말았다. 샹그리아 부관이 다급히 그를 부축하며 여담의 막이 내렸다."
          },
          {
            "type": "heading",
            "text": "여담 정산 및 보상 내역"
          },
          {
            "type": "result",
            "text": "영구 스탯 변화 — 주빈의 마력 +7 (10 → 17).\n상태 변화 — 백마력 과다 흡입으로 일시 기절. 샹그리아 부관의 부축을 받았다."
          },
          {
            "type": "narration",
            "text": "새 인물 — 샹그리아가 언급한 ‘오펠님’.\n삼천세계의 진실 — 마허라의 말에 따르면 삼천은 본디 마허라가 만든 땅이며, ‘그 녀석’의 배신으로 하얀 뿌리의 모습에 묶였다."
          },
          {
            "type": "result",
            "text": "핵심 퀘스트 — 식신 마허라의 근원인 ‘법신의 버섯’을 찾아 가져올 것."
          }
        ]
      },
      {
        "id": "aslan-lightning-domain-two-paths",
        "category": "extra-dimensional",
        "date": "여신력 1788년 1월 9일 아침",
        "session": "뇌의 영지와 두 가지 가능성",
        "participants": [
          "아스란 (단독)"
        ],
        "cast": [
          "해골 얼굴의 수문장 켈로스",
          "어린 뇌왕(雷王)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 비차원 ‘뇌(雷)의 영지’, 호수 위 다리 → 뇌성문 → 붉은 성 회랑 → 알현실."
          },
          {
            "type": "heading",
            "text": "1. 뇌의 영지 도착과 해골 수문장과의 해후"
          },
          {
            "type": "narration",
            "text": "아스란은 붉은 하늘과 붉은 벼락, 붉은 성이 펼쳐진 비차원의 뇌의 영지에 당도했다. 벼락이 수면을 울리는 호수 위 다리를 건너 뇌성문 앞에서 창을 짚은 해골 얼굴의 수문장 켈로스와 마주했다. 아스란은 과거의 참상에 대해 죄책감을 표하며 사과하고, 살아 있는 모습을 보니 다행이라 전했다. 켈로스는 호탕하게 웃으며 그를 붉은 성 안으로 들여보냈다."
          },
          {
            "type": "heading",
            "text": "2. 회랑의 통과와 어린 뇌왕 알현"
          },
          {
            "type": "narration",
            "text": "아스란은 실제 세월의 변화와 해묵은 기억 사이의 간극을 되짚으며 회랑을 지나 알현실에 들어섰다. 텅 빈 알현실 끝 높은 옥좌에는 어린 소년 모습의 뇌왕이 홀로 앉아 있었다."
          },
          {
            "type": "dialogue",
            "text": "아스란: “계위를 건너뛰고 다시 한 번 영혼의 힘을 거머쥐고 싶다.”\n뇌왕: “언더리치… 그 이상의 가능성을 제시해 달라는 거군…”"
          },
          {
            "type": "heading",
            "text": "3. 뇌왕이 제시한 두 가지 가능성"
          },
          {
            "type": "dialogue",
            "text": "뇌왕: “와가타.. 나라바. 후탓츠노 가노세오 다이시 스르...” (알겠다… 그렇다면, 두 가지 가능성을 제시하지…)"
          },
          {
            "type": "result",
            "text": "시니가미의 길 — 삼천의 ‘인륜의 죽음을 총괄하는 명부’를 손에 넣어 시니가미가 된 뒤, 장의사를 알현해 즉사기를 얻는다."
          },
          {
            "type": "result",
            "text": "뇌신의 길 — 삼천의 뇌신에게 극의를 전수받고 ‘푸르게 타오르는 심장’을 씹어 《청뢰》와 《번뢰》를 손에 넣는다. 이를 통해 뇌왕을 능가하는 새로운 경지에 오른다."
          }
        ]
      },
      {
        "id": "tinkerer-god",
        "category": "extra-dimensional",
        "session": "땜장이의 신",
        "participants": [
          "헤르메스(기계공)",
          "얄다바오트(피의 남작)"
        ],
        "cast": [
          "시그 싱 (백색 여우의 몸을 가진 땜장이이자 대장장이의 신)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 의지와 음영만이 존재하며 주기적인 땜장이질 소리가 울리는 우주적 차원의 틈."
          },
          {
            "type": "heading",
            "text": "1. 우주적 차원의 틈에서의 조우"
          },
          {
            "type": "narration",
            "text": "빛도 시간의 결도 무너진 차원의 틈에서, 오토파츠 레그와 스팀 부스터가 가루가 되어 떨어진 헤르메스와 카르빈 성채의 청염 속에서 회색빛 재로 바스러지던 얄다바오트가 마주 섰다. 두 사람 앞에서 백색 여우의 몸을 가진 땜장이의 신 시그 싱이 쇠망치를 두드려 갈라진 차원의 이음새를 기우고 있었다."
          },
          {
            "type": "heading",
            "text": "2. 시그 싱의 거절과 ‘공통점’의 간파"
          },
          {
            "type": "narration",
            "text": "시그 싱은 재료도 없이 강화를 요구하는 두 사람에게 기가 차다는 반응을 보이며, 수인(獸人)이 아닌 인간이나 마족에게 공예술을 전파할 생각은 없다고 선을 그었다. 그러나 두 사람 모두 무(無)에서 유(有)를 만들고자 한다는 공통점을 알아보고, 영겁을 빚어내는 공예를 곁에서 감상하도록 허락했다. 이어 각자 궁극적으로 무엇을 만들고 싶은지 물었다."
          },
          {
            "type": "heading",
            "text": "3. 얄다바오트의 수복과 헤르메스의 마법공학 선언"
          },
          {
            "type": "dialogue",
            "text": "얄다바오트: “우선 나의 아카샤를 다시 수복하고 싶다. 하고 싶은 것이 많아, 그렇기에 가르침을 받고 싶다.”"
          },
          {
            "type": "narration",
            "text": "시그 싱은 크게 동요하지 않고 묵묵히 땜질을 이어 갔다. 헤르메스가 고속 비행과 강력한 폭격이 가능한 비행장치, 마나 없이 움직이는 거대한 장갑차와 포를 단 플랫폼을 구상하고 기계와 공학으로 검과 마법을 쓸모없게 만들겠다고 선언하자 그의 복슬한 귀가 쫑긋했다."
          },
          {
            "type": "dialogue",
            "text": "시그 싱: “하늘을 가르는 거대한 비행장치에, 고속 비행, 거기다 상공에서 내리꽂는 강력한 폭격 병기라니……! 고작 쇠붙이와 증기 좀 만지던 녀석이, 머릿속에 아주 미친 물건을 품고 있었구먼!”"
          },
          {
            "type": "narration",
            "text": "헤르메스의 선언에 매료된 시그 싱은 광기 어린 미소를 지으며 허공에 은빛 격자 설계도를 펼쳤다. 공예술의 비전은 전수할 수 없지만 그 기계의 첫 나사 하나쯤은 함께 맞춰 보겠다고 화답했다."
          },
          {
            "type": "heading",
            "text": "비차원 여담 정산 요약"
          },
          {
            "type": "loot",
            "text": "헤르메스·얄다바오트 — 시그 싱과 함께 맞춘 첫 번째 나사, 준전설급 재료 「백고운의 나사」 획득."
          },
          {
            "type": "result",
            "text": "헤르메스 — 마법공학과 비행 병기 구상을 통해 「크래프트」 강화.\n얄다바오트 — 아카샤 수복 의지와 영겁의 공예를 감상한 깨달음으로 공예 스킬 「혈류창조」 획득."
          }
        ]
      },
      {
        "id": "extra-dimensional-daylily",
        "category": "extra-dimensional",
        "chapter": "비차원 여담",
        "session": "아스라히 핀 원추리",
        "date": "여신력 1788년 1월 11일 새벽녘",
        "participants": [
          "클로비스",
          "라피스 아퀼라",
          "아기용 에리스"
        ],
        "cast": [
          "이카투스 (붉은 넥타이를 맨 사내 · 클로비스의 남편)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 그라니칸의 사막 (뜨거운 모래 언덕과 아지랑이 너머)"
          },
          {
            "type": "heading",
            "text": "1. 그라니칸의 재개와 풍뎅이의 인도"
          },
          {
            "type": "narration",
            "text": "눈부신 정오의 태양과 화기로운 꽃향기가 감도는 그라니칸의 사막에서 클로비스와 라피스 아퀼라가 다시 눈을 떴다."
          },
          {
            "type": "narration",
            "text": "라피스의 품에서 날아오른 아기용 에리스는 동족의 기운을 느끼고 곧장 클로비스의 어깨에 파고들어 애교를 부렸다."
          },
          {
            "type": "narration",
            "text": "클로비스가 에리스를 다정히 쓰다듬으며 날린 풍뎅이(판정: 대성공 18)가 황금빛 궤적을 그리며 사막 너머로 날아갔고, 그 뒤를 따라간 두 사람은 아지랑이 속에 서 있는 붉은 넥타이를 맨 사내와 마주했다."
          },
          {
            "type": "heading",
            "text": "2. 아스라히 핀 원추리꽃과의 재회"
          },
          {
            "type": "narration",
            "text": "사막과 어울리지 않는 단정한 차림의 사내는 클로비스를 보자마자 가슴에 손을 얹고 정중히 고개를 숙이며 깊은 미소를 지었다."
          },
          {
            "type": "dialogue",
            "text": "“아스라히 핀 원추리꽃…… 그대의 얼굴을 다시 보게 되다니…… 심장이 멎을 것만 같군요…….” — 이카투스"
          },
          {
            "type": "narration",
            "text": "사내는 곁에 선 라피스 아퀼라 역시 ‘번류를 깨달은 기사’이자 얄타퀴드와 함께 여신을 구한 용사로 정확히 알아보고 정중히 인사를 건넸다."
          },
          {
            "type": "heading",
            "text": "3. 고쳐 맨 붉은 넥타이와 털어놓은 고민"
          },
          {
            "type": "narration",
            "text": "클로비스가 자연스레 다가가 이카투스의 삐뚤어진 붉은 넥타이를 고쳐 매어 주자, 사내는 벅찬 감격과 애틋함을 숨기지 못했다."
          },
          {
            "type": "dialogue",
            "text": "“아내가 남편을 만나러 오는 건 흔한 일이잖아요? 오랜만이에요, 이카투스. 당신은 여전히 모습이 변함이 없네요.” — 클로비스"
          },
          {
            "type": "narration",
            "text": "클로비스는 아버지를 먼저 만나 뵙고 왔다는 소식과 함께, 에리스의 성장부터 삼천의 임무, 상왕과 백록의 수호, 귀인의 규합까지 겹겹이 쌓인 무거운 짐 때문에 시간과 몸이 부족하다는 근심을 털어놓았다. 이에 이카투스는 혼자서 모든 계절의 무게를 짊어지려 하지 말고 곁에 선 이들의 손을 빌려 짐을 나누라는 따뜻한 조언을 남겼다."
          },
          {
            "type": "heading",
            "text": "4. 붉은 혼의 공명"
          },
          {
            "type": "narration",
            "text": "클로비스의 도움을 받아 달라는 요청에 이카투스는 흔쾌히 응하며, 자신이 줄 수 있는 가장 큰 것인 ‘자신의 혼(魂)’을 내어주겠다고 답했다."
          },
          {
            "type": "dialogue",
            "text": "“제가 드릴 수 있는 가장 큰 것은…… 흐음…… 아무래도 저 자체의 혼(魂)일 것 같습니다.” — 이카투스"
          },
          {
            "type": "narration",
            "text": "이내 사내의 형상은 눈부신 ‘붉은 혼’의 빛줄기로 응축되어 허공을 맴돌더니, 클로비스의 가슴팍으로 스며들어 조용히 깃들었다."
          },
          {
            "type": "heading",
            "text": "비차원 여담 정산 요약"
          },
          {
            "type": "result",
            "text": "클로비스 — 이카투스의 붉은 혼이 깃듦. [이카투스의 스탠드 슬롯 열람] 이벤트 활성화."
          },
          {
            "type": "result",
            "text": "에리스 — 클로비스와의 유대감 상승. 동족의 기운에 안정감을 느끼며 곁에 자리 잡음."
          },
          {
            "type": "result",
            "text": "서사 단서 — 이카투스와 클로비스의 관계 및 과거 인연 확인. 혼자 짊어지려 하지 말고 곁의 이들과 짐을 나누라는 조언 확보."
          }
        ]
      },
      {
        "id": "extra-dimensional-blood-pact-oracle",
        "category": "extra-dimensional",
        "chapter": "비차원 여담",
        "session": "잔혹하고 거대한 신탁",
        "date": "여신력 1788년 1월 11일 점심",
        "participants": [
          "필립스 프리오",
          "얄다바오트(얄타퀴드)"
        ],
        "cast": [
          "복왕 (사신마 · 칠황 최고의 자리에 군림하는 자)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 진리의 푸르른 공간"
          },
          {
            "type": "heading",
            "text": "1. 진리의 공간과 청염의 새"
          },
          {
            "type": "narration",
            "text": "어둠도 소란도 닿지 않는 아득한 경계, 진리의 푸르른 공간 한가운데서 필립스 프리오와 얄다바오트가 눈을 떴다. 발아래 펼쳐진 시퍼런 수면과 맑은 정적 속에서, 두 사람의 손등 위 검은 인장이 청염(靑炎)의 파동에 화답하며 고동쳤다."
          },
          {
            "type": "dialogue",
            "text": "필립스 프리오: “얄바타오트, 우리는 나아가야한다. 진리로.”"
          },
          {
            "type": "dialogue",
            "text": "얄타: \"...불쾌한 청색과... 네놈이냐...\""
          },
          {
            "type": "narration",
            "text": "곧이어 공간을 찢고 푸르게 불타는 새 한 마리가 급강하 공격을 가해 왔으나, 두 사람은 지체 없이 맞섰다. 얄다바오트가 적혈포식으로 새의 본체를 집어삼켰고, 필립스 프리오는 오러를 응용한 검기로 흩어진 청염을 손바닥 안으로 온전히 회수했다."
          },
          {
            "type": "heading",
            "text": "2. 복왕(사신마)의 현현과 사언(死言)"
          },
          {
            "type": "narration",
            "text": "불꽃을 취한 두 사람의 행동에 진리의 공간이 진동하며, 호탕하고 압도적인 음성이 허공을 메웠다."
          },
          {
            "type": "dialogue",
            "text": "복왕(사신마): “하하하……! 필립스…… 그래…… 그 야망이다! 모름지기 그래야 짐의 사도(使徒)를 칭할 수가 있지!”"
          },
          {
            "type": "narration",
            "text": "푸르른 불꽃들이 응집하며 형상을 축조했다. 안면 절반을 청마(靑魔)에게 잠식당한 채, 스스로 사신마(神魔)의 작위이자 칠황 최고의 자리에서 단 한 번도 내려온 적 없는 자가 모습을 드러낸 것이다."
          },
          {
            "type": "narration",
            "text": "복왕은 먼저 필립스에게 엄숙한 사언(死言)을 전했다."
          },
          {
            "type": "dialogue",
            "text": "복왕(사신마): “사언을 전하지, 필립스. 그대의 반려인은 마지막 순간까지 지조를 지켰도다……. 그녀는 그 악마의 아이를, 삼천(三千)의 가장 안전하고도 가장 위험한 곳에 남겨 두었지…….”"
          },
          {
            "type": "narration",
            "text": "필립스는 그저 잃어버린 아내와 아이를 되찾고자 하는 순수한 염원만을 조용히 다잡았다. 이어 복왕은 얄다바오트를 향해 그의 숙원을 물으며, 두 사람을 향해 거역할 수 없는 선언을 내렸다."
          },
          {
            "type": "heading",
            "text": "3. 혈맹신탁(血盟神託)과 진리의 본질"
          },
          {
            "type": "dialogue",
            "text": "복왕(사신마): “복왕의 사도는 그대들 단 둘뿐…… 여태까지의 서사가 어찌되었건, 둘은 서로를 믿으라. 이제부터 둘은 형제가 되어 가는 것이다. 고대신의 이름 아래…… 그리고 본좌의 이름 아래…… 피의 맹세를 맺으리라.”"
          },
          {
            "type": "narration",
            "text": "필립스의 손바닥 안 청염과 얄다바오트 뱃속의 불씨, 그리고 두 사람의 검은 인장이 일제히 타오르며 수면 위에 거대한 맹세의 문양이 피어올랐다. 두 사람은 복왕의 앞에서 혈맹신탁을 맺고, 함께 진리를 찾아낼 것을 굳게 약조했다."
          },
          {
            "type": "narration",
            "text": "마지막으로 복왕은 자신이 아는 진리를 들려주며 여담을 갈무리했다."
          },
          {
            "type": "dialogue",
            "text": "복왕(사신마): “삼천의 모든 서사는 하나의 거대한 껍데기에 불과하며, 끝을 맺지 못한 기억의 잔재들이 서로를 조르며 버티는 곳이지……. 거짓된 껍데기를 깨고 잊힌 서사의 마지막 문장을 직접 써 내려가는 자만이, 비로소 이 반복되는 진리의 감옥을 찢고 나갈 수 있다.”"
          },
          {
            "type": "heading",
            "text": "여담 정산 및 보상 내역"
          },
          {
            "type": "result",
            "text": "칭호 / 가호 정식 승격: 정복왕의 가호 ➔ 복왕의 혈맹사도 (필립스 프리오 · 얄다바오트)"
          },
          {
            "type": "result",
            "text": "서약 및 관계: 필립스와 얄다바오트는 복왕의 단 둘뿐인 사도이자 피로 맺어진 형제로서, 혈맹신탁 아래 함께 진리를 찾기로 약조함"
          },
          {
            "type": "result",
            "text": "필립스의 반려인(메피스타)은 마지막까지 지조를 지켰으며, 악마의 아이를 삼천의 가장 안전하고도 가장 위험한 곳에 남겨 두었음"
          },
          {
            "type": "result",
            "text": "필립스의 의지: 화신을 배반하는 것이 아닌, 오직 아내와 아이를 되찾는 것을 목표로 삼음"
          },
          {
            "type": "result",
            "text": "진리의 본질: 삼천의 모든 서사는 끝을 맺지 못한 기억의 잔재이며, 마지막 문장을 직접 써 내려가는 자만이 감옥에서 벗어날 수 있음"
          }
        ]
      },
      {
        "id": "side-no-paradise-in-flight",
        "category": "crescent-company",
        "chapter": "여담",
        "session": "도망친 곳에 낙원은 없다",
        "date": "여신력 1788년 1월 13일 새벽 심야",
        "participants": [
          "용기사(라피스 아퀼라)",
          "염왕(아스란)"
        ],
        "cast": [
          "오펠 사사라키"
        ],
        "lines": [
          {
            "type": "heading",
            "text": "1. 아스란과의 조우와 오펠 연결 시도"
          },
          {
            "type": "narration",
            "text": "용기사(라피스 아퀼라)는 예상치 못한 곳에서 염왕(아스란)과 마주침. 염왕은 스스로를 단체에서 이끄는 역할을 자처하곤 하지만 사실 혼자가 좋으며, 각자 세상의 주인공이라 여기는 중구난방한 무리 속에 있을 수 없다고 털어놓음."
          },
          {
            "type": "narration",
            "text": "라피스는 보이지 않는 누군가의 시선을 느끼며 잠시 말을 끊었으나, 이내 사력(死力)으로 오펠 사사라키와 연결을 시도함. 바닥이 부글부글 끓어오르는 징조 속에서 염왕의 보조를 받아 [달과의 조응 공명 D20] 판정을 통해 오펠과 연결하는 데 성공함."
          },
          {
            "type": "heading",
            "text": "2. 108년 만의 예지몽과 « 데블 다이스 »"
          },
          {
            "type": "narration",
            "text": "연결된 오펠은 귀인들의 선택을 존중한다고 말하며 108년 만에 꾼 계시몽을 전함. 그 꿈에서 아스란이 삼천의 어느 동굴에서 보물 « 데블 다이스 »를 발견하는 모습을 보았다고 알림."
          },
          {
            "type": "narration",
            "text": "라피스가 '유혹에 빠진다는 의미'라 짚자, 오펠은 악마의 꿈은 반드시 실현되며 귀인들의 여정이 시작되면 데블 다이스 또한 세상에 존재하게 된다고 경고함."
          },
          {
            "type": "narration",
            "text": "라피스는 욕망을 품을 자가 생기기 전에 찾아내 폐기해야 한다고 말했고, 염왕 역시 과거 동료가 쓰던 물건이기에 그 권능을 뼈마디까지 기억한다고 덧붙임. 오펠은 그 주사위를 통제할 자제심을 지닌 이는 라피스, 아스란, 클로비스 셋뿐이라 평가하며, 차라리 그들에게 안착되어야 한다고 말함."
          },
          {
            "type": "heading",
            "text": "3. 조력 맹세와 거처 제안"
          },
          {
            "type": "narration",
            "text": "오펠의 제안에 라피스가 \"이번 생에선 나 라피스 아퀼라가 당신의 그림의 주인공이 되어드리죠.\"라며 응하자, 오펠은 훌륭한 의지라며 흡족해함. 오펠은 주사위를 찾아준다면 사례하고 그 권능 또한 일행에게 맡기겠다고 약속함."
          },
          {
            "type": "narration",
            "text": "잠시 무거운 정적이 흐른 뒤, 오펠은 분쟁과 희극이 아닌 오롯이 진실된 마음으로 귀인들의 여정을 돕겠다며 정중히 허리를 숙여 맹세함."
          },
          {
            "type": "narration",
            "text": "일행이 거처가 필요함을 언급하자, 오펠은 자신의 아공간은 삼천의 영향 밖이라 온전치 못하니 삼천에 있는 자신의 친척 조카뻘 되는 마족에게 기별을 넣어 머물 곳을 마련하겠다고 제안함. 라피스는 백궁과 원활하게 오갈 수 있도록 아무도 모를 뒷길에 작은 포탈(연결 통로)을 열어 달라고 요청함."
          },
          {
            "type": "heading",
            "text": "4. 예속의 끝과 다음 행보"
          },
          {
            "type": "narration",
            "text": "오펠은 이미 예속은 끝난 지 오래이며 실낱같은 주력으로 붙잡고 있었을 뿐이라고 말하며, 우선 비어 있는 숙소로 돌아가 잠을 청하라고 권함."
          },
          {
            "type": "narration",
            "text": "이에 라피스는 체력과 마력 회복을 요청하면서 우선 백궁으로 돌아가기로 하고, 내일 방문할 테니 샹그리아에게 기별을 넣어 달라고 부탁함. 염왕 역시 상왕을 만나고 샹그리아와 조우한 뒤, 동굴로 향하기 전 잠깐 스킬 연구를 진행하겠다는 계획을 남기며 여담을 마무리함."
          },
          {
            "type": "heading",
            "text": "결과 및 다음 목표 요약"
          },
          {
            "type": "result",
            "text": "신규 정보 및 임무: 삼천의 동굴에 나타날 악마의 보물 « 데블 다이스 » 탐색 및 회수"
          },
          {
            "type": "result",
            "text": "관계 변화: 오펠 사사라키가 진실된 마음으로 귀인들의 여정을 돕기로 맹세함."
          },
          {
            "type": "result",
            "text": "다음 행보: 백궁 귀환 및 회복 → 상왕 대면 및 샹그리아 조우 → 스킬 연구 후 데블 다이스가 있는 동굴로 이동."
          }
        ]
      },
      {
        "id": "extra-dimensional-dragon-wish-orb",
        "category": "extra-dimensional",
        "chapter": "비차원 여담",
        "session": "우주를 품은 여의주",
        "participants": [
          "이미스(폭룡왕)",
          "클로비스 (내면: 이카투스의 붉은 혼)"
        ],
        "cast": [
          "쿠르 요격기 (날개 달린 작은 여우)",
          "갑룡왕 페이기가스"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 용족관리본부 (아스라한 구름 위 초입 → 내부 회랑 → 연회 공간)"
          },
          {
            "type": "heading",
            "text": "1. 아스라한 구름 위, 7년 만의 귀환"
          },
          {
            "type": "narration",
            "text": "순백의 구름 위로 화한 파이프 향이 짙게 피어오르는 가운데, 이미스와 클로비스가 용족관리본부 초입에 당도했다."
          },
          {
            "type": "dialogue",
            "text": "“참으로 오래간만에 이 곳에 다시 오게 될 줄이야.” — 이미스"
          },
          {
            "type": "narration",
            "text": "이내 날개 달린 작은 여우 쿠르 요격기가 날아와 이미스를 ‘폭룡왕님’이라 부르며 반갑게 맞이했고, 곁의 클로비스를 ‘화룡님’으로 알아보고 당황하면서도 공손히 내부로 길을 안내했다."
          },
          {
            "type": "heading",
            "text": "2. 갑룡왕의 환대와 ‘어두운 삼천’"
          },
          {
            "type": "narration",
            "text": "거대한 석조 회랑 너머에서 모습을 드러낸 갑룡왕은 7년 만의 재회를 기뻐하며 두 사람을 식사가 차려진 연회 공간으로 이끌었다. 고귀한 손놀림으로 스테이크를 썰며 이미스가 몸담은 ‘어두운 삼천’의 근황을 묻던 갑룡왕은, 그곳에 은행이 없다는 이야기를 듣고 인자한 웃음을 터뜨렸다."
          },
          {
            "type": "dialogue",
            "text": "“은행이 없다라…… 북쪽 은행이 차갑지만, 서린 정을 그 대륙에도 전파해야겠군. 허허.” — 갑룡왕"
          },
          {
            "type": "heading",
            "text": "3. 우주를 품은 여의주와 적응"
          },
          {
            "type": "narration",
            "text": "갑룡왕은 품에서 용족의 혈류와 기운을 응축한 근원의 결정—여의주(如意珠)를 꺼내 놓았다. 이는 지친 혈류를 바로잡고 흩어진 기운을 묶어 주는 정갈한 힘으로, 은행조차 없는 차가운 땅에 작은 등불과 방패가 되어 줄 보옥이었다."
          },
          {
            "type": "narration",
            "text": "이미스가 우주를 품은 듯 맹랑하게 일렁이는 여의주함을 받아 들자, 거센 파동을 안정시키기 위해 클로비스가 「황금 까마귀 주사위」를 사용해 이미스를 보조했다."
          },
          {
            "type": "result",
            "text": "보조 적용: 황금 까마귀 주사위 ×1 소모 (월속 계율 100% + 행운 보너스 70% 가중)"
          },
          {
            "type": "result",
            "text": "클로비스의 보조와 이미스 본연의 바람 제어가 맞물리며, 이미스가 여의주에 온전히 적응하는 데 성공했다."
          },
          {
            "type": "heading",
            "text": "용족관리본부 정산 요약"
          },
          {
            "type": "result",
            "text": "이미스 — 여의주(如意珠) 적응 완료. 바람 제어와 클로비스의 보조로 맹랑한 기운 제어에 성공했다."
          },
          {
            "type": "result",
            "text": "클로비스 — 황금 까마귀 주사위 ×1 소모. 준희귀 소모품 (월속 계율 100% / 행운 보너스 70% 가중)."
          },
          {
            "type": "result",
            "text": "세력 / 인맥 — 갑룡왕 및 쿠르 요격기와 재회. 어두운 삼천에 북쪽 은행의 정(精)을 전파할 여지를 확보했다."
          }
        ]
      },
      {
        "id": "side-unreachable-threshold",
        "category": "crescent-company",
        "chapter": "여담",
        "session": "닿지 않는 문턱",
        "date": "여신력 1788년 1월 14일",
        "participants": [
          "라피스 아퀼라 (금창쇄 소지)",
          "아스란 (염왕)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 경유지 — 빈 숙소 → 제1번대 참백궁(상아의 알현실) → 동부 제8번대 마허라 성채(샹그리아 집무실 · 아수라행 전이진) → 제5번대 아수라(나락의 동굴) → 제1번대 참백궁(풀쉬메트 집무실)"
          },
          {
            "type": "heading",
            "text": "1. 빈 숙소의 이변과 백궁 상아의 알현실"
          },
          {
            "type": "narration",
            "text": "오펠 사사라키의 조언대로 빈 숙소에서 휴식을 취하고 깨어난 라피스 아퀼라와 아스란 앞에 기척 없이 묘령의 여인이 현현함."
          },
          {
            "type": "narration",
            "text": "이후 클로비스와의 대담을 마친 두 사람은 서둘러 채비를 마치고 백궁의 상아의 알현실로 향함. 제지하는 엔젤릭버스터가 없는 가운데, 라피스의 손에 들린 금창쇄가 광활하게 빛나며 백옥 같은 알현실 문이 열림."
          },
          {
            "type": "narration",
            "text": "알현실의 상왕 파르바티 살사는 손아귀에 푸르른 13개의 구슬을 펼침. 그중 하나는 깨지기 일보 직전이었고, 다른 하나는 구슬이라기보다 작은 불씨에 가까웠음."
          },
          {
            "type": "narration",
            "text": "라피스가 구슬의 균열과 만악의 원흉으로 광대(조커)를 지목하고 «데블 다이스»의 단서를 보고했으나, 상왕은 뇌오니 및 5번대 지하 침악귀 토벌 공적을 치하하면서도 광대가 만악이라는 주장에 깊은 의문을 품으며 짙어진 다크서클과 함께 극심한 피로를 호소함."
          },
          {
            "type": "narration",
            "text": "두 사람은 추후 정보와 아이템 수령을 기약하고, 아스란의 백색관문 개방(대성공)으로 단숨에 제8번대 마허라 성채로 이동함."
          },
          {
            "type": "heading",
            "text": "2. 마허라 성채, 샹그리아 부관과의 대담 및 삭혼 합류"
          },
          {
            "type": "narration",
            "text": "마허라 성채 내 샹그리아 사사라키 부관의 집무실을 찾은 일행은 작은 마늘빵을 대접받으며 거점 제공과 지원, 데블 다이스 수색 협조를 요청함."
          },
          {
            "type": "narration",
            "text": "샹그리아는 당주(호인 레이바라)가 지원하는 다른 귀인 일행 때문에 정식 거점 제공은 확답하기 어렵다며 선을 그었으나, 아스란이 데블 다이스가 고대신 만라가 창조한 신격에 가까운 성물임을 밝히자 태도를 진지하게 바꾸어 수색 정보 및 은밀한 협조를 약속함."
          },
          {
            "type": "narration",
            "text": "이때 합류한 겟쇼우가 손아귀에서 인간의 언어를 구사하는 작은 불씨(라그니스의 삭혼)를 꺼내 보였고, 일행(아스란, 라피스, 겟쇼우, 삭혼)은 그들을 무시한 채로 샹그리아의 안내를 받아 제5번대 아수라로 향하는 지하 전이진에 당도함."
          },
          {
            "type": "heading",
            "text": "3. 나락의 동굴 수색과 헤르메스 발견"
          },
          {
            "type": "narration",
            "text": "전이진을 넘어 나락의 동굴에 소환된 라피스와 아스란은, 눅눅하고 쇠 냄새가 진동하는 바닥에 창백한 얼굴로 쓰러져 있는 소녀 기계공 헤르메스를 발견함."
          },
          {
            "type": "narration",
            "text": "두 사람은 서둘러 동굴을 샅샅이 수색하고, 마지막에는 눈을 감고 기운까지 더듬어 보았으나 «데블 다이스»는커녕 작은 비광석이나 신물, 마력·신력의 파동조차 일체 감지되지 않음. 그저 사로나이트 광물 노예들이 규칙적으로 곡괭이질을 반복하고 있을 뿐이었음."
          },
          {
            "type": "heading",
            "text": "4. 풀쉬메트의 조언과 남겨진 의문"
          },
          {
            "type": "narration",
            "text": "백궁의 풀쉬메트 집무실로 복귀한 두 사람은 ‘나락 같은 상징적인 동굴’의 후보지를 문의함. 풀쉬메트는 나락의 눈/지하 봉인 동굴 외에 제2번대 나가의 지하 퇴루, 제8번대 마허라의 지하 수로·폐갱도, 제4번대 간다르의 뇌옥 심층부를 언급하며, 지형이 아닌 비유나 봉인된 공간일 가능성도 제시함."
          },
          {
            "type": "narration",
            "text": "진척 없이 하루를 마무리하는 두 사람 사이로 짙은 의문이 남음. 동굴을 수색할 때 정작 ‘위(천장)’를 올려다보지 않았다는 점, 그리고 신격에 가까운 성물인 «데블 다이스»가 그리 쉽게 발견될 수 있을지에 대한 회의감과 함께 이날의 여정이 갈무리됨."
          },
          {
            "type": "heading",
            "text": "결과 및 다음 과제 요약"
          },
          {
            "type": "subheading",
            "text": "획득 정보"
          },
          {
            "type": "result",
            "text": "상왕이 관리하는 13개의 구슬 중 1개는 파손 직전, 1개는 작은 불씨 상태."
          },
          {
            "type": "result",
            "text": "샹그리아 부관의 수색 정보 및 은밀한 협조 확보 (정식 거점 제공은 보류)."
          },
          {
            "type": "result",
            "text": "나락의 동굴에서 의식을 잃은 헤르메스 발견."
          },
          {
            "type": "result",
            "text": "풀쉬메트로부터 상징적 동굴 후보지(지하 퇴루, 마허라 지하 수로·폐갱도, 뇌옥 심층부) 정보 확보."
          },
          {
            "type": "subheading",
            "text": "미해결 의문 및 다음 목표"
          },
          {
            "type": "result",
            "text": "나락의 동굴 재방문(천장 수색) 여부 결정, 혹은 다른 상징적 동굴 후보지 탐색."
          },
          {
            "type": "result",
            "text": "의식을 잃은 헤르메스의 상태 확인 및 수습."
          },
          {
            "type": "result",
            "text": "«데블 다이스»의 진짜 행방 추적."
          }
        ]
      },
      {
        "id": "special-committee-sickness-of-oblivion",
        "category": "special-committee",
        "chapter": "화신부활 특위",
        "session": "망각에 이르는 병",
        "date": "여신력 1788년 1월 14일",
        "participants": [
          "겟쇼우",
          "라그니스(삭혼)"
        ],
        "cast": [
          "라피스",
          "아스란",
          "호인 레이바라",
          "메피스타"
        ],
        "lines": [
          {
            "type": "heading",
            "text": "겟쇼우의 복귀와 삭혼(削魂)의 이동"
          },
          {
            "type": "narration",
            "text": "믿었던 필립스의 배신으로 푸르른 심장을 잃고 어디로도 움직일 수 없게 된 라그니스의 불꽃은 이제 신이라 칭하기에도 민망할 만큼 초라해져 있었다."
          },
          {
            "type": "narration",
            "text": "잠시 숙면을 취하고 돌아온 겟쇼우가 이 초라한 잔해를 마주하자, 라그니스의 삭혼이 겟쇼우의 월령(月靈) 속에 깃들었다."
          },
          {
            "type": "narration",
            "text": "월령은 나가 영역(2번대)에 7개, 마허라 번대(8번대)에 2개의 구슬을 탐지했으며, 겟쇼우는 스스로의 판단으로 동부 마허라 성채(8번대)를 행선지로 삼았다."
          },
          {
            "type": "narration",
            "text": "8번대 부관 집무실에서 라피스와 아스란을 만났으나, 가벼운 문답 이후 무력 충돌 없이 헤어진다."
          },
          {
            "type": "heading",
            "text": "호인 레이바라의 질책, 라그니스의 소멸, 그리고 메피스타의 각성"
          },
          {
            "type": "narration",
            "text": "평소처럼 집무를 보던 호인 레이바라의 집무실로 들어선 겟쇼우와 월령 속의 라그니스."
          },
          {
            "type": "narration",
            "text": "레이바라는 푸른 심장도, 금쇄창도, 그리고 무엇보다 8번대 마허라의 보검인 혈명검까지 적의 손에 모두 내준 라그니스를 유리알처럼 매서운 눈초리로 질책했다."
          },
          {
            "type": "narration",
            "text": "변명조차 통하지 않는 냉혹한 분위기 속에서, 레이바라는 더 이상의 자비나 선택지 없이 라그니스의 청염의 불씨를 단박에 꺼 버리며 그를 완전히 소멸시켰다. 한때 세계를 뒤흔들던 신격의 마지막 잔해는 그렇게 흔적도 없이 잿더미로 흩어졌다."
          },
          {
            "type": "narration",
            "text": "직후, 마허라 성채의 냉동실에서 깊은 잠에 빠져 있던 메피스타가 깨어났다. 그러나 그녀는 과거의 기억을 모두 잃어버린 채 망각의 저주에 걸린 상태였다."
          },
          {
            "type": "closing",
            "text": "모든 처분을 마친 호인 레이바라는 백면의 자객 겟쇼우를 향해, 이제 귀인 일행에 협조하여 삼천세계의 종막을 거둘 것을 정식으로 지시했다."
          }
        ]
      },
      {
        "id": "special-committee-gnisila-contract",
        "category": "special-committee",
        "chapter": "긴급여담",
        "session": "그니실라의 계약",
        "participants": [],
        "cast": [
          "그니실라 (다중인격)",
          "메제펠리스 (육갑의 악마)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 서재 (육갑의 악마 메제펠리스의 억류된 사공간)"
          },
          {
            "type": "narration",
            "text": "시간대: 심야 ~ 1월 14일의 새벽녘으로 추정됨."
          },
          {
            "type": "heading",
            "text": "1. 사공간에서의 조우와 계약 제안"
          },
          {
            "type": "narration",
            "text": "기록될 여지가 없는 자신만의 사공간인 ‘서재’로 그니실라를 들인 육갑의 악마 메제펠리스는, 그니실라 안에 또 다른 인격이 공존한다는 사실을 흥미롭게 바라보며 본격적인 계약을 제안했다."
          },
          {
            "type": "narration",
            "text": "부활의 선택: 메제펠리스가 ‘새로운 육으로서의 부활’과 ‘라그니스로서의 부활’ 중 무엇을 원하느냐고 묻자, 그는 둘 다 해달라며 투정을 부렸으나 그니실라(🔹)는 “당연히 라그니스로서의 부활이다.”라고 못 박았다."
          },
          {
            "type": "narration",
            "text": "완전 현현의 의식: 메제펠리스는 지하의 피니티 프리오를 찾아가 ‘아지랑이 저주 때문에 푸른 심장을 바치고 결계를 해제할 혈명검이 필요하다’고 속인 뒤, 혈명검으로 저주받은 아이의 심장을 꺼내 푸른 심장과 함께 포식하면 완전 현현에 성공할 것이라는 잔혹한 절차를 일러주었다."
          },
          {
            "type": "heading",
            "text": "2. 계약의 대가와 ‘신세계’의 이상"
          },
          {
            "type": "narration",
            "text": "메제펠리스가 요구한 계약의 대가는 단 하나, 여신제업으로 인해 서재에 갇힌 신세를 벗어나는 ‘자유’였다. 그니실라가 화신으로 강림한 뒤 첫마디로 “메제펠리스는 자유를 찾으라”라고 선언하기만 하면 되는 간단한 조건이었다."
          },
          {
            "type": "narration",
            "text": "그니실라가 꿈꾸는 세상: 계약을 앞둔 그니실라는 “간악한 신들도, 죄악을 범하는 귀인들도 모두 사라진 채 모두가 그저 인간으로서 살아가는 세상”을 만들겠다고 선언했다."
          },
          {
            "type": "narration",
            "text": "계약 성립: [화신 완전 강림 현현 계약] 투표(계약 1 / 필완 0)가 가결되며 두 존재는 손을 맞잡았다. 그니실라는 그 세계에서 메제펠리스 역시 평범한 인간이 되겠지만 영원히 자유로울 것이라 약조했다."
          },
          {
            "type": "narration",
            "text": "마지막 보험: 그니실라는 “내가 만일 뜻을 이루지 못하고 죽는다면, 결국 내가 틀렸음을 인정한 것이니 그 귀인들을 용서하라”는 기묘한 보험을 남기며 거래를 마무리했다."
          },
          {
            "type": "heading",
            "text": "3. 완전 현현을 위한 세 가지 조건"
          },
          {
            "type": "narration",
            "text": "거래를 마친 그니실라는 계획을 실행하기 위해 메제펠리스에게 세 가지 조건의 마련을 부탁했다."
          },
          {
            "type": "narration",
            "text": "나만이 해야 할 증거가 있어야 할 것"
          },
          {
            "type": "narration",
            "text": "신뢰를 쌓을 것"
          },
          {
            "type": "narration",
            "text": "필립스를 정신적으로 몰아붙일 환경이 조성될 것 (특히 1번과 3번을 강조)"
          },
          {
            "type": "narration",
            "text": "메제펠리스는 이를 수락하며, 모험 도중 원하는 스킬이 있다면 언제든 전수해 주겠다고 호응했다."
          },
          {
            "type": "heading",
            "text": "4. [후일담] 완전 현현 직후의 공허와 엇갈린 자유"
          },
          {
            "type": "narration",
            "text": "이후 여신력 1월 17일, 마침내 완전 현현이 성사되었으나 그니실라의 반응은 의외로 싸늘했다."
          },
          {
            "type": "narration",
            "text": "공허한 힘: 메제펠리스는 성공을 자축했으나, 그니실라는 “분명 완전현현을 했으나, 아무것도 느껴지지 않군. 원래 신이 되었단 느낌은 이런 건가?”라며 묘한 위화감과 공허함을 드러냈다. 힘 자체는 분명히 얻었기에 몸 안의 파편을 꺼내 현현시킬 준비를 하려 했다."
          },
          {
            "type": "narration",
            "text": "남겨진 악마: 그니실라가 자유가 된 기분을 묻자, 메제펠리스는 나쁘지 않다며 좋은 분을 소개해 주겠다고 가볍게 답한 뒤—정작 자유를 얻었음에도 떠나지 않고 이 서재에 계속 남아 있겠다는 말을 남기고 “그럼 안녕~”이라는 인사와 함께 대화를 매듭지었다."
          },
          {
            "type": "heading",
            "text": "긴급여담 정산 요약"
          },
          {
            "type": "narration",
            "text": "계약 명칭: 화신 완전 강림 현현 계약 (성립 완료)"
          },
          {
            "type": "narration",
            "text": "그니실라의 목표: 라그니스로서의 완전 현현 (피니티 프리오, 혈명검, 푸른 심장 및 아이의 심장 포식) → 귀인과 신이 사라진 인간들의 세상 구축"
          },
          {
            "type": "narration",
            "text": "메제펠리스의 대가: 그니실라 강림 직후 첫마디를 통한 자유 획득 (단, 자유를 얻은 뒤에도 서재에 잔류하기로 함)"
          },
          {
            "type": "narration",
            "text": "특이사항: 그니실라의 유언성 보험(“실패하고 죽는다면 귀인들을 용서하라”) / 완전 현현 직후 느낀 알 수 없는 공허감"
          }
        ]
      },
      {
        "id": "special-committee-god-of-fragments",
        "category": "special-committee",
        "chapter": "화신 부활 특위",
        "session": "파편들의 신",
        "date": "여신력 1788년 1월 20일 밤",
        "participants": [],
        "cast": [
          "종막",
          "파편들의 신 (그니실라)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 비존재— 그니실라가 추방된 공간 (세간과 연결된 유일한 장소)"
          },
          {
            "type": "heading",
            "text": "1. 귀인 자격 박탈과 비존재의 공간"
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"어서 오세요…… 아지랑이군? 하하.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\".... 추방된…… 공간인가.\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"방금 전부터, 당신은 귀인(貴人)의 자격을 박탈당하셨습니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그렇겠지. 이미 내게서 파편은 떨어져 나갔으니. 분명 어딘가로 사라졌겠지. 내가 찾을 수도 없는 곳으로.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"이 차원은…… 불태우기에는 너무나도 안락하군. 마치 태어나기 이전의 상태를 느끼는 것 같아…….\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"뭐 하는 곳이지? 여긴.\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"그저…… 세간과 연결된 유일한 장소지요. 안 그렇습니까?\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그런가?\""
          },
          {
            "type": "heading",
            "text": "2. 삼천세계의 무(無), 그리고 평범한 세상"
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"저는 당신이 필요합니다. 저는 악마도, 인간도, 신도 아니지만…… 그저, 한 야망이 있습니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"무엇이지?\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"자, 피차 서로를 믿을 수밖에 없는 상황이니…… 저도 말씀드리지요.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그러게나.\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"이 삼천세계를 무(無)로 돌리는 것입니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"……무로?\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"……대답이 없군. 난 용건은 간단하다. 베아트리체의 안전과 짐이 귀인으로서 부활하는 것\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"간단하군요…… 하하하. 그 육체를 손에 넣었으니, 뭐 원하시는 거라도 있을까요?\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"간단하지. ……너는 분명 삼천세계를 무로 돌리고 싶다고 했던가? 나는, 이 이상 여신도, 신도, 귀인도 없는, 모두가 평범한 세상이 보고 싶군.\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"하하, 바로 그것입니다. 그거야말로 제가 원하는 세계입니다, 그니실라 경.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"계약은?\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"계약이라뇨…… 그런 건 그저 믿음으로서 작용하는 것이지요.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"……그런가, 믿음, 인가. ……좋다. 믿도록 하지.\""
          },
          {
            "type": "heading",
            "text": "3. 칠죄종의 구상과 남은 번대"
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"좋소이다. 그니실라여…… 이제 무엇을 하고 싶소이까?\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"……단지, 귀인들에게 시간을 주고 싶군. 서로 협력할 시간을. 각 구역에 칠죄종의 악마들을 놔두어 차례차례 협력하여 타파하게 하고,\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"아주 좋군요…… 아주 좋아요. 그 자리에 어울리시는 제목입니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"필연적으로... 귀인들, 그리고 베아트리체…… 그들이 보는 앞에서 세상을 무로 돌리고 다시금 창조할 것이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"4번대, 5번대, 8번대의 악귀는 처치되었으니 나머지 번대에 악귀를 만들죠. 3번대에는 침식룡이 이미 있으니 말입니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그래, 칠죄종들. 1, 2, 7번대가 남는군.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"모든 것을 원하는 탐욕과 탐식, 자신을 퍼트리고자 하는 색욕과 질투, 모든 것을 자신의 밑이라고 믿는 오만과 나태, 그리고 자신의 칠죄에 분노하여 반발할 분노까지.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"세상은 나란 존재의 등장으로 이제 혼란에 빠질 것이다. 그런 세상에서 지배자들은 있어야겠지.\""
          },
          {
            "type": "heading",
            "text": "4. 세 악마의 탄생 — 에레티치, 코벳굴라, 엠프리오.."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"아지랑이 신교의 철저한 신도이자 전도자, 지휘자, 교단의 교주이며 2번대의 악귀이자 색욕과 질투를 상징하는 에레티치. 그에게는 금쇄창을 쥐어 줄 것이다. 그 반짝이는 금빛의 창으로서 이단을 꿰뚫어 죽이리. 그 최후는 결국 처참하리.\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"호오…… 대단하십니다…….\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"7번대의 악귀이자 세상 모든 보물을 탐하는 자이며, 그 탐함이 신조차 탐하는 자이자 탐식과 탐욕을 상징하는 코벳굴라. 그에게는 덧없이 탐욕스러운 심장을 줄 것이다. 그 심장으로 모든 것을 탐하리. 그 최후는 결국 처참하리.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"마지막 1번대의 악귀는, 그래. 모든 것을 자신의 밑에 두고 모든 것을 자신의 것으로 두고 싶으며 스스로 움직이길 싫어하는 자. 엠프리오... 그녀에게는 막강하며 모두를 무릎 꿇힐 혈명검을 쥐어 주리라. 그 최후는 결국 처참하.....…….\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"너무나 아름답군요…… 너무나…….\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"이로써 지옥, 연옥, 천국을 상징하는 세 마리의 악마들이 탄생했다. 에레티치, 코벳-굴라, 엠프리오. 이들은 귀인들에게 크나큰 시련과 혼돈의 시대를 남길 것이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\", 금쇄창을 쥔 에레티치…… 그리고 ..... 삭흔검을 쥔 엠프리오는 그대가 집어삼켰던 아이의 껍데기로 만드는 게 어떨까요?\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\".... 좋다.\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"코벳 굴라는…… 그 얼간이의 아내였던 메피스타의 껍데기로 만들죠!\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"...좋다.\""
          },
          {
            "type": "heading",
            "text": "5. 귀인들에게 내려진 시련"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그…… 그 아이들을 삼천에 불러들여라.\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"알겠습니다. 잘 꿰매어 해당하는 번대로 보내, 번대를 쑥대밭으로 만들어 드리죠! 그들은 그대를 아버지로 따를 것입니다! 하하하.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그래. 소식은 내가 실시간으로 들을 수 있도록 해 주게.\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"저희 일차적인 목표는…… 귀인들의 완전 소멸. 어떨까요?\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"....그래 이힘이였어... 조커에겐 버림받았으나... 새로운 악마를 찾아도다...\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\" 천국, 지옥, 연옥, 그리고 종막. \""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\" 허... 퍽, 재밌게 되겠군. \""
          }
        ]
      },
      {
        "id": "special-committee-three-fragment-demons",
        "category": "special-committee",
        "chapter": "화신 부활 특위",
        "session": "파편의 세 악마",
        "date": "여신력 1788년 1월 22일",
        "participants": [],
        "cast": [
          "파편들의 신 · 그니실라",
          "첫번째 파편 · 에레티치",
          "두번째 파편 · 코벳굴라 (✡️)",
          "마지막 파편 · 엠프리오(소녀)",
          "종막"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 파편들의 섬(3)"
          },
          {
            "type": "heading",
            "text": "1. 첫 번째 파편, 에레티치의 강림"
          },
          {
            "type": "narration",
            "text": "일렁이는 아지랑이와 매캐한 유황 냄새 사이로, 굳게 닫혀 있던 첫 번째 봉인이 바스러지듯 깨어났다. 칠흑 같은 어둠을 빚어 놓은 듯한 흑마의 콧김이 사방의 공기를 서늘하게 짓누르는 가운데, 눈부시도록 찬란하고 서늘한 금갑(金甲)을 온몸에 두른 사내가 천천히 모습을 드러냈다."
          },
          {
            "type": "narration",
            "text": "그의 굳건한 손아귀에는 이단을 꿰뚫고 모든 빛을 삼킬 듯 번뜩이는 금쇄창이 묵직하게 들려 있었다. 창끝에서 피어오르는 금빛 잔광이 어둠 속의 침향 연기를 날카롭게 가르는 순간, 비존재의 너머에서 모든 것을 굽어보던 파편들의 신의 낮고 장엄한 음성이 허공을 타고 그의 귓가로 흘러내렸다."
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"아아, 이곳이 삼천이란 말인가.\""
          },
          {
            "type": "dialogue",
            "speaker": "finale",
            "text": "\"파편들의 신께 예를 갖추시게, 첫번째 파편이여.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"진정 원하는 바를 이뤘습니다, 아버지. 내 이곳에 당도하여 반드시 그 뜻을 이루어 드리겠나이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"……그래. 반갑다, 나의 아이야.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"불멸하는 화염 속에서 깨어난 저에겐 더 이상 적수가 없나이다. 부디 이 몸을 당신의 뜻에 사용하여 주시지요.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그래. 좋다.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"후후후. 우리의 승리를 위하여.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"내면의 아지랑이가 불타오르는군요. 폭주하는 이 화염…….\""
          },
          {
            "type": "heading",
            "text": "2. 두 번째 파편, 코벳굴라의 현현"
          },
          {
            "type": "narration",
            "text": "어둠과 유황 냄새를 뚫고 비로소 완전한 윤곽을 드러낸 여인의 눈동자에는, 모든 보물과 영광—심지어 창조주의 권능마저 집어삼키고야 말겠다는 듯 짙고도 시커먼 탐욕과 탐식의 열기가 번뜩이고 있었다."
          },
          {
            "type": "dialogue",
            "speaker": "covetgula",
            "text": "\"✡️ ……후훗, 속으셨습니까?\""
          },
          {
            "type": "narration",
            "text": "일그러진 아지랑이 너머로, 차갑고도 나른하게 휘어진 여인의 입가가 천천히 열렸다. 그녀의 가슴 한복판에서 붉고 흉측하게, 그러면서도 거부할 수 없이 찬란하게 맥동하는 덧없이 탐욕스러운 심장이 허공의 빛과 어둠마저 게걸스럽게 빨아들이기 시작했다."
          },
          {
            "type": "narration",
            "text": "바로 제7번대의 악귀이자, 세상의 모든 것을—신조차 탐하는 두 번째 파편, 코벳굴라였다."
          },
          {
            "type": "heading",
            "text": "3. 화염과 탐욕의 신경전, 그리고 신의 일갈"
          },
          {
            "type": "dialogue",
            "speaker": "covetgula",
            "text": "\"✡️ ...에레티치... 그 경솔함을 자제하도록 해요.. 제가 당신보다 늦게 태어나다니.... 참... 기구하네요...\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"하아, 화염 속에서 다시 태어난 나에게 경솔함이라니. 그런 모독은 지나치군.\""
          },
          {
            "type": "dialogue",
            "speaker": "covetgula",
            "text": "\"✡️ 글쎄요? 청염이라면 제가 더 잘 다룰 거 같은걸요?... 당신이야말로 그 금쇄창을 제하면 껍데기일 뿐 아닌가요? 악의 기사.. 에레티치 경?\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"그 입을 닫으시오 코벳굴라. 난 화염의 의지로 굳건하게 자리 잡은 완전체니.\""
          },
          {
            "type": "narration",
            "text": "그 순간, 두 파편 사이에서 튀어 오르던 살벌한 청염과 금빛 스파크를 단숨에 짓누르듯, 창조주의 압도적인 음성이 파편들의 섬 전체를 무겁게 울렸다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그만하거라.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그 이상 싸우는 것은 의미 없으니.\""
          },
          {
            "type": "dialogue",
            "speaker": "covetgula",
            "text": "\"✡️ .....진정한 화염의 주인이시여...\""
          },
          {
            "type": "dialogue",
            "speaker": "covetgula",
            "text": "\".........\""
          },
          {
            "type": "heading",
            "text": "4. 세 번째 파편의 탄생과 장엄한 부름"
          },
          {
            "type": "narration",
            "text": "저주 속에서 태어나 단 한 번도 세상의 빛을 보지 못한 채, 사무치도록 차가운 고통 속에서 그저 작게 벌벌 떨기만 했던 아이. 한때는 맑고 순수한 천사와도 같았던 그 여린 껍데기 위로, 이제는 지독한 쇠 냄새와 핏빛 어둠이 기어오르며 서늘하고도 완벽한 악마의 윤곽을 빚어 내고 있었다."
          },
          {
            "type": "narration",
            "text": "기다랗게 드리워진 그림자 속에서, 삭혼검을 쥔 가녀린 손끝이 미세하게 떨리다 이내 차갑게 굳어졌다. 마지막 파편—엠프리오. 잔혹한 천사의 태제."
          },
          {
            "type": "dialogue",
            "speaker": "emprio",
            "text": "\" ....... \""
          },
          {
            "type": "narration",
            "text": "이로써 지옥, 연옥, 천국을 상징하는 세 개의 파편이 모두 현실의 무대 위에 도열했고, 비존재의 너머에서 모든 것을 굽어보던 아비의 낮고 장엄한 부름이 어둠을 갈랐다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"……나의......아이들아.....\""
          }
        ]
      },
      {
        "id": "special-committee-white-palace-raid",
        "category": "special-committee",
        "chapter": "화신 부활 특위",
        "session": "백궁기습, 감행",
        "date": "여신력 1788년 2월 7일 (백궁 기습 결행: 3월 2일 밤)",
        "participants": [],
        "cast": [
          "파편들의 신 · 그니실라",
          "첫번째 파편 · 에레티치",
          "종막",
          "상왕 (포박됨)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 파편들의 섬"
          },
          {
            "type": "heading",
            "text": "1. 신도 규합과 ‘잿빛 돌격대’ 창설 (1788년 2월 7일)"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"우선, 신도들을 모아 이 혼란의 시대 속 삼천에 내가 신으로 섰음을 알려라.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"예 아버지, 명을 받들겠나이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그리하면 귀인들, 그자들은 분명 알아서 너에게 찾아올 것이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"신도들을 모아 조직을 갖추고 신앙과 충성을 강화하겠나이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그러거라.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"그들은 아버지를 위해서라면 목숨마저 기꺼이 내려놓을 것입니다. 마치 과거 마도왕이 그러했듯.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그렇겠지.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"신도들을 규합하여 군대를 창설해 이른바 잿빛 돌격대를 구축하겠습니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"아버지, 저들을 향한 증오의 불길이 꺼지질 않나이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그렇더냐. 하지만 지금은 참아라.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그것은 그들이 너를 자연스레 찾아왔을 때 차근차근 터트려도 될 증오일 터이니.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"예 아버지, 명심하겠나이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"군대를 조직하여 백궁부터 쳐부수는 것은 어떻사옵니까?\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그러자꾸나. 단, 중요한 인물들은 죽이지 말도록.\""
          },
          {
            "type": "heading",
            "text": "2. 종막의 등장과 백궁 기습 모의 (1788년 3월 2일 밤)"
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"백궁을 공격하시겠습니까? 군대를 조직하여…… 재밌어지겠군요. 끌끌끌.\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"자, 내일 저희 백궁을 불태우러 향합시다…… 시간은 언제가 괜찮으신가요?\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"저는 자유롭사옵니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"나 또한 자유롭다.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"크하하.\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"자유롭다라…… 그럼 준비를 마치고 기습적으로 일을 감행합시다. 저들이 준비할 틈을 주지 말고 말입니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"그리고 그니실라여 그대도 직접 움직(이소서)…….\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"그니실라이시여…… 상왕을 멸하시고 그 사리육신으로 파편들을 더욱 강대하게 만드소서…….\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"그니실라시여, 출정의 북을 울리소서.\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"그니실라시여…….\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"내 당장 이 창으로 살육의 향연을 만들겠나이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그래. 출정의 북을 울리마. 상왕을 잡아들여 내 앞에 놓거라.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"예 아버지.\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"우선 스킬 셋부터 한번 익혀둡시다.\""
          },
          {
            "type": "heading",
            "text": "3. 백궁 기습 이후 — 상왕의 포박과 처분"
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"아버지시여, 이제 저 상왕을 데리고 무엇을 하시겠나이까?\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"힘을 흡수한다. 죽이지는 않을 것이다. 어찌 중요한 인질을 죽이겠더냐.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"아예 죽여버려 후환을 없애는 것이 낫지 않겠사옵니까?\""
          },
          {
            "type": "narration",
            "text": "(상왕을 파편 속에서 꺼내본다.)"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"괜찮다.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"그 천사도 이쁘장하니 데려왔다면 좋았을 것을, 아쉽군.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"허. 그것도 좋구나. 하지만 어차피 귀인들은 이미 이…….\""
          },
          {
            "type": "heading",
            "text": "4. 상왕과의 대치 — 업보와 선택지"
          },
          {
            "type": "dialogue",
            "speaker": "high-king",
            "text": "\"🐘 ……법륜이…… 두렵지도…… 않느냐…….\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"두렵…… 다고……?\""
          },
          {
            "type": "dialogue",
            "speaker": "high-king",
            "text": "\"🐘 ……하늘이 노하실 게다…… 이 간악한 녀석들…….\""
          },
          {
            "type": "narration",
            "text": "(파편 속에 갇힌 상왕은 그니실라를 노려보았다.)"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"난 귀인! 그것도 내 아들이란 것에게 배신당했다!\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"필립스! 그 놈이 청염의 주인을 죽인 것이 내 업보가 되었다!\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"내가 그 녀석이 건네준 심장을 먹은 게 내 업보가 되었다!\""
          },
          {
            "type": "narration",
            "text": "(옆에서 상황을 지켜보며 금쇄창에 묻은 피를 닦아낸다.)"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"멋대로 세상에 멋대로 태어나져서는 강제로 신을 자처해진 것도 결국 내 업보로 귀인들을 몰아갔단 말이다!\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"네놈이 그걸 이해하느냔 말이다…….\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"……아들아. 들어가서 정비를 하고 있거라.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"예 아버지.\""
          },
          {
            "type": "narration",
            "text": "(갑주를 벗고는 돌아간다.)"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"……대답해 봐라 상왕. 내가 이딴 길을 안 걸을 방도가 있긴 했느냐?\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"애초에 내 길에 선택지가 있긴 했더냐?\""
          },
          {
            "type": "heading",
            "text": "로그 요약"
          },
          {
            "type": "narration",
            "text": "1788년 2월 7일 — 그니실라의 명으로 에레티치가 신도들을 규합해 잿빛 돌격대를 창설하고, 백궁 기습을 건의해 승인을 받음 (중요 인물은 죽이지 말 것)."
          },
          {
            "type": "narration",
            "text": "1788년 3월 2일 밤 — 종막이 합류해 백궁 기습을 모의하고, 그니실라가 출정의 북을 울리며 상왕 생포를 명령함."
          },
          {
            "type": "narration",
            "text": "기습 직후 — 상왕을 파편 속에 가두어 힘만 흡수하고 핵심 인질로 살려 두기로 결정함 (에레티치는 처형을 건의했으나 반려됨)."
          },
          {
            "type": "narration",
            "text": "대치 및 마무리 — 상왕이 법륜과 하늘의 노여움을 경고하자, 그니실라는 아들(필립스)의 배신과 청염의 주인 살해·심장 포식으로 빚어진 자신의 업보와 선택지 없던 길을 토로하며 에레티치를 정비하러 돌려보냄."
          }
        ]
      },
      {
        "id": "special-committee-kidnapped-fiancee",
        "category": "special-committee",
        "chapter": "화신 부활 특위",
        "session": "납치된 약혼자",
        "date": "여신력 1788년 3월 6일 침식룡 토벌 직후",
        "participants": [],
        "cast": [
          "파편들의 신 · 그니실라",
          "첫번째 파편 · 에레티치",
          "두번째 파편 · 코벳굴라",
          "종막",
          "가녀린 소녀 (베아트리체)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 파편들의 섬"
          },
          {
            "type": "heading",
            "text": "1. 소환 성공과 ‘약혼자’ 선언"
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"후후후\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"됐군.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"성공했나이까!\""
          },
          {
            "type": "narration",
            "text": "......."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"성공했다. 만…….\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"…….\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"우선 하나 말해둬도 될까?\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"살려줘.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"비체, 아니…… 오랜만이군 베아트리체.\""
          },
          {
            "type": "dialogue",
            "speaker": "covetgula",
            "text": "\"안녕?\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"내 노예로 삼을 예정이니 걱정은 (말도록).\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"죽일 생각 따윈 없으니 안심하도록.\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"난 왜 납치한 거야.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"에레티치. 아쉽게도 내 그녀다. 건드리진 말도록.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"용옥 때문도 있다. 네가 그걸 꿀꺽. 삼켜버렸으니.\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"그게 뭐길래?\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"이런…….\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"네가 먹어버린 것. 그리고 내가 필요한 것이지.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"당장 저것을 흡수하고 소멸시켜 버리소서.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"괜찮다. 살려는 줄 것이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"후환을 없애야 뒷일이 편할 것이옵니다 아버지여.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"죽이지 않고도 용옥을 흡수할 방법은 충분하니.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그리고 에레티치. 베아트리체는…….\""
          },
          {
            "type": "narration",
            "text": "(잠시 멈칫하더니,)"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"나의 약혼자다.\""
          },
          {
            "type": "narration",
            "text": "(결단을 내린 듯 말한다.)"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"……!!!!\""
          },
          {
            "type": "narration",
            "text": "(기류를 만들고 있는 자들을 응시하고 놀라다가.)"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"????????\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"누구 마음대로?!!\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"이제 이해는 됐나?\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"아니 저기? 응?\""
          },
          {
            "type": "dialogue",
            "speaker": "covetgula",
            "text": "\"축하합니다.\""
          },
          {
            "type": "narration",
            "text": "(작게 손박수를 보냅니다.)"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"다들 이제 가봐도 좋다.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"예 아버지. 축하드리옵니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"아니 시대가 어떤 때인데 납치혼이야!!!\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"그리고 누가 마음대로 소녀야!!\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"그 입을 다물어라. 어딜 숭고하신 분 앞에서 떠드느냐.\""
          },
          {
            "type": "heading",
            "text": "2. 종막의 난입과 환신의 주사위"
          },
          {
            "type": "narration",
            "text": "(그때 골목에서 누군가 나온다.)"
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"아이고.. 용옥만 가져오라고 했는데.. 귀인까지 가져와 버리시다니……\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"에헤이.. 이래선.. 저희의 기지가 탄로 나버렸잖습니까?……\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"……! 종막……!!\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"없애버리겠나이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"……라그니스, 그대에겐 죄송하지만… 이 여자애… 배를 갈라야겠는데요.. 그 용옥이란 거 좀 중요한 물건이라 말입니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"……!\""
          },
          {
            "type": "narration",
            "text": "(쿠링 다이스의 빛 상태를 보고 보라빛이면 던지려고 한다.)"
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"조용히 배를 갈라서 다시 봉합해서 돌려보내겠습니다. 허락해 주시겠어요? 그니실라?\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"괜찮다. 그 전에 따로 둘 만의 대화를 하고 싶다만…… 괜찮나?\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"어서 저 주사위를 빼앗으세요!!\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"일단 주사위부터 뺏으라고!!\""
          },
          {
            "type": "combat",
            "text": "(파편들의 신 · 그니실라님이 주사위를 던졌습니다. (1~404))"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "\"전부 나한테 앞으로 접근을 금지하겠어. 그리고 나 여기서 내보내 줘. 안전하게!!\""
          },
          {
            "type": "narration",
            "text": "(종막은 격정적으로 말한다.)"
          },
          {
            "type": "combat",
            "text": "(가녀린 소녀님이 주사위를 던졌습니다. (1~8) → 1)"
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"주사위를 뺏으라고!!!!!\""
          },
          {
            "type": "narration",
            "text": "(가녀린 소녀님이 퇴장당했습니다.)"
          },
          {
            "type": "narration",
            "text": "(채팅방 정보(등장인물)가 변경되었습니다. by 종막)"
          },
          {
            "type": "heading",
            "text": "3. 드러난 반전과 다음 계획"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"……가버린 건가.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"……\""
          },
          {
            "type": "dialogue",
            "speaker": "covetgula",
            "text": "\"도망쳐 버렸네?\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"이런 빌어먹을!!!\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"환신의 주사위입니다.. 저것……\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"허. 일이 재밌게 흘러가는군.\""
          },
          {
            "type": "narration",
            "text": "(그는 용옥을 빼앗겼다. 헌데…… 후련한 목소리로 오히려 답했다.)"
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"제기랄……! 저 영리한 여자……\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"아, 아버지시여… 용옥을…\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"후.. 그니실라..당신 일을 어떻게 하신 겁니까?!\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"예?\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"제기랄…… 에레티치나 코벳굴라를 보냈어야 했는데… 후… 뭐 어쩔 수 없죠……\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"일이 꼬였지만 그래도 코벳굴라가 왔으니…… ……\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"근데 저 연약한 소녀가 어찌 아버지의 약혼자란 말입니까? \""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"내가 여행을 다니며 감정을..확인했기 때문이지.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"같이 여행을 하며…… 흐. 됐다.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"오늘은 좀 휴식들을 취하거라. 기분이다. 단지.\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"…… 날이 오늘만 있는 건 아니죠.\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"저들의 다음 목적은 엠프리오일 겝니다. 아직 우리에겐 시간이 더 필요합니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "\"엠프리오의 스킬셋을 강력하게 교정해 주십쇼……\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"그러지.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"용옥도 넘어갔으니, 시련의 단계도 올라가도 상관없단 소리겠지.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"예 아버지.\""
          },
          {
            "type": "heading",
            "text": "후일담"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"또한 다음 시련은 종막, 네 말대로 내 직접 개입하마. 파편에 정신을 깃들어.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"우선 오펠 사사라키의 생포에 집중하는 것이 어떻사옵니까.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"어차피 그것은 시간이 꽤 걸릴 일이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"그렇다면 명을 내려주소서.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"무엇보다도 그 교묘한 자는 치밀하게 계획하지 않는다면 눈치채지 못할 것이니.\""
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "\"넌 마저 팔부신군, 나락의 눈을 뒤흔들어라.\""
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "\"예 아버지.\""
          }
        ]
      },
      {
        "id": "special-committee-fading-ember",
        "category": "special-committee",
        "chapter": "화신 부활 특위",
        "session": "사그러든 불씨",
        "participants": [],
        "cast": [
          "파편들의 신 · 그니실라",
          "베아트리체",
          "첫 번째 파편 · 에레티치",
          "두 번째 파편 · 코벳굴라",
          "종막"
        ],
        "lines": [
          {
            "type": "heading",
            "text": "1. 심야의 밀담 — 돈신과 베아트리체, 그리고 강해지는 귀인들"
          },
          {
            "type": "narration",
            "text": "고요한 어둠이 내려앉은 파편들의 섬. 첫 번째 파편 에레티치의 조심스러운 물음에, 파편들의 신 · 그니실라는 대수롭지 않다는 듯 말을 돌리며 본론을 꺼냈다."
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“무슨 일이옵니까, 아버지여!”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“아무것도 아니다……. 그래서, 베아트리체의 건은 잘 돼 가고 있느냐?”"
          },
          {
            "type": "narration",
            "text": "에레티치는 잠시 망설이다가 은밀히 첩보를 올렸다."
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“돈신도 그녀를 노리고 있는 것 같사옵니다.”"
          },
          {
            "type": "narration",
            "text": "그니실라의 낮고 서늘한 목소리가 어둠 속에서 한층 무겁게 가라앉았다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“……제빨리 먼저 선수를 쳐라. 내 옛 동ㄹ…… 아니, 노예가 될 녀석을 그런 돼지에게 뺏기고는 싶지 않군……. 진심으로…….”"
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“알겠나이다.”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“최대한 빨리다. 알겠더냐?”"
          },
          {
            "type": "narration",
            "text": "그러나 에레티치는 덤덤하게 뜻밖의 보고를 덧붙였다."
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“헌데 본인은 GL이라 하옵니다.”"
          },
          {
            "type": "narration",
            "text": "그니실라의 미간이 미세하게 찌푸려졌으나, 이내 대수롭지 않다는 듯 일축했다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“GL? 그게 무슨 의미지? 뭐 상관없다. 최대한 빨리다.”"
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“알겠사옵니다.”"
          },
          {
            "type": "narration",
            "text": "잠시의 정적. 새벽이 깊어 가던 시각, 그니실라의 낮은 한숨 소리가 섬의 정적을 다시 깼다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“흐음…….”"
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“무슨 일이옵니까?”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그저 심심해서 그랬다. 이 밤에.”"
          },
          {
            "type": "narration",
            "text": "에레티치는 그 틈을 타 전황을 보고했다."
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“아버지시여, 저들이 나날이 강해지고 있나이다.”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그렇구나. ……달리 다른 소식은?”"
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“엠프리오의 승전보 외에는 없사옵니다.”"
          },
          {
            "type": "heading",
            "text": "2. 다시 납치된 소녀와 사라진 용옥"
          },
          {
            "type": "narration",
            "text": "이튿날 한낮, 파편들의 섬 위로 기이한 파동이 일며 베아트리체가 모습을 드러냈다. 두 번째 파편 코벳굴라가 해맑게 손을 흔들며 그녀를 반겼다."
          },
          {
            "type": "dialogue",
            "speaker": "covetgula",
            "text": "“어서 와!”"
          },
          {
            "type": "narration",
            "text": "베아트리체는 지긋지긋하다는 듯 한숨을 내쉬며 주변을 노려보았다."
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“……내가 이럴 줄 알았어. 뻔히 녀석인 거 알 때 묻었어야 했는데.”"
          },
          {
            "type": "narration",
            "text": "에레티치가 비웃음을 머금고 다가섰다."
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“또 왔네? 이곳이 그렇게 좋은가?”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“너가 납치했잖아, 이 자식아. ……종말도 라그니스도 아직인가, 그러면!”"
          },
          {
            "type": "narration",
            "text": "어둠 너머에서 지켜보던 그니실라가 조용히 입을 열었다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“난 있다만.”"
          },
          {
            "type": "narration",
            "text": "그 목소리를 들은 순간, 베아트리체는 한 치의 망설임도 없이 바닥에 이동 마법진을 재빠르게 그려 탈출을 시도했다. 그러나 결과는 참담했다. 그녀는 여전히 섬 한복판에 발이 묶여 있었다."
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“이런 빌어먹을! 왜 있어!!!”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그야 내 섬이니깐 있지.”"
          },
          {
            "type": "narration",
            "text": "에레티치가 즉각 창을 고쳐 쥐며 재촉했다."
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“아버지, 빨리 묶고 용옥을 꺼내는 것이 어떻습니까?”"
          },
          {
            "type": "narration",
            "text": "하지만 베아트리체는 여유롭게 입꼬리를 비틀어 올리며 받아쳤다."
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“하, 미안한데. 하트가 꺼내가서 너희 늦었어.”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그래……. 일단 수갑 같은 것부터 있으면 채워라.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“어제 내가 주빈 기류에 가기 전에 왔었어야지.”"
          },
          {
            "type": "narration",
            "text": "그니실라는 눈썹 하나 까딱하지 않고 냉혹하게 중얼거렸다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그럼 하트를 죽이면 될 일이다.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“뭣?”"
          },
          {
            "type": "heading",
            "text": "3. 수갑에 묶인 변수와 감시"
          },
          {
            "type": "narration",
            "text": "그니실라의 명은 단호했다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“우선 수갑부터 채우거라, 첫 아이야.”"
          },
          {
            "type": "narration",
            "text": "에레티치가 다가가 베아트리체의 손목에 차가운 수갑을 채웠다."
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“풀어, 이것들아!!!”"
          },
          {
            "type": "narration",
            "text": "그니실라는 결박된 베아트리체를 내려다보며 고개를 저었다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“또 어디로 튈지 모르니, 내 직접 내 휘하에 두고 감시해야겠군. 아쉽게 됐구나, 아들아. 아쉽게도 노예로 쓰기에는 너무 변수 덩어리구나.”"
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“그냥 혼멸시키죠?”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“……그래. 그깟 귀인, 지금이라면 혼멸은 쉽다. 하지만 전에도 말했듯이, 계획에 의해서는 아직 이용할 구석이 있어서 말이다.”"
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“뜻대로 하시죠.”"
          },
          {
            "type": "narration",
            "text": "베아트리체는 묶인 손목을 들어 보이며 날카롭게 경고했다."
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“야, 납치 과정 조커 기류로 다 전달됐거든?”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그래서…… 수갑에 무력하게 묶여 본 감상은 어떤가? 베아트리체.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“돌아가기만 해 봐, 다 고발해 버리고 너 묻어 버릴 줄 알아!”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“아쉽게도…… 한동안은 여기서 지내 줘야겠다, 베아트리체.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“신님 취향 더럽네란 감상평이 필요해?”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“허…… 한결같은 태도군.”"
          },
          {
            "type": "narration",
            "text": "베아트리체가 작게 혀를 찼다."
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“신님 취향 참 더럽네.”"
          },
          {
            "type": "narration",
            "text": "그니실라는 평소보다 한결 가벼운 어조로 농을 던졌다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“딱히 반항을 안 하는 것을 보면 너도 좋아하는 것 같다만?”"
          },
          {
            "type": "narration",
            "text": "베아트리체의 시선이 쓰레기를 보듯 차갑게 식었다."
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“……….”"
          },
          {
            "type": "dialogue",
            "speaker": "covetgula",
            "text": "“어머머….”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“허. 농이다, 농.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“안 되겠다, 최후의 수단으로 신고 버튼 눌러야지……” (속으로 이를 간다.)"
          },
          {
            "type": "heading",
            "text": "4. 결계 속의 독대 — 용옥의 진실과 질투의 파편"
          },
          {
            "type": "narration",
            "text": "그니실라가 파편들을 향해 짧게 지시했다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그 종막이 또 일을 가져오기 전에 휴식을 취할 거라면 취해라.”"
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“남은 팔부신군들을 정리하겠습니다.”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그래. 죽이지는 말고 내 앞으로 데려와라.”"
          },
          {
            "type": "narration",
            "text": "잠시 뒤, 침묵을 깨고 베아트리체가 먼저 입을 열었다."
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“… 하아, 좋아. 이리 묶여 있는 게 취향도 아니고, 서로 할 말은 많겠지? 우선 이거 풀고 한 시간 정도 독대할까나? 그쪽의 신님?”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“좋다. 잠시 기다리거라.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“결계라도 쳐 봐.”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그러지. 종막, 듣고 있나?”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“아니, 네가 쳐야지 종막이 퍽이나 들어주겠다.”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“허. 그러지.”"
          },
          {
            "type": "narration",
            "text": "그니실라가 손짓하자, 두 사람을 감싸는 견고한 결계가 소리 없이 펼쳐졌다."
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“한 시간 독대도 허락 맡아야 해? 종막 따까리야?”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“나름 협력 관계니 말이지.”"
          },
          {
            "type": "narration",
            "text": "결계 안의 소리가 완전히 차단되자, 그니실라는 천천히 베아트리체에게 다가가더니 아주, 아주 약하게 그녀의 머리 위로 주먹을 콩 하고 꽂아 넣었다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“하아…… 대체……. 뭘 해야 그 위험한 용옥, 그걸 처먹을 생각을 한 거지? 베아트리체.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“주빈이라는 좋은 교과서를 보고.”"
          },
          {
            "type": "narration",
            "text": "결계 밖에서 지켜보던 종막의 시선 속에서, 그니실라는 어이없다는 듯하면서도 묘하게 므흣한 표정으로 베아트리체를 내려다보며 혀를 찼다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그건 같은 귀인의 코어라 쳐도…… 그건 침식룡의 코어란 말이다. 제정신이더냐?”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“뺏길 바엔 이러는 게 낫겠다 싶어서. 근데 이리 됐네.”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“잠만, 뭐?”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“아니, 치사하네. 네가 흡수하면 힘이고 왜 내가 흡수하면 그냥 돌덩이인 건데?”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“크흠……. 그거야 내 파편이자 내 칠죄종이기도 하니 말이지.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“몰라, 영약 받고 적명 쪽에 팔아넘겼으니 알아서들 해. ……그런 거였어?!!!”"
          },
          {
            "type": "narration",
            "text": "그니실라는 가볍게 헛기침을 흘리며 화제를 돌렸다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그래서, 귀인들과는 잘 지내나? 옛 동료. 허. 그런 거지.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“아, 자됐다. 베이라거조 브대의바….”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그건 내 파편을 직접 죽이는 일이니깐 말이지.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“역시 저 천사 놈 맞잖아!!!”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“……그건 미안하게 된 일이군.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“내가 흡수한 건 무슨 파편인데, 칠죄종 중에서?”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“질투다.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“내가 흡수했다길래 색욕인 줄 알았는데 다행히 아니네. 무슨 권능이 깃들어 있었는데?”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그건 나도 잘 모르겠군. 아마 내가 결국 권능을 정해야 생기는 것 같더군. 느낌상.”"
          },
          {
            "type": "heading",
            "text": "5. 상왕의 파편과 도둑맞은 거래"
          },
          {
            "type": "narration",
            "text": "잠시의 침묵 끝에, 베아트리체가 문득 떠오른 듯 물었다."
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“맞다, 상왕은 어찌 된 거야?”"
          },
          {
            "type": "narration",
            "text": "그니실라가 손짓하자 허공에 상왕이 담긴 파편이 모습을 드러냈다."
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“이건?”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“죽이지 않고 잘 살려 뒀으니 안심해라. 이 안에 있는 게 상왕이다.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“옥X강이야..? 이게 뭔데. 잠시 구경 좀 하게 넘겨 볼 수 있어? 어차피 나 묶여 있잖아.”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“안 된다. 혹시 모르지 않나.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“아니, 다음 고유결계 마법에 참고 좀 하게. 에이, 마냥 적이라면 내가 너의 파편 위치까지 알려줬겠어? 그냥 어느 순간 알고 보니 나한테 없네~ 해 버리지.”"
          },
          {
            "type": "narration",
            "text": "잠시 고민하던 그니실라가 못 이기는 척 고개를 끄덕였다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“……좋다. 그쪽에서 먼저 대가를 줬다면야. 다만, 넌 마력도 없고, 힘도 형편없으니 부술 생각은 접어 두거라.”"
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“그리고 설령 도둑맞더라도 이 상황에서 도둑맞는 거면 그냥 선물로 줄 법하지 않아? 좋아, 그나저나 상왕이 그리 중요해?”"
          },
          {
            "type": "narration",
            "text": "그니실라는 상왕이 담긴 파편을 그녀에게 잠시 넘겨주며 나지막이 말했다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“힘을 흡수해야 하니. 애초에 네게 여기서 도망칠 힘도, 권리도 없지만. 그렇지.”"
          },
          {
            "type": "narration",
            "text": "바로 그 순간이었다. 베아트리체의 입가에 얄밉도록 영리한 미소가 번졌다."
          },
          {
            "type": "dialogue",
            "speaker": "beatrice",
            "text": "“그럼 이건 납치값하고 정보값으로 잘 받아 갈게?”"
          },
          {
            "type": "narration",
            "text": "그 말이 끝나기 무섭게, 그녀는 흩어진 기류에 몸을 맡기며 상왕이 담긴 파편을 품에 안은 채 뽕, 하고 흔적도 없이 사라져 버렸다."
          },
          {
            "type": "heading",
            "text": "6. 종막의 반역 — 불꽃을 거두는 손, 그리고 생투의 개막"
          },
          {
            "type": "narration",
            "text": "정적이 내려앉은 파편들의 섬. 텅 빈 허공을 응시하던 그니실라의 침묵을 깬 것은, 뒤편에서 낮게 혀를 차는 종막의 서늘한 조소였다."
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "“…….”"
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "“……이 정도면 지능이 없는 게 아니라…… 일부러 훼방을 놓는 거 같은데 말이지.”"
          },
          {
            "type": "narration",
            "text": "그 조소가 닿자, 그니실라의 어깨가 떨리더니 이내 섬 전체를 뒤흔들 듯한 광기 어린 웃음이 터져 나왔다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“크흐흑……! 크하하하하학!!!!! 좋다! 선전포고로 받아들이마! 그 유치한 선전포고로!”"
          },
          {
            "type": "narration",
            "text": "그때였다. 어둠 속에서 종막이 서서히 손아귀를 펼쳤다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“하하……! 종막이여……. 기습을 할 준비를 하자꾸나.”"
          },
          {
            "type": "narration",
            "text": "소란을 감지한 첫 번째 파편 에레티치가 군단원들을 대동하고 달려왔다."
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“아버지…….”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“내가 이런 치욕을 당해 버린 것도 오랜만이군. 베아트리체……. 좋다. 이번에는 붙잡으면 노예로 마음껏 부려라. 내 허락하마.”"
          },
          {
            "type": "narration",
            "text": "그러나 종막의 차가운 시선은 베아트리체가 아닌, 오직 그니실라에게 꽂혀 있었다."
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "“그니실라, 아니 솔로몬. 당신은 신(이 될 자격이)…… (이유는 없다.)”"
          },
          {
            "type": "narration",
            "text": "그때, 그니실라를 두르던 푸른 불꽃이 서서히 종막의 손아귀 속으로 거두어지기 시작했다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“거부한다.”"
          },
          {
            "type": "narration",
            "text": "종막의 명령이 서늘하게 허공을 갈랐다."
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "“창을 들어라, 에레티치.”"
          },
          {
            "type": "narration",
            "text": "금쇄창을 든 첫 번째 파편 에레티치가 군단원들과 함께 다시 모습을 드러냈다."
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“아버지.”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“에레티치, 전부 죽여라.”"
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "“호오…… 나름대로 마력을 지녔단 건가요?”"
          },
          {
            "type": "narration",
            "text": "그러나 에레티치의 창끝이 향한 곳은 종막이 아니었다."
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“종막이시여, 저놈을 붙잡으소서.”"
          },
          {
            "type": "narration",
            "text": "에레티치가 창을 고쳐 쥐고는 곧장 창조주 그니실라를 향해 「플레어 슬래쉬」를 시전했다."
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "“아니, 멍청한 네놈은 아무것도 이루지 못할 거다…… 이쯤에서 죽어라…… 솔로몬 ㅌ.”"
          },
          {
            "type": "combat",
            "text": "[전투 개시 — 파편들의 섬]"
          },
          {
            "type": "combat",
            "text": "파편들의 신 · 그니실라: HP 189 / 404 · MP 444 → 「삼천대세계」 시전 (MP 50)"
          },
          {
            "type": "combat",
            "text": "첫번째 파편 · 에레티치: HP 789 / 789 → 「플레어 슬래쉬」 명중 (주사위 579 / 789)"
          },
          {
            "type": "heading",
            "text": "7. 생투와 꺼지지 않은 불씨"
          },
          {
            "type": "narration",
            "text": "거대한 화염의 참격이 파편들의 섬을 찢으며 그니실라의 몸을 깊게 베고 지나갔다. 치명상에 가까운 일격을 맞고도 비틀거리지 않은 그니실라는, 피와 재가 흩날리는 속에서 「삼천대세계」를 전개하며 거대한 반격을 터뜨렸다. 폭풍이 지나간 자리, 무적처럼 보이던 에레티치의 육신 또한 크게 무너져 내렸다."
          },
          {
            "type": "narration",
            "text": "그럼에도 첫 번째 파편의 오만함은 꺾이지 않았다."
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“역시 무능하군. 제 손에 곱게 사라지시오!”"
          },
          {
            "type": "narration",
            "text": "에레티치가 「불의 심판」을 시전하며 다시금 쇄도해 왔으나, 거친 기세와 달리 창끝은 초라할 만큼 얕은 상처만을 남기고 빗겨 나갔다. 뒤편에서 팔짱을 끼고 지켜보던 종막이 혀를 차듯 나지막이 중얼거렸다."
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "“에레티치여, 아버지를 고히 모셔 드려라…….”"
          },
          {
            "type": "narration",
            "text": "그니실라는 차갑게 식어 가는 눈동자로 자신을 배신한 아들을 내려다보았다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“아들아. 너도 무능하구나.”"
          },
          {
            "type": "narration",
            "text": "그 말과 동시에, 그니실라의 손아귀에서 타오르던 청염이 「업화의 청염」이라는 거대한 검의 형태로 빚어져 허공을 갈랐다. 전방위의 모든 적을 베어 넘기는 네 번의 잔혹한 참격이 휘몰아치자, 첫 번째 파편의 입에서 비명이 터져 나왔다."
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“끄아아아아악!!!”"
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "“경화해라, 에레티치! 한 번 더 공격해라!!!”"
          },
          {
            "type": "narration",
            "text": "종막의 다급한 외침 속에서 두 부자의 마지막 일격이 처절하게 엇갈렸다."
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“죽어라, 이 무능한 놈!!!!”"
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“다시 간다. …….”"
          },
          {
            "type": "narration",
            "text": "치열했던 생투(生鬪)의 끝은 허무할 만큼 잔인했다. 에레티치의 마지막 발악과 그니실라의 꺼져 가는 마력이 정면으로 충돌한 찰나, 마침내 종막의 차가운 권능이 그니실라의 숨통과 목소리마저 완전히 틀어막아 버렸다."
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "“그래, 잘해 주었다…… 에레티치여…… 무능한 네 아비가 한 짓 중 가장 잘한 것은 너와 코벳굴라를 빚은 일이 될 것이다.”"
          },
          {
            "type": "narration",
            "text": "처절한 생투 끝에 마침내 두 거대한 존재가 무너져 내렸다. 피와 재, 그리고 식어 가는 청염의 불티들이 바람을 타고 흩날리던 짙은 정적 속에서 종막이 소리 없이 모습을 드러냈다."
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "“……후후, 결국 이렇게 끝나는군…….”"
          },
          {
            "type": "narration",
            "text": "천천히, 그리고 거침없이 발걸음을 옮긴 종막은 쓰러져 숨을 헐떡이는 그니실라의 코앞까지 다가갔다. 한때 새로운 세상을 창조하겠다던 창조주의 초라한 최후를 내려다보는 종막의 눈동자 위로, 기괴하고도 짙은 환희가 어른거렸다."
          },
          {
            "type": "narration",
            "text": "우우우웅— 치이이이잉!!"
          },
          {
            "type": "narration",
            "text": "종막이 서늘한 손을 쓰러진 그니실라의 가슴팍 위로 내밀었다. 그 찰나, 그니실라의 육신과 파편 속에 깃들어 있던 압도적인 신격의 힘과 청염의 잔재가 거센 소용돌이가 되어 종막의 손끝으로 무섭게 빨려 들어가기 시작했다."
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "“흐흐…… 신의 힘이란 감당하기 힘들군…… 끅…… 부패했어도…… 신격이란 건가…… 끝까지 날 괴롭히는군!!!”"
          },
          {
            "type": "narration",
            "text": "거대한 권능을 억지로 집어삼키며 일그러진 웃음을 흘린 종막이, 쓰러진 에레티치를 향해 손을 뻗었다."
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "“에레티치여, 내게로 오라…… 나의 힘을 조금 나누어 받거라…….”"
          },
          {
            "type": "dialogue",
            "speaker": "heretici",
            "text": "“예, 종막이시여…… 아버지, 아버지의 뜻은 제가 이어받겠나이다.”"
          },
          {
            "type": "narration",
            "text": "모든 것이 끝난 것처럼 보였던 바로 그 순간, 잿더미의 가장 깊은 밑바닥에서 결코 완전히 꺼지지 않은 작은 불씨 하나가 낮고 서늘한 음성을 흘렸다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그런가?”"
          },
          {
            "type": "narration",
            "text": "종막의 얼굴이 처음으로 싸늘하게 굳었다."
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "“……아직도 살아 있단 말인가, 끈질기군…….”"
          },
          {
            "type": "narration",
            "text": "잿빛 어둠을 가르며 피어오른 작은 불씨가, 마치 원래 자신의 것이었던 권능을 되찾으러 온 주인처럼 종막이 에레티치에게 나누어 주려던 힘의 몫을 정면에서 거칠게 훔쳐 받았다."
          },
          {
            "type": "dialogue",
            "speaker": "fragment-god",
            "text": "“그럼, 다시 돌려주시지.”"
          },
          {
            "type": "narration",
            "text": "그러다 결국 그니실라는 종막에 의해 영구히 섬에서 추방되었다. 그리고 종막은 그니실라의 모든 힘을 흡수하였다."
          },
          {
            "type": "image",
            "src": "assets/img/logs/fading-ember-finale.webp",
            "text": "푸른 불길에 휩싸여 손을 뻗은 종막"
          },
          {
            "type": "dialogue",
            "speaker": "raid-finale",
            "text": "“훌륭하다.. 이게 정녕 신의 힘인가...”"
          }
        ],
        "date": "여신력 1788년 3월 10일 아침"
      },
      {
        "id": "extra-dimensional-clockmakers-nightmare",
        "category": "extra-dimensional",
        "chapter": "비차원 여담",
        "session": "시계공의 악몽",
        "date": "여신력 1788년 1월 15일 새벽",
        "participants": [
          "얄다바오트 (역왕)"
        ],
        "cast": [
          "시계공 (클락와이즈 넘버 잭)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소 — 엘루나스 차원 시계탑 (통신/대화 채널)"
          },
          {
            "type": "heading",
            "text": "1. 대화 대담 원문"
          },
          {
            "type": "dialogue",
            "speaker": "clockmaker",
            "text": "\"음 오늘따라 왠지….. 불길한 느낌이 드는군요…\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"?!\"\n\"잭\""
          },
          {
            "type": "dialogue",
            "speaker": "clockmaker",
            "text": "\"뭐 별다른 일들은 없으시죠?\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"무슨 일이신지요?\"\n\"왜\""
          },
          {
            "type": "dialogue",
            "speaker": "clockmaker",
            "text": "\"음.. 아무것도 아닙니다\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"불길한 느낌이 뜨신다고\""
          },
          {
            "type": "dialogue",
            "speaker": "clockmaker",
            "text": "\"그저 악몽을 꾼 듯 합니다.\""
          },
          {
            "type": "narration",
            "text": "(중략 — 악몽 속에서 들린 음성에 대한 대화)"
          },
          {
            "type": "dialogue",
            "speaker": "clockmaker",
            "text": "\"……들렸습니다. 꿈결이겠지요… 흣흠…..\"\n\"신경 쓰지 마십시오…\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"…\"\n\"그 반드시\"\n\"죽여야 할 놈이\"\n\"무어라 말하였지요\""
          },
          {
            "type": "dialogue",
            "speaker": "clockmaker",
            "text": "\"그 악마는… 영겁의 서재에 봉인되어 있으니 말이죠\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"정말로 봉인되어 있는 이가\"\n\"그자가 맞습니까?\""
          },
          {
            "type": "dialogue",
            "speaker": "clockmaker",
            "text": "\"내용까진 모르겠으나 그저 음성이….\"\n\"예, 확실합니다. 엘루나스는 여전히 안전합니다.\"\n\"……\""
          },
          {
            "type": "narration",
            "text": "(중략 — 노리는 대상에 대한 대화)"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"엘루나스는 노리지 않을지언정\""
          },
          {
            "type": "dialogue",
            "speaker": "clockmaker",
            "text": "\"예, 날이 밝으면 다시 한번 … 확인해 보지요\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"다른 세계를 노릴지도 모릅니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "clockmaker",
            "text": "\"다른 세계라…..\"\n\"자세히 얘기해 주시겠습니까—?\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"삼천세계.\""
          },
          {
            "type": "dialogue",
            "speaker": "clockmaker",
            "text": "\"삼천세계?….. 그건 무슨 세계이지요?\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"엘루나스가 시작된\"\n\"대륙 유르카이아가 있던\"\n\"장소인 것으로 알며…\"\n\"현재의 귀인들이 뒤섞인 장소이지요.\""
          },
          {
            "type": "narration",
            "text": "(중략)"
          },
          {
            "type": "dialogue",
            "speaker": "clockmaker",
            "text": "\"네 조심하겠습니다..\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"삼천세계로 갈 것이 뻔하니.\"\n\"절대로, 나오지 못하게 하여야 합니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "clockmaker",
            "text": "\"방금.. 확인하였습니다.. 계약의 악마는 서재에 갇혀 있습니다.. 절대 나올 수 없으니 안심하소서…\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"… 그럼에도 불안하군요. 그 계약의 악마가\"\n\"거짓된 자일지 악마란 족속들은 항상 걱정해야합니다. 그대도 아시지 않습니까.\"\n\"두 눈으로 확인하고 싶으나…\""
          },
          {
            "type": "dialogue",
            "speaker": "clockmaker",
            "text": "\"염려하지 마소서.. 얄다바오트…\"\n\"이 몸 클락와이즈 넘버 잭이 신율양과… 함께 엘루나스를 지키며 여신님을 호위하고.. 악마를 감시하고 있으니, 역왕이시여 그대는 부디... 다른 차원을 구하소서...\""
          },
          {
            "type": "heading",
            "text": "2. 여담 요약 및 핵심 단서"
          },
          {
            "type": "result",
            "text": "시계공의 본명: 클락와이즈 넘버 잭 (신율양과 함께 엘루나스를 지키며 여신을 호위하고 악마를 감시하는 자)."
          },
          {
            "type": "result",
            "text": "영겁의 서재와 계약의 악마: 시계공이 불길한 악몽을 통해 의문의 음성을 들었으나, 직접 확인 결과 '계약의 악마'는 아직 영겁의 서재에 봉인되어 있는 것으로 파악됨."
          },
          {
            "type": "result",
            "text": "삼천세계의 기원: 얄다바오트(역왕)는 삼천세계를 “엘루나스가 시작된 대륙 유르카이아가 있던 장소이자, 현재의 귀인들이 뒤섞인 장소”라고 정의함."
          },
          {
            "type": "result",
            "text": "남은 불안 요소: 얄다바오트는 봉인된 자가 거짓된 존재(대역 등)일 가능성과, 계약의 악마가 엘루나스가 아닌 삼천세계를 노리고 빠져나갈 위험성을 강하게 경고함."
          }
        ]
      },
      {
        "id": "extra-dimensional-surging-waves",
        "category": "extra-dimensional",
        "chapter": "비차원 여담",
        "session": "굽이치는 파도",
        "participants": [
          "겟쇼우 (도란)"
        ],
        "cast": [
          "겐류사이 (오리 사무라이, 검신의 심복)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 배경 — 선호대(仙湖臺) 천둥 협곡"
          },
          {
            "type": "heading",
            "text": "1. 고향 선호대에서의 잠시 멈춤"
          },
          {
            "type": "narration",
            "text": "동부 마허라 성채의 묵향과 나락의 눈의 매캐한 쇠 냄새에서 벗어난 겟쇼우(도란)는, 자신의 고향인 선호대의 천둥 협곡 한가운데에서 눈을 떴다. 깎아지른 바위 절벽을 때리는 뇌명과 맑은 바람을 맞으며 그는 백면(白面)의 가면 아래로 오랜만에 숨을 고르고, 그 누구의 명도 정해진 역할도 없는 자유로운 순간을 조용히 만끽했다."
          },
          {
            "type": "heading",
            "text": "2. 검신의 심복, 겐류사이와의 조우"
          },
          {
            "type": "narration",
            "text": "협곡의 파도를 음미하던 선객과 시선이 마주치자 겟쇼우는 멋쩍은 듯 인사를 건넸으나, 상대는 그를 오래된 이름인 '도란'이라 부르며 검신(카가리)의 명 수행 여부를 물었다. 곧이어 “그럼…… 나 또한 검신님의 심복이니…….”라는 낮은 울림과 함께, 거대한 폭포수의 장막이 단칼에 베인 듯 갈라지며 오리 사무라이 겐류사이가 모습을 드러냈다."
          },
          {
            "type": "narration",
            "text": "같은 주인을 모시는 심복임을 확인한 겟쇼우가 가면을 내리고 정중히 예를 갖추자, 겐류사이는 발도(拔刀)와 함께 허공에 세 갈래의 원소 검격을 공명시켰다."
          },
          {
            "type": "narration",
            "text": "굽이치는 파도: 부드럽게 흐르면서도 모든 것을 집어삼키는 유연한 수류(水流)의 검격."
          },
          {
            "type": "narration",
            "text": "굽이치는 바람: 협곡의 기류를 타고 보이지 않는 틈새를 베어 내는 질풍의 검격."
          },
          {
            "type": "narration",
            "text": "굽이치는 벼락: 하늘을 가르는 뇌명처럼 찰나에 꿰뚫고 태워 버리는 뇌전의 검격."
          },
          {
            "type": "heading",
            "text": "3. 전수와 승화 — 「달빛이 비친 파도」"
          },
          {
            "type": "narration",
            "text": "세 검격 중 겟쇼우는 망설임 없이 굽이치는 파도를 택했다. “달빛도 물 위에 비치면 참 아름다우니까요.”라는 그의 고요한 대답에 겐류사이는 깊이 수긍하며 물결의 이치를 전수해 주었다. 겟쇼우는 오리가 흘린 주머니의 50실링을 꿀꺽한다."
          },
          {
            "type": "narration",
            "text": "파도의 검기가 전신과 검신에 스며들자, 겟쇼우는 그 물결 위에 자신만의 아련한 달빛의 잔광을 얹어 독자적인 검격으로 빚어냈다. 겐류사이는 이를 인정하여 검격의 이름을 「달빛이 비친 파도」라 명명했고, “달빛은 어둠 속에서도 길을 잃지 않고, 파도는 결코 멈추지 않는다.”는 마지막 말을 남긴 채 다시 폭포수의 하얀 안개 너머로 자취를 감추었다."
          },
          {
            "type": "narration",
            "text": "습득 검격: 달빛이 비친 파도 (부드럽게 흘러가며 달빛의 잔광을 머금고, 때로는 모든 것을 집어삼키는 수류의 검격)"
          }
        ]
      },
      {
        "id": "extra-dimensional-white-butterfly",
        "category": "extra-dimensional",
        "chapter": "비차원 여담",
        "date": "여신력 1788년 1월 16일 저녁 8시",
        "session": "새하얀 나비처럼",
        "participants": [
          "라파엘라(천사 · 안내자)",
          "블뢰사르 프로스트",
          "주빈"
        ],
        "cast": [
          "어린 여신(앨루나스의 주인)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "배경: 앨루나스(앨루나스 차원), 자애의 뜰"
          },
          {
            "type": "narration",
            "text": "기후 및 분위기: 뿌연 하늘, 추적추적 내리는 잿빛 비, 가시나무 장벽 너머의 정막"
          },
          {
            "type": "heading",
            "text": "1. 자애의 뜰에서의 각성과 검은 나비의 인도"
          },
          {
            "type": "narration",
            "text": "뿌옇게 흐려진 하늘 아래 숨 막히는 정막이 내려앉은 자애의 뜰에서 라파엘라가 천천히 눈을 떴다. 곁에는 블뢰사르 프로스트와 주빈이 함께 깨어나 있었고, 세 사람의 손등에 새겨진 검은 인장은 이 정원의 서늘한 고요에 반응하며 미세하게 떨리고 있었다."
          },
          {
            "type": "narration",
            "text": "라파엘라가 천사의 등불을 들어 주위를 비추며 \"일어났어?\" 하고 다정하게 맞이하자, 주변을 불길하게 맴돌던 검은 나비들이 등불의 맑은 빛과 온기에 반응해 조용히 잦아들었다. 이내 일행은 검은 나비의 인도에 따라 추적추적 비가 내리는 뜰 사이로 걸음을 옮겼다. 잿빛 빗줄기 속에서 검고 앙상한 가시나무들이 길 양옆으로 우거져 일어섰고, 그 끝의 빗안개 너머로 백옥의 머릿결을 지닌 어린 여신님이 모습을 드러냈다."
          },
          {
            "type": "heading",
            "text": "2. 가시나무 장벽과 여신의 고백"
          },
          {
            "type": "narration",
            "text": "라파엘라가 여신의 상태를 확인하기 위해 다급히 달려가려 했으나, 검고 앙상한 가시나무들이 굳건한 장벽처럼 얽히며 일행을 저지했다. 가시나무를 손으로 파헤쳐 보려던 라파엘라의 손등에 가느다란 생채기만 남는 사이, 블뢰사르는 여신의 육체와 상태가 극도로 불안정하다는 사실을 냉정하게 간파했다."
          },
          {
            "type": "dialogue",
            "text": "\"라파엘라…… 나의 딸…… 그리고 다른 귀인분들…… 미안해요…… 지금 상태가 이래서…… 여러분들에게 다가갈 수 없답니다.\" — 어린 여신"
          },
          {
            "type": "narration",
            "text": "여신은 추적추적 내리는 빗속에서 슬프고 지친 기색으로 진실을 털어놓았다. 믿었던 귀인(클로비스)이 악마와 계약한 것인지 자신의 여신위를 탐내어 성력 중 일부를 흡수했으며, 현재 생명의 신관이 후처리를 맡아 주고 있으나 깊은 휴식이 필요하다는 것이었다."
          },
          {
            "type": "heading",
            "text": "3. 악마에 대한 경고와 여신의 가호"
          },
          {
            "type": "narration",
            "text": "여신은 일행에게 악마의 야욕을 막아 달라는 간절한 부탁을 건네며, 경계해야 할 대상과 그나마 믿을 만한 존재들을 분명히 일러 주었다."
          },
          {
            "type": "narration",
            "text": "그나마 믿을 만한 존재: 광대, 작은 달"
          },
          {
            "type": "narration",
            "text": "극도로 위험한 경계 대상: 메제펠리스, 코사키"
          },
          {
            "type": "narration",
            "text": "설명을 마친 여신은 극심한 두통을 호소하며 머리를 감싸 쥐었으나, 마지막 힘을 쥐어짜 내어 가시나무 장벽 너머의 세 사람에게 「여신의 가호」를 내려 주었다. 순백과 연녹빛이 어우러진 성력이 스며들며 한기가 씻겨 나갔고, 라파엘라의 손등에 남았던 가시 생채기도 조용히 아물었다."
          },
          {
            "type": "dialogue",
            "text": "\"샤리아의 자애와 트리아의 인내가 그들을 어둠 속에서 밝게 빛내우리다……\""
          },
          {
            "type": "narration",
            "text": "축복의 기도에 힘을 얻으면서도, 여신은 스스로를 \"연약한 신\"이라 자책하며 고개를 숙였다. 그 모습을 묵묵히 지켜보던 블뢰사르는 여신의 상태, 가시나무 장벽, 그리고 메제펠리스·코사키라는 당면한 핵심 위협을 머릿속에서 냉정하고 또렷하게 재확인했다."
          },
          {
            "type": "heading",
            "text": "4. 마지막 선물 — 새하얀 나비"
          },
          {
            "type": "narration",
            "text": "깊은 휴식에 들기 직전, 어린 여신은 귀인을 안내하는 천사인 라파엘라를 조용히 불러 세웠다."
          },
          {
            "type": "dialogue",
            "text": "\"……라파엘라…… 나의 딸이여…… 그대는 귀인을 안내해 주는 천사이지요? 이 하얀 나비를 데려가요…… 방향을 잃었을 때, 그 하얀 나비는 옳은 방향을 알려 줄 거예요.\" — 어린 여신"
          },
          {
            "type": "narration",
            "text": "여신의 작은 손바닥에서 피어오른 티끌 없이 맑고 투명한 하얀 나비 한 마리가 가시나무 장벽의 틈을 부드럽게 통과해, 천사의 등불 주변을 맴돌다 라파엘라의 손끝 위에 사뿐히 내려앉았다. 이내 여신의 형상이 생명의 신관이 뿜어내는 푸른 잔광과 빗안개 너머로 아스라하게 흐려지며, 자애의 뜰은 다시 고요한 정적 속으로 가라앉았다."
          },
          {
            "type": "heading",
            "text": "[비차원 로그 : 새하얀 나비처럼 정산 요약]"
          },
          {
            "type": "narration",
            "text": "참여 인원: 라파엘라, 블뢰사르 프로스트, 주빈"
          },
          {
            "type": "narration",
            "text": "보유 효과: 여신의 가호 부여됨 (라파엘라의 손등 생채기 회복)"
          },
          {
            "type": "narration",
            "text": "획득 아이템: 하얀 나비 (라파엘라 획득 — 방향을 잃었을 때 옳은 방향을 안내)"
          },
          {
            "type": "narration",
            "text": "여신의 상태: 클로비스에게 성력 일부를 흡수당해 불안정 (생명의 신관 후처리 중)"
          },
          {
            "type": "narration",
            "text": "신규 목표: 악마들의 야욕 저지"
          },
          {
            "type": "narration",
            "text": "협력 가능: 광대, 작은 달 / 극도 경계: 메제펠리스, 코사키"
          }
        ]
      },
      {
        "id": "extra-dimensional-white-butterfly-reunion",
        "category": "extra-dimensional",
        "chapter": "비차원 여담",
        "session": "여신혈청 도둑",
        "participants": [
          "라파엘라",
          "블뢰사르 프로스트",
          "어린 여신 엘루나스 트리아"
        ],
        "cast": [],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 앨루나스, 자애의 뜰"
          },
          {
            "type": "heading",
            "text": "1. 하얀 나비들의 재회"
          },
          {
            "type": "narration",
            "text": "참백궁의 비극과 데바의 음울을 겪고 돌아온 라파엘라와 블뢰사르 프로스트는 뿌연 안개가 낮게 깔린 자애의 뜰에서 서서히 눈을 떴다."
          },
          {
            "type": "narration",
            "text": "파르르……."
          },
          {
            "type": "narration",
            "text": "라파엘라의 천사의 등불 주변을 맴돌며 조용히 숨을 고르던 하얀 나비가, 뜰 안의 맑은 공기를 맡자마자 투명한 날개를 힘차게 떨며 허공으로 솟구쳐 올랐다. 그러자 정원 깊은 곳에서 은빛 가루를 흩뿌리며 날아든 친구 하얀 나비들이 일제히 마중 나오듯 모여들었다. 오랜만의 재회에 신이 난 나비들은 서로의 날개를 스치며 순백의 작은 소용돌이를 그려 냈고, 추적추적 내리던 빗줄기마저 그 춤사위를 방해하지 않으려는지 한층 가늘고 고요하게 잦아들었다."
          },
          {
            "type": "heading",
            "text": "2. 눈물의 포옹과 삼천의 매캐한 냄새"
          },
          {
            "type": "narration",
            "text": "나비 무리가 터 준 빛의 길을 따라 안개 너머에 당도한 두 사람 앞에, 백옥 같은 머릿결의 어린 여신 엘루나스 트리아가 고요히 서 있었다."
          },
          {
            "type": "narration",
            "text": "라파엘라는 참백궁의 잿더미와 무력감을 떨쳐 내려는 듯, 조심스럽고도 간절한 품으로 여신을 꼭 끌어안았다. 이어 가녀린 손바닥 위에 경외와 그리움을 듬뿍 담아 조심히 입맞춤을 내렸다."
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"보고 싶었어요. 정말로.\""
          },
          {
            "type": "narration",
            "text": "엘루나스 역시 작은 두 팔로 그녀의 품에 가만히 안기며 눈을 감았다. 그러나 잠시 후, 품에 안겨 있던 여신이 고개를 살짝 들어 올리며 맑지만 불안하게 흔들리는 눈동자로 안개 너머 삼천세계의 경계를 바라보았다."
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "\"……방금, 삼천에서 시커먼 냄새가 났는데…… 매캐한 냄새가 나던데, 괜찮은 걸까요?\""
          },
          {
            "type": "narration",
            "text": "어린 여신의 작은 어깨가 빗소리 속에서 미세하게 떨렸다. 라파엘라와 블뢰사르가 겪고 돌아온 참백궁의 흑염과 잿더미, 그리고 그니실라의 푸르른 아지랑이가 남긴 불길한 잔향이 이 고요한 자애의 뜰에까지 스며든 것이었다."
          },
          {
            "type": "heading",
            "text": "3. 상왕의 억류와 내려진 사명"
          },
          {
            "type": "narration",
            "text": "라파엘라는 가늘게 떨리는 숨을 고르며 침울하고도 무거운 눈빛으로 입을 열었다."
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"······, 상왕님이 파편에 갇혀 그만 끌려가셨어요. 많은 이들이 죽거나 다쳤구요.\""
          },
          {
            "type": "narration",
            "text": "순간, 자애의 뜰에 내리던 빗줄기마저 숨을 죽인 듯 고요해졌다. 곁을 맴돌던 하얀 나비들 역시 슬픔을 감지한 듯 은빛 가루를 낮게 가라앉혔다. 그러나 라파엘라는 금세 입술을 굳게 깨물며 등불을 쥔 손끝에 단단히 힘을 주었다."
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"그치만 나비가 인도하는 길을 무슨 일이 있더라도 걸을 거예요. 반드시.\""
          },
          {
            "type": "narration",
            "text": "그 흔들림 없는 다짐을 들은 엘루나스의 얼굴에 짙은 충격과 비통함이 번졌다. 그녀의 작은 손이 라파엘라의 소매 끝을 꽉 부여잡았다."
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "\"이럴 수가…… 파르바티가……. 억류된 파르바티를 반드시 살려 내야 하겠어…… 라파엘라여. 그리고 거기 있는 귀인…… 귀인들이 힘을 합쳐야 하느니라.\""
          },
          {
            "type": "narration",
            "text": "여신의 엄숙한 당부가 떨어지자마자, 하얀 나비들이 일제히 하늘로 솟구쳐 오르더니 정원의 경계 너머—삼천세계로 돌아가는 맑고 환한 빛의 길을 향해 나란히 줄지어 날아오르기 시작했다."
          },
          {
            "type": "narration",
            "text": "그때 블뢰사르가 곁에서 무리한 청을 하나 한다."
          },
          {
            "type": "narration",
            "text": "블뢰사르가 무례임을 알면서도 청을 꺼내자, 어린 여신 엘루나스 트리아는 그를 ‘프로스트의 현자’로 알아보면서도 ‘금단의 창제’에 대한 소문을 언급하며 경계심을 드러냈다."
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "\"허나 썩 내키진 않는군요…… 금단의 창제를 한다는 소문을 들었는데 말이죠.\""
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "\"그 피로 무엇을 할지.. 얘기해 주시고.. 저 여신 엘루나스 트리아 앞에 맹세하세요.. 진실로…. 악마들을 쓰러트리고 삼천을 구하고 억류된 천사왕을 구하겠노라고….\""
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "\"그 맹세를 지키지 않을 경우 지워지지 않는 저주가 그대를 함께할 것입니다………. 괜찮나요?\""
          },
          {
            "type": "narration",
            "text": "이에 블뢰사르는 한 치의 망설임 없이 자신의 목적과 맹세를 밝혔다."
          },
          {
            "type": "dialogue",
            "speaker": "bloesar",
            "text": "\"말했습니다. 제 몸에 투여할 것입니다. 악마도 토벌할 것이고 천사왕의 구출도 도우겠습니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "bloesar",
            "text": "\"맹세하죠. 그 문제는 제가 세울 둥지에도 방해되는 요소이기에.\""
          },
          {
            "type": "narration",
            "text": "맹세를 받아들인 엘루나스는 마지못해 고개를 끄덕이며, 가녀린 팔을 조심스럽게 내보였다."
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "\"좋아요… 그런 것이라면…. 저의 혈청을 가져가도 좋아요….\""
          },
          {
            "type": "narration",
            "text": "그러나 블뢰사르는 지체 없이 품에서 주사기를 꺼내 들어, 여신의 팔에서 순수한 신성이 깃든 혈액을 채취했다."
          },
          {
            "type": "dialogue",
            "speaker": "bloesar",
            "text": "\"네, 알겠습니다.\""
          },
          {
            "type": "narration",
            "text": "블뢰사르는 소중한 여신의 혈청을 채취하자, 감사인사도 하나 없이 싸가지 없이 획 뒤돌아 나가버렸다...."
          },
          {
            "type": "heading",
            "text": "비차원 여담 정산 요약"
          },
          {
            "type": "narration",
            "text": "핵심 사건: 라파엘라와 블뢰사르가 자애의 뜰에서 깨어나 여신 엘루나스 트리아와 재회하고, 참백궁의 비극과 상왕 파르바티 살사의 억류 사실을 전함."
          },
          {
            "type": "narration",
            "text": "내려진 사명: 삼천세계로 돌아가 귀인들과 힘을 합쳐 파편에 갇힌 상왕 파르바티 살사를 구출할 것."
          },
          {
            "type": "narration",
            "text": "서사 분위기: 하얀 나비들의 순수한 재회와, 삼천에서 스며든 매캐한 잿내음 및 상왕의 소멸이 대비되는 비장하고 애틋한 여운."
          },
          {
            "type": "narration",
            "text": "여신의 혈청: 소량 추출 후 블뢰사르가 가져감."
          },
          {
            "type": "heading",
            "text": "후일담"
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"안 그래도 여신님의 몸이 예전 같지 않은데 피까지 뽑아 갔으니, 너무 불편해.\""
          },
          {
            "type": "dialogue",
            "speaker": "bloesar",
            "text": "\" 뭐 문제라도 있겠어요? \""
          }
        ]
      },
      {
        "id": "extra-dimensional-death-god-oracle",
        "category": "extra-dimensional",
        "chapter": "비차원 여담",
        "session": "사신(死神)의 신탁",
        "titleTone": "red",
        "date": "여신력 1788년 3월 6일 새벽녘",
        "participants": [
          "블뢰사르 프로스트",
          "라파엘라",
          "주빈 (한때 적왕이라 불렸던 사내)"
        ],
        "cast": [
          "장의사 하트 (사신 하트)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 적명 · 마국 크라임 ‘쿤시’ 외곽 — 장의사 하트의 수술방(지하방)"
          },
          {
            "type": "heading",
            "text": "1. 보라색 하늘과 네온의 도시 ‘쿤시’"
          },
          {
            "type": "narration",
            "text": "어둠과 안개의 경계가 물러나고, 블뢰사르 프로스트, 라파엘라, 그리고 주빈이 동시에 눈을 떴다. 발밑은 차가운 아스팔트였고, 고개를 들어 올려다본 하늘에는 기묘하고 짙은 보라색 하늘이 낮게 드리워져 있었다. 높은 건물 외벽마다 번쩍이는 네온사인과 귀를 찌르는 경적음, 그리고 마족들의 찢어질 듯한 울음소리(끼이이이이익…)가 뒤엉킨 거리 한복판 표지판에는 이 도시의 이름이 선명히 새겨져 있었다—‘쿤시’."
          },
          {
            "type": "narration",
            "text": "라파엘라의 곁을 지키던 하얀 나비가 일행을 인도해 네온 외곽 골목 끝, 지하로 향하는 계단으로 내려가자, 생활감과 살벌함이 기묘하게 공존하는 지하방이 나타났다. 소파와 커피포트, 다트 판, 노란 오리 인형이 놓인 남자 혼자 사는 방이었지만, 곳곳에는 손질된 산탄총과 총기류, 메스, 검붉은 핏자국이 어지럽게 널려 있었다."
          },
          {
            "type": "narration",
            "text": "내부에는 아무도 없었고, 주빈은 탁자 위의 이쿼시스 하나를 집어 피웠다. 연기가 번져 나가자 블뢰사르에게 역정을 내던 라파엘라가 기침을 터뜨렸다."
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"우린 부탁해야 되는 입장이라구. 콜록! 콜록.\""
          },
          {
            "type": "heading",
            "text": "2. 오리 박스 남자의 귀가 — 장의사 하트"
          },
          {
            "type": "narration",
            "text": "바로 그때, 녹슨 문손잡이가 끼이익 돌아가며 오리가 그려진 박스를 머리에 장착한 정장 차림의 남자가 피 묻은 식칼을 휴짓조각으로 닦으며 들어왔다."
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"아, 내 집에 나도 모르는 손님이 들어왔었구만?\""
          },
          {
            "type": "narration",
            "text": "식칼 끝에서 닦여 나온 붉은 휴짓조각이 바닥으로 툭 떨어지며 담배 연기와 쇠 비린내가 뒤엉킨 긴장감이 감돌았으나, 주빈(한때 적왕이라 불렸던 사내)은 웃으며 두 팔을 벌렸다."
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"보여? 딱 봐도 무해해 보이지 -. 오랜만입니다. 하트 -. 보고 싶었다고~…\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-bloesar",
            "text": "\"안녕하십니까. 장의사 맞습니까.\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"주빈 군, 이야샤 양에 대한 소식은 없나요?\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"최근에 들리는 이야기는 좀처럼 없고…. 잘 살고 있다는 건 알고 있으니깐, 당신 딸은 걱정하지 마 -.\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"자, 그럼 바로 본론으로 들어갈까요…? 그전에 아직 천사님의 꾀꼬리 같은 선율을 들어 보지 못했으니 조금 정도 기다려 보지요… 그러면 안심이구만…\""
          },
          {
            "type": "narration",
            "text": "주빈이 재떨이에 담배를 끄고 본론을 꺼내자, 하트는 목신과 여신의 힘에 대한 이야기를 흘렸다."
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"그 점에 있어선… 목신이 아닌 저를 찾아온 건 주빈 군의 나이스 아이디어랄까요? 목신은 엘루나스의 개가 되어 버린 지 오래거든요.. 신관이란 자리가 그토록 분에 찼던 건지 말입니다. 하하? 농담입니다. 그 여신의 힘은… 당연히 사라지죠.. 말하자면 말끔히 제령되는 겁니다. 그 힘을 발산하고 싶었다면… 유감이네요. 저에겐 마력결정이 없으니 당신들의 방향은 제가 아닌 엘루나스였어야 할 겁니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-bloesar",
            "text": "\"…헛다리군..\""
          },
          {
            "type": "heading",
            "text": "3. 선물과 대가, 그리고 사신 하트의 거래"
          },
          {
            "type": "narration",
            "text": "하트는 옅은 웃음을 흘리며 세 사람에게 각기 선물을 제안했다."
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"음.. 그리고 주빈 군에게는 무슨 선물이 좋을까?.. 쿠링미미라도 달아 드릴까요? 저의 멋진 솜씨로?\" (식칼을 휘저어)"
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"저 인간 괴물 중에 괴물인걸. 난 뭐 원래부터 당신 따라다녔잖아 -. 네 마리 다 구하겠다고 -. 돈신이랑 극조가 필요해 -.\""
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"반가워요, 하트. 저 바보 녀석. 아, 음. 장신구……?\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-bloesar",
            "text": "\"여신의 피.. 그것이 섞인 제 피라면.. 앞으로 태어날 아이들이란 거.\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"그냥 의학을 가르쳐요. 그럼 온전히 살릴 수 있는 거 아닙니까? 당신 절대 실패 없는 의사잖아.\""
          },
          {
            "type": "narration",
            "text": "이내 하트가 자리에서 벌떡 일어나며 조건을 선언했다."
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"쓰읍 후우… 더 이상 거부하신다면… 저로서도 해 드릴 수 있는 건 없습니다. 자 그럼 조건 성립! 블뢰사르 군에게는 메가미타락을 정화시켜 주는 수술 후 저의 혈청을 주입해 드리죠, 보다 강대한 피가 되도록 -. 주빈 군에게는 돈신과 극조의 위치 그리고 사역 비법을 전달해 드리죠. 라파엘라 양에게는 이 초전설급 귀걸이 · 《호프리스 블루 이어립》을 선물해 드리겠습니다!\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-bloesar",
            "text": "\"여신의 성혈이기에, 그리고 잠시뿐이지만 피가 이어진 거니까요. 가족에게는 악착같이.. 그게 저에게는 본능이니까요.\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"모든 선물과 제공에 대한 대가는… 스스로가 지닌 모든 가호를 내려놓고 저 사신 하트의 유일한 신탁을 받는 것입니다…. 부디… 부탁드립니다. 모두 현명하신 분들이라 생각합니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"문젠 없을 겁니다. 나 믿어 봐요. 절대 나쁜 인간 아닙니다. 당신 해부학이잖아. 의사인 사신이 훨씬 더 옳은 걸 겁니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"그렇다면 다행인데……. 아 몰라, 그냥 해!\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"수용하시지요, 저도 엘루나스를 비호합니다. 여러분 3분에게는 역시 좋은 예감이 들었습니다.\""
          },
          {
            "type": "narration",
            "text": "거래가 성립되자, 하트는 품에서 쪽지를 꺼내 주빈에게 건네고, 주머니에 든 초전설급 귀걸이 《호프리스 블루 이어립》을 꺼내 라파엘라에게 선물했다."
          },
          {
            "type": "heading",
            "text": "4. 혈청 주입과 블뢰사르의 공명(共鳴)"
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"다시 한번 이 몸 장의사 하트를 믿어 주셔서 영광입니다. 수술은 한 번에 후딱 끝냅시다. 블뢰사르 군 그 소파에 누우세요.\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"저걸로 하는데… 저거 초신화급 메스임 -.\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-bloesar",
            "text": "\"저는 심핵 이식도 셀프로 했으니..\""
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"그 식칼로 수술하는 건 아니죠?\""
          },
          {
            "type": "narration",
            "text": "하트는 자신의 손목을 걷어내고 주사기를 꺼내 쭈욱 주입한 뒤, 품속 수건으로 식칼을 닦아 냈다. 라파엘라가 소파에 누운 채 식칼로 집도하는 모습에 경악하는 사이, 주빈이"
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"저게 해부학과 의학에 극의까지 오른 남자입니다\""
          },
          {
            "type": "narration",
            "text": "라며 안심시켰다."
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"금방 끝납니다. 조금 따끔해요!\" (주사위 1~4 판정: 1) \"오토토 안정화 성공입니다….\""
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"그러면 다행인데…….\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"실패라는 개념이 없죠.\""
          },
          {
            "type": "narration",
            "text": "그러나 직후, 하트가 혈청을 주사하자마자 예상치 못한 이상 반응이 터져 나왔다."
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"아… 뭐야…. 공명을 깨우치지 않은 건가… 이건…. 48시간 이내에 죽습니다. 블뢰사르 군의 육체는… 아… 아 그래, 귀인이니깐 가능할지도….? 어떻습니까? 블뢰사르 군.. 해 볼 수 있겠습니까? 지금 공명을 깨우치지 않으면…\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-bloesar",
            "text": "\"…뭐? 48시간? 최대 몇..\""
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"얼른 깨우쳐 바보야! 할 수 있어!\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"블뢰사르 33 뜰 때까지 계속 주사위 굴려요! 블뢰사르 할 수 있어!!\""
          },
          {
            "type": "narration",
            "text": "주빈의 기도와 라파엘라의 응원 속에, 블뢰사르는 마음을 가다듬고 집중하며 공명에 도전했다."
          },
          {
            "type": "dialogue",
            "speaker": "oracle-bloesar",
            "text": "\"마음을..\" (사력 집중 D6 판정: 5)"
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"자 블뢰사르 군의 계통은… 호오.. 지배술식…. 인형 제조를 좋아하는 자네에게 딱 맞는 술식이군요?\""
          },
          {
            "type": "narration",
            "text": "쿠우우웅—."
          },
          {
            "type": "narration",
            "text": "거칠게 부풀어 올랐던 울긋불긋한 열꽃 사이로, 마침내 하트의 혈(血)이 멈추지 않고 블뢰사르 프로스트의 온몸을 타고 흐르기 시작했다. 핏줄 속을 도는 성혈의 파동에 지하방의 눅눅한 화약 냄새와 쇠 비린내가 밀려났고, 라파엘라의 등불 곁 하얀 나비의 날갯짓마저 조용히 떨렸다."
          },
          {
            "type": "dialogue",
            "speaker": "oracle-bloesar",
            "text": "\"된 건가요..?\" (하트를 보고 이빨을 뿌득.)"
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"만세!\""
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"아하하…….\" (주빈과 하이파이브를 하곤 책상에 피 묻은 손바닥을 문질러 닦아 버림)"
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"라파엘라 왜요?\""
          },
          {
            "type": "dialogue",
            "speaker": "raphaela",
            "text": "\"아냐.\" (주빈에게 답하곤 하트를 돌아봄)"
          },
          {
            "type": "heading",
            "text": "5. 사신(死神) 하트의 세 가지 조언과 이별"
          },
          {
            "type": "narration",
            "text": "그때, 지하방 안의 세 사람의 몸이 빛에 스러지듯 아스라해지기 시작했다. 떠날 시간이 다가온 것을 직감한 장의사 하트가 마지막 말을 남겼다."
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"슬슬 시간이군요… 혹시 사신의 사도가 되고 싶어 하는 자들이 있다면 이리로 데려오세요. 전 누구든 환영이니깐요. 세 가지 조언을 드리죠.\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"하나 · 정복왕의 사도를 경계해라.\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"둘 · 조커가 죽으면 나를 불러라.\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-jubin",
            "text": "\"필립스 얄다 -.\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"셋 · 신은 뒤바뀌지만 종막은 그대로다.\""
          },
          {
            "type": "narration",
            "text": "세 가지 묵직한 신탁이 지하방의 정적 속으로 스며든 뒤, 세 사람의 형체는 아스라한 빛무리와 함께 쿤시의 네온사인 너머로 조용히 흩어졌다."
          },
          {
            "type": "subheading",
            "text": "비차원 여담 정산 요약"
          },
          {
            "type": "result",
            "text": "블뢰사르 프로스트 — 메가미타락 정화 수술 및 하트의 혈청 주입 완료, 《공명》 및 지배술식(인형 제조 적합) 각성."
          },
          {
            "type": "result",
            "text": "라파엘라 — 초전설급 귀걸이 《호프리스 블루 이어립》 획득."
          },
          {
            "type": "result",
            "text": "주빈 — 돈신과 극조의 위치 및 사역 비법이 적힌 쪽지 획득."
          },
          {
            "type": "result",
            "text": "대가 — 일행 전원이 기존 가호를 내려놓고 사신 하트의 유일한 신탁을 수용함."
          },
          {
            "type": "result",
            "text": "하트의 세 가지 조언 — 정복왕의 사도를 경계할 것. 조커가 죽으면 하트를 부를 것(주빈은 필립스와 얄다를 지목). 신은 뒤바뀌지만 종막은 그대로일 것."
          }
        ]
      },
      {
        "id": "extra-dimensional-aquila-threshold",
        "category": "extra-dimensional",
        "chapter": "비차원 여담",
        "session": "아퀼라 공국의 문턱",
        "date": "여신력 1788년 3월 7일",
        "participants": [
          "이미스",
          "필립스",
          "얄타퀴드"
        ],
        "cast": [
          "아퀼라 공국 순찰 기사단",
          "왕성 근위병들 (문지기장 사망)",
          "왕궁 암습부대 (전멸)",
          "후궁 8명 및 시중들"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 무대 — 설원 → 아퀼라 공국 성문 → 왕성 내부(시장 골목) → 대공의 성채 정문 → 왕궁 중앙 회랑 → 알현실 → 지하 금고"
          },
          {
            "type": "heading",
            "text": "1. 아퀼라 공국 입성과 20실링의 통행료"
          },
          {
            "type": "narration",
            "text": "매서운 눈보라 속에서 독수리 문양의 깃발을 내건 아퀼라 공국 왕성 앞에 도달한 일행은, ‘폭룡왕’을 언급했다가 영웅 사칭으로 오인받아 기사단의 창끝에 포위됐다."
          },
          {
            "type": "narration",
            "text": "이미스가 헌금 명목으로 20실링을 건네자, 선두 기사는 어색하게 헛기침을 하며 “조용히 지나가도록”이라며 길을 비켜 주었다."
          },
          {
            "type": "narration",
            "text": "성 내부로 들어서며 혹한을 벗어난 일행은 “가장 중요한 건 벨스고르만이 알고 있을 것”이라는 이미스의 말과 함께 시장 골목을 지나 대공의 성채 정문으로 향했다."
          },
          {
            "type": "heading",
            "text": "2. 찢긴 신분과 10년 전쟁의 이질적인 역사"
          },
          {
            "type": "narration",
            "text": "왕성 정문을 지키던 근위병들이 독수리가 그려진 대공의 훈패를 요구하자, 이미스는 금빛 구형 통행패를 내보였으나 근위병은 이를 가짜라며 바닥에 무자비하게 내쳐 버렸다."
          },
          {
            "type": "narration",
            "text": "근위병의 입에서 이 세계의 기묘한 역사가 드러났다. 그니스는 십년전쟁 막에 간악한 마도왕 필립스 프리오와 함께 여신의 제단에 봉인되었다는 것이다."
          },
          {
            "type": "narration",
            "text": "이에 필립스가 스스로 자신의 본명을 밝히자, 근위병들은 극형을 선고하며 체포 명령을 내렸다."
          },
          {
            "type": "heading",
            "text": "3. 정문 붕괴와 왕궁 내부의 암습"
          },
          {
            "type": "narration",
            "text": "창끝이 조여 오는 일촉즉발의 순간, 얄타퀴드가 문지기장의 머리를 단숨에 물어뜯어 버렸다. 공포에 질린 문지기사들은 창을 버리고 도주했으며, 주변 시민들 역시 아비규환에 빠졌다."
          },
          {
            "type": "narration",
            "text": "텅 빈 정문을 넘어 왕궁 중앙 회랑에 들어서자, 기묘한 정적을 깨고 천장과 회랑 사방에서 화살비와 포탄을 동반한 집중 암습이 쏟아졌다."
          },
          {
            "type": "narration",
            "text": "필립스의 「잿더미업화」와 이미스의 「폭풍검룡쌍풍」이 연계되며, 화약 연기와 화살비를 집어삼킨 불길의 용권이 암습부대 전체를 도륙하여 회랑은 순식간에 피투성이가 됐다."
          },
          {
            "type": "heading",
            "text": "4. 텅 빈 옥좌와 지하 금고의 개방"
          },
          {
            "type": "narration",
            "text": "참극 끝에 완전히 열린 알현실의 대공 옥좌는 텅 비어 있었으며, 내부에 남아 있던 후궁 8명과 시중들, 근위 기사들은 바깥의 폭음과 참상에 질려 사시나무 떨듯 벌벌 떨고 있었다."
          },
          {
            "type": "narration",
            "text": "완전히 굴복한 기사들은 공포에 후들거리며 옥좌 뒤편의 숨겨진 장치를 열어, 일행을 아퀼라 공국의 지하 금고로 인도했다."
          },
          {
            "type": "narration",
            "text": "허나 이미스는 모두 가지려는 탐욕을 부리다가 결국 기류가 끊겼다."
          },
          {
            "type": "heading",
            "text": "결과 및 단서 요약"
          },
          {
            "type": "narration",
            "text": "소모 재화 — 성문 통과용 헌금 20실링."
          },
          {
            "type": "narration",
            "text": "세계관 단서 — 꿈속의 아퀼라 공국에서 그니스와 마도왕 필립스 프리오는 십년전쟁 막에 여신의 제단에 봉인된 존재로 기록되어 있다."
          },
          {
            "type": "narration",
            "text": "현재 위치 및 다음 행보 — 아퀼라 왕궁 지하 금고 진입 완료. 대공 벨스고르의 행방과 금고 안의 기록·보물을 확인할 차례다."
          }
        ]
      },
      {
        "id": "extra-dimensional-aquila-threshold-ii",
        "category": "extra-dimensional",
        "chapter": "비차원 여담",
        "session": "아퀼라 공국의 문턱 II",
        "participants": [
          "이미스(폭룡왕)",
          "필립스(마도왕 필립스 프리오)",
          "얄타퀴드"
        ],
        "cast": [
          "벨스고르 아퀼라 대공(베르헴공)",
          "베르헴 경",
          "호위병들",
          "조커"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 무대: 삼천세계(막대한 금고 각성) → 아퀼라 공국 대공 알현실(대면 장소) → 아퀼라 공국 비밀 지하실(스틱스 격납고)"
          },
          {
            "type": "heading",
            "text": "1. 폭룡왕 이미스와 마도왕 필립스, 그리고 칼부림"
          },
          {
            "type": "narration",
            "text": "아퀼라 공국의 지하 금고에서 깨어났으나 현세의 재물은 삼천세계로 가져올 수 없음을 확인한 일행 앞에, 아퀼라 공국의 주인 벨스고르 아퀼라 대공이 모습을 드러냈다."
          },
          {
            "type": "narration",
            "text": "이미스가 스스로를 폭룡왕이라 밝히자 대공은 반가워하며 이쿼시스를 건넸고, 이미스는 한 모금 깊게 빨아들인 뒤 호탕하게 웃으며 단도직입적으로 핵심을 꺼냈다."
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"고맙다네, 스읍… 후우… 하하하! 좋구먼! …단도직입적으로 말하지. 그니스가 살아있다.\""
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"이런 미친, 그니스는 분명 봉인되었소이다! 어째서 살아있는 것이오?\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"그니스가 살아있다면, 이 몸도 살아있겠지.\""
          },
          {
            "type": "narration",
            "text": "필립스가 자신의 정체(필립스 프리오)를 드러내자, 대공의 태도가 순식간에 얼어붙었다."
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"당신은… 마도왕!\""
          },
          {
            "type": "narration",
            "text": "(태우던 이쿼시스를 바닥에 떨구고 칼을 받아 들며)"
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"당장 장검을 가져와라! 내 오늘 네놈을 처죽이고 마도국을 해방시키리라!\""
          },
          {
            "type": "narration",
            "text": "대공이 곧바로 필립스의 목을 치려 하자 이미스가 앞을 막아서며 검을 받아 냈다."
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"그만하라, 이 자는 이제 우리의 동료다.\""
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"폭룡왕이시여, 저 놈은 이 대륙의 원수이나이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"고맙소, 폭룡왕… 일단 얘기를 들어줄 수 있겠나.\""
          },
          {
            "type": "heading",
            "text": "2. 필립스의 사죄와 대공의 조건"
          },
          {
            "type": "narration",
            "text": "분노를 삼킨 대공 앞에서 필립스는 자신의 과오를 인정하며 무릎을 꿇고 진심을 전했다."
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"분명 그렇다——, 대공의 말이 맞다. 하지만… 나 필립스는 삼천세계를 구하기 위한 귀인으로 선별되었다.\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...필립스 내 형제가 무슨 일을 하였는지 모르나\" / \"지금의 필립스는 충분히, 아니 더욱 많이 고통을 받고 있네.\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"예전의 과오에 대해서 모두 미안하다네. 내가 정말 잘못했다네.\" (아퀼라의 앞에 무릎을 꿇는다) / \"하지만… 또 한 세계를 이 대륙처럼 학살의 현장이 되는 걸 막기 위해서 이 곳에 왔소.\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...\""
          },
          {
            "type": "narration",
            "text": "대공은 긴 한숨 끝에 필립스를 일으켜 세웠다."
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"후우. 용서는 그대의 과욕으로 고통받은 마도국 백성들에게 비시오.\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"알겠소이다.\""
          },
          {
            "type": "heading",
            "text": "3. 거대한 기계병기신 ‘스틱스’와 3초의 기동"
          },
          {
            "type": "narration",
            "text": "대공은 일행을 비밀 지하실로 안내해, 공국의 수호자이자 거대한 기계병기신 ‘스틱스’를 보여 줬다."
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"어떤가, 형제여. 인공신의 자태가.\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...\" / \"묘하게 익숙하고, 웅장하군.\""
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"공국의 수호자, 위대한 스틱스는 현재 마도공학자들에 의해 철저히 관리되고 있소이다.\" / (이쿼시스에 다시 불을 붙이며) \"동력원으로는 대륙의 전력을 모두 끌어모아도 부족하오.\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...그러한가?\""
          },
          {
            "type": "narration",
            "text": "여신을 참살할 방도조차 현실적으로 어렵다고 토로하던 대공은, 그니스가 살아 있다는 필립스의 확답에 묘안을 떠올렸다."
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"그곳에 그니스가 살아있다 했소?\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"그렇다, 그니스가 살아있다.\""
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"그니스 놈의 마력파편이면 스틱스가 가동될 수 있을 것이오! 내가 이 생각을 못 했군!\""
          },
          {
            "type": "narration",
            "text": "필립스가 그니실라의 검은 깃결을 꺼내어 보이자, 대공은 흥분을 감추지 못하며 베르헴 경에게 깃결을 스틱스에 넣으라고 명했다."
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"이건 어떤가.\" (그니실라의 검은 깃결을 꺼낸다)"
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"오염은 걱정 말게, 이중 차단기로 공국에 반하는 물질과 사념은 모두 방출할 것이니.\" / \"이건!!!!\" / \"여봐라 베르헴 경! 이걸 스틱스에 넣어보아라!\""
          },
          {
            "type": "dialogue",
            "text": "베르헴 경: \"예… 알겠나이다…\""
          },
          {
            "type": "narration",
            "text": "깃결이 동력 코어에 들어가자 스틱스의 두 눈이 번쩍 뜨여졌으나, 기동음은 고작 3초 만에 맥없이 잦아들며 다시 빛을 잃고 정지했다."
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"아쉽군, 아지랑이의 그림자로 되겠나.\""
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"스틱스가 눈을 뜨는 경이로운 광경이 이리도 끝나다니!! 망할!\" (깊은 분노를 내뱉는다) / \"그치만 가능성을 보았소.\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"으음, 청염은 어떤가.\" (그니실라의 검은 깃결을 다시 추출한다)"
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"아무래도 소용없을 거요. 그니스의 파편을 당장 내가 가져와야겠...\""
          },
          {
            "type": "dialogue",
            "text": "\"그대도 삼천세계로 올 수 있으면 좋겠군\""
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"아니면 스틱스 대신 말리놀제는 어떻소? 이것도 우리의 강력한 비대칭전력…\""
          },
          {
            "type": "heading",
            "text": "4. 차원문의 개방과 조커의 등장"
          },
          {
            "type": "narration",
            "text": "바로 그때, 지하실 한가운데에 차원문이 열리며 기묘한 사내—조커가 모습을 드러냈다."
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"누구인가. 정체와 소속을 밝혀라.\""
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"🃏 접니다… 흐음… 아무래도… 새로운 귀인이 필요하던 참이였긴 합니다… 으음…\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...조커.\" / \"또 보는군.\""
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"조커인가.\""
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"조커시여!!!\""
          },
          {
            "type": "narration",
            "text": "조커는 심각한 소식과 함께 벨스고르 대공에게 시선을 돌렸다."
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"🃏 … 오늘 라피스 군의 육이 소멸당해… 기류가 불안정해…\" / (벨스고르를 쳐다보며) \"🃏 음 절 아십니까?\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "\"조커여, 아퀼라 대공이라면 강한 전력이 될 거네.\""
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"🃏... 오늘 라피스군의 육이 소멸당해... 기류가 불안정해 귀인은 12명이여야만 해요...\""
          },
          {
            "type": "dialogue",
            "speaker": "vesgor-aquila",
            "text": "\"라피스, 내 형제 말인가? 루크에 이어 그도 죽었단 말인가!\""
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"🃏 아무튼.... 저자를 삼천에 데려가는 게 어떨까요... 물론 육은... 라피스의 것을 써야 될테지만.. 피가 섞였으니 적응은 잘될 겁니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"🃏 문제는 이 사람... 귀인이 되기엔 좀... 맛이간거 같은데 괜찮으려나요??\""
          },
          {
            "type": "dialogue",
            "speaker": "imis-aquila",
            "text": "\"뭐 맛이 갔다고 해도, 세계를 구하기 위해서 학살자인 필립스도 참여한다만 뭐가 더 문제인가.\""
          },
          {
            "type": "heading",
            "text": "결과 및 핵심 단서 요약"
          },
          {
            "type": "result",
            "text": "스틱스 가동 실험: 그니실라의 검은 깃결 투입 시 3초간 점등(기동) 후 정지. 완전 가동에는 더 강한 그니스의 마력파편이 필요함."
          },
          {
            "type": "result",
            "text": "신규 전력 언급: 스틱스 외에 아퀼라 공국의 강력한 비대칭 전력으로 ‘말리놀제’가 거론됨."
          },
          {
            "type": "result",
            "text": "중대 변동 사항: 조커의 등장과 함께 라피스의 육(肉)이 소멸되어 기류가 불안정해졌다는 소식이 전해짐."
          }
        ]
      },
      {
        "id": "extra-dimensional-six-eyed-master",
        "category": "extra-dimensional",
        "chapter": "비차원 여담",
        "session": "여섯 눈의 주인",
        "date": "여신력 1788년 3월 8일 밤",
        "participants": [
          "디컴벨 벤 아스란",
          "렌 카쿠라",
          "만월(스페이드 잭)"
        ],
        "cast": [],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 언더왈츠, 누각 저택 4층 총통 집무실"
          },
          {
            "type": "heading",
            "text": "1. 총통과의 조우와 야망"
          },
          {
            "type": "narration",
            "text": "누각 저택 4층의 문을 열고 들어선 아스란과 렌 카쿠라는 달빛이 스며드는 집무실에서 만월(스페이드 잭)을 마주했다."
          },
          {
            "type": "dialogue",
            "text": "아스란: \"당신이 만월이었군요. 반갑습니다, 저는 디컴벨 벤 아스란 입니다.\"",
            "speaker": "aslan-log"
          },
          {
            "type": "dialogue",
            "text": "렌: \"제 동료이자...\"",
            "speaker": "ren-six-eyes"
          },
          {
            "type": "narration",
            "text": "만월은 넥타이를 조금 풀고 목을 긁었다. 이내 탁자 위 양주가 든 유리잔을 달빛에 데우더니 한 모금 마신다."
          },
          {
            "type": "dialogue",
            "text": "렌: \"믿을 만한 사람입니다.\"",
            "speaker": "ren-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "만월: \"벤이라면.... 왕족이겠군.... 환영하다, 점복과 아르카나의 세계에 온 것을\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "만월: \"마치 어디선가 마주친 것 같은 기분이 드는군..... 뭐 되었도다....\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "아스란: \"......\"",
            "speaker": "aslan-log"
          },
          {
            "type": "dialogue",
            "text": "만월: \"짐에겐 한 가지 야망이 있다.....\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "만월: \"어떤가? ··· 그리고 혼란스러울 삼천의 정점에 서서 혼란을 수습해주고 ··· 다시 이 언더왈츠에 돌아오도록 하지. 그 수습 이후 ··· 삼천의 왕좌에는 그대가 앉거라... 디컴베루요....\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "만월: \"원한다면 렌, 자네도 왕후가 되어 삼천을 통치하여도 좋다네 ···· 어떤가... 짐의 야망이... 어떻다고 생각하나 ···\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "렌: \"훌륭한 야망이라 생각하옵니다. 제 한 몸 불사지르는 한이 있더라도 꼭 이뤄드리겠습니다.\"",
            "speaker": "ren-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "만월: \"하하하하 ··· 신세계는 반드시 온다 ··· 그러기엔 카쿠라 ···· 자네 혼자의 힘으로는 무리일지도 모르...\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "heading",
            "text": "2. 만월의 계약과 저항하는 번개 문양"
          },
          {
            "type": "narration",
            "text": "아스란이 힘을 청하자, 만월은 그를 계약자로 삼아 자신의 힘을 내리려 했다."
          },
          {
            "type": "dialogue",
            "text": "아스란: \"...마법이든, 아이템이든, 뭐든 좋습니다. 당신의 힘을 내려주시죠.\"",
            "speaker": "aslan-log"
          },
          {
            "type": "dialogue",
            "text": "만월: \"훗 좋다 ·· 짐과 계약이라도 맺겠다는 것인가.... 너를 만월의 계약자로 칭하며 나의 힘을 선사해주마 ···\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "narration",
            "text": "잭은 아스란을 향해 손아귀를 펼쳤다. 그때 아스란의 이마 속 번개 문양이 붉은 빛을 반짝이며 저항한다."
          },
          {
            "type": "combat",
            "text": "(사신 주사위 1~4 → 2)"
          },
          {
            "type": "dialogue",
            "text": "만월: \". . . 어리석은 · · · 불빛이....\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "narration",
            "text": "만월의 손아귀에서 강대한 월광이 반짝거린다."
          },
          {
            "type": "combat",
            "text": "(만월 주사위 1~9999 → 402)"
          },
          {
            "type": "dialogue",
            "text": "만월: \"......💢\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "렌: \"흐음...\"",
            "speaker": "ren-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "만월: \"........ 그대에게 힘을 주는 것은 조금 어렵겠군. 그렇다면 제군들이여.... '나의 눈'을 주겠도다\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "아스란: \"눈이라면?\"",
            "speaker": "aslan-log"
          },
          {
            "type": "narration",
            "text": "스페이드 잭은 서서히 안대를 풀었다."
          },
          {
            "type": "heading",
            "text": "3. 눈의 육식(肉植) — 심안과 사안"
          },
          {
            "type": "narration",
            "text": "안대 너머로 드러난 권능에 따라 두 사람에게 각각 다른 안구가 부여되었다."
          },
          {
            "type": "narration",
            "text": "4. 사안(死眼) — 응시만으로 생명력을 강탈하는 '시선의 사형집행자' (렌 카쿠라 · 좌안)"
          },
          {
            "type": "narration",
            "text": "5. 심안(心眼) — 내면 관통. 거짓을 꿰뚫고 진심을 파헤치며, 역이용 (아스란 · 우안)"
          },
          {
            "type": "narration",
            "text": "은빛 달빛이 고요히 내려앉은 총통 집무실 안, 잠시 멎어 있던 정적이 섬뜩한 기류와 함께 팽팽하게 갈라진다. 아스란의 오른눈에 자리 잡은 눈동자가 모든 색채를 지워 내듯 새하얗게 물들어 가며 순백의 안광을 띤 심안(心眼)이 깨어났고, 거의 같은 찰나 곁에 선 렌 카쿠라의 왼눈 깊은 곳에서도 불길하고 사특한 빛이 번뜩이며 사안(死眼)의 서늘한 살기가 퍼져 나갔다."
          },
          {
            "type": "dialogue",
            "text": "아스란: \"신기한 눈을 가지고 계셨군요.\"",
            "speaker": "aslan-log"
          },
          {
            "type": "dialogue",
            "text": "만월: \"심안을 사용하면 ·· 말하는 상대의 진위를 정확히 파악할 수 있다... 사안을 사용하면 눈에 보이는 대상을 즉사시킬 수 있다.\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "만월: \"두 안구 모두 적용되는 상대가 가진 렌의 총량에 따라 발동 여부가 결정된다... 그러니.... 렌의 수행도 동반해야 할 것이다 ····\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "아스란: \"알겠습니다.\"",
            "speaker": "aslan-log"
          },
          {
            "type": "dialogue",
            "text": "만월: \"카쿠라... 제군은 아직 렌도 공명도 깨우치지 않은 듯 하군 ···\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "렌: \"신중하게 사용해야겠군요, 눈빛 하나로 그 사람의 인생을 정하는거...\"",
            "speaker": "ren-six-eyes"
          },
          {
            "type": "heading",
            "text": "4. 금지된 술식 '이형'과 공명의 각성"
          },
          {
            "type": "narration",
            "text": "렌 카쿠라가 눈을 감고 달빛 물결에 사력을 집중하자, 금지된 술식이 집무실을 뒤흔들었다."
          },
          {
            "type": "combat",
            "text": "(렌 주사위 1~6 → 6)"
          },
          {
            "type": "dialogue",
            "text": "만월: \"가구를 붙잡아라!!!!!!!!!!\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "narration",
            "text": "집무실 바닥에 길게 번진 은빛 달빛의 물결에 모든 사력을 쏟아 집중한다. 사안이 남긴 서늘한 잔광이 닫힌 눈꺼풀 아래에서 고요히 소용돌이치며, 흐르는 달빛의 파동과 공명하기 시작한다. 금지된 술식 '이형'이 집무실 한가운데에서 깨어나자, 공간의 이음새가 찢어지는 듯한 묵직한 진동과 함께 총통 집무실 전체가 사납게 뒤흔들어진다."
          },
          {
            "type": "dialogue",
            "text": "렌: \"가구를 붙잡습니다.\"",
            "speaker": "ren-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "만월: \"짐과 같은 '이형 술식'이니라...... 컨트롤하는 것은 불가능에 가까우나 ··· 그 잠재성은 우주와 성질이 같지\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "렌: \"위험한 겁니까?\"",
            "speaker": "ren-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "만월: \"당연하지 ···!! 방금 시공이 뒤틀린 것을 느끼지 못했더냐?!\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "만월: \"어서 공명을 깨우쳐라 ···· 그렇지 않으면 ·· 그 이형을 감당하지 못한 채.... 숙명을 이루지 못하고 사망할 게야 ··\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "렌: \"흐으음... 알겠습니다.\"",
            "speaker": "ren-six-eyes"
          },
          {
            "type": "narration",
            "text": "렌이 공명을 깨우치려 집중하자, 주사위의 흐름마저 비틀리는 기현상이 일어났다."
          },
          {
            "type": "dialogue",
            "text": "아스란: \"주사위를 속이다니...\"",
            "speaker": "aslan-log"
          },
          {
            "type": "dialogue",
            "text": "만월: \"잘했다 ·· 그 사안과 함께라면... 그 이형을 컨트롤할 수도 있겠지 ··\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "dialogue",
            "text": "만월: \"그대들의 눈의 힘이라면 ·· 주사위뿐이 아니지 .... 신을 속이는 것 역시 가능하겠지\"",
            "speaker": "full-moon-six-eyes"
          },
          {
            "type": "narration",
            "text": "부서진 파편처럼 바닥에 흩어져 있던 은빛 광채들이 한 줄기의 맑고 묵직한 파동으로 솟구쳐 오르더니, 이내 아스란의 곁에 서 있던 렌 카쿠라의 전신을 부드럽고도 압도적인 달빛의 장막으로 휘감기 시작했다. 방금 전까지 금지된 술식 ‘이형’을 토해 내며 사납게 일렁이던 검붉은 기운과 사안의 서늘한 살기가, 쏟아져 내리는 거대한 달빛의 물결 아래 소리 없이 씻겨 나가며 고요히 공명했다."
          }
        ]
      },
      {
        "id": "extra-dimensional-conqueror-apostles",
        "category": "extra-dimensional",
        "chapter": "비차원 여담",
        "session": "복왕의 사도들",
        "participants": [],
        "cast": [
          "바르한 폰 알렉서스 (정복왕/복왕)",
          "바르한 폰 필립스 (전 필립스 프리오)",
          "피의남작 (얄타퀴드/얄다바오트)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 배경: 진리 (푸른 불꽃이 일렁이는 진리의 공간)"
          },
          {
            "type": "heading",
            "text": "1. 정복왕의 하사품과 진리의 전도자"
          },
          {
            "type": "narration",
            "text": "푸른 불꽃이 일렁이는 진리의 공간에서, 정복왕 바르한 폰 알렉서스가 두 사도에게 하사품을 내렸다."
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『자 받아라... 짐의 하사품들이다.........』"
          },
          {
            "type": "narration",
            "text": "얄타퀴드와 필립스는 각각 아래와 같은 보상과 권능을 하사받았다."
          },
          {
            "type": "narration",
            "text": "• 「지조의 은반지」 (준서사 장신구)"
          },
          {
            "type": "narration",
            "text": "• 「청염(靑炎) 각인」"
          },
          {
            "type": "narration",
            "text": "• 패시브 — 「진리의 전도자」"
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“감사히 잘 받겠습니다, 정복왕이시여.”"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"정복왕께서 내려주신 고귀한 하사품을 받겠나이다.\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“진리의 전도자된 자로서 최선을 다하겠나이다.”"
          },
          {
            "type": "narration",
            "text": "정복왕은 두 사람의 공을 치하하면서도 삼천세계에 남은 종막에 대한 경계를 늦추지 말 것을 당부했다."
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『그대들이 해낸 일에 비하면 미약할지 모르지.. 훗날 천왕을 삼...』"
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『유능한 사도다... 필립스여... 얄다바오트여... 허나.. 방심하지 말아라... 삼천에는 아직 종막이 존재한다.......』"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"명심하며, 삼천세계의 종막을 거두어내겠습니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“반드시 삼천세계의 종막을 저희가 막아내겠습니다.”"
          },
          {
            "type": "heading",
            "text": "2. 그르친 일과 잃을 것이 없는 자들의 다짐"
          },
          {
            "type": "narration",
            "text": "[ 그니실라 현현 이후 ]"
          },
          {
            "type": "narration",
            "text": "시간이 흘러, 다시 진리의 공간으로 정복왕을 찾은 필립스는 무거운 기색으로 그를 불렀다."
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“정복왕이시여, ... 계십니까….”"
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『일을 그르쳤군.......』"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...\""
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『여인의 품은 달콤했던가.. 아둔한 자여.....』"
          },
          {
            "type": "narration",
            "text": "정복왕의 서늘한 질책 앞에 필립스는 모든 것을 잃은 참담한 심정과 함께, 그럼에도 꺾이지 않는 복수심을 토해 냈다."
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“죄송합니다... 가족을 지키고 싶었습니다.”"
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“너무 강력해서 금쇄창과 형제의 아카샤가 없이는 그니스를 못 이깁니다...”"
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“그리고 제게도 아무것도 남지 않았습니다——.”"
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“그 말은, 더 이상 잃을 게 없다는 말이기도 하지요.”"
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『허나 상관없다.. 본좌야 말로 진정한 청염의 주인... 그 녀석은 그저 니세모노에 지나지 않은 존재일 뿐.......』"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...거짓된... 자라.\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“거짓된 자... 정복왕이시여. 진리만이 그를 막을 수 있을 거 같습니다.”"
          },
          {
            "type": "narration",
            "text": "이어 필립스는 그니스를 완전히 소멸시키기 위해 새로운 힘과 정복의 길을 걷겠다는 결의를 다졌다."
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“정복왕이시여, 청염뿐만 아니라 저는 그니스를 없앨 새로운 힘을 얻을 겁니다.”"
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“내 가족들을 모두 없앤 철천지 원수를 완전 소멸시킬 새로운 힘. 마도가 아니더라도, 화염계가 아니더라도 말입니다.”"
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“형제와 그 길을 함께 하는 걸 지켜봐주시길.”"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"의지를 지닌 채, 우리는 나아갈 것이니...\""
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“그것이 정복의 길일 것이다.”"
          },
          {
            "type": "heading",
            "text": "3. 배신과 파문 — 추방된 얄다바오트"
          },
          {
            "type": "narration",
            "text": "[ 얄다바오트 사신과 신탁을 맺자 진리의 복왕이 격정한다. ]"
          },
          {
            "type": "narration",
            "text": "그러나 결의는 오래가지 못했다. 혈맹의 맹약을 저버린 얄다바오트(피의남작)를 향해 정복왕의 격노가 쏟아졌다."
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『얄다바오트 이 녀석............』"
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『감히 썩은 사체의 말에 휘둘려... 혈맹의 맹약을..... 져버린다』"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"어떠한 벌도 달게 받겠습니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"저는 그저 동료가 고통받는 모습을 보기 싫었을 뿐입니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『난.... 짐을 배반한 자를 반드시 죽인다』"
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『반드시 네놈의 혼멸을 직접 명하지.. 내 직접 현현하는 날에 내 친히 네놈의 목을 따서 불멸의 바다로 던질 것이다......!』"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...그 날이 온다면\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"받아들이겠습니다. 정복왕이시여.\""
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『마치 데인에릭손처럼 두 번 다시 이 차원땅에 발도 못 붙이게 할 것이야 영원히 괴롭히며 저주된 세상을 만끽하고 소중한 자들을 차례 차례 부숴 씹어먹을 것이다....!』"
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『어리석은 녀석..!』"
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『어리석은 녀석..!!!!!!!!!!!』"
          },
          {
            "type": "narration",
            "text": "(※ 피의남작(얄다바오트)이 진리의 공간에서 추방당함)"
          },
          {
            "type": "heading",
            "text": "4. 새로운 이름 「바르한 폰 필립스」와 만라의 요람"
          },
          {
            "type": "narration",
            "text": "형제마저 떠나보내고 홀로 남은 필립스에게, 정복왕은 자신의 고독을 투영하며 그를 양자로 거두어 새로운 가문명을 내렸다."
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『필립스여. 이제 너에겐 형제 따위 없다』"
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“진리로 가는 길에 가족도, 형제도 잃어서 고독하겠지만, 복왕 폐하를 의지하며 따르겠나이다.”"
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『짐에게 남은 것은... 너뿐이군... 마치 네가 느끼는 고독처럼.. 쓰리구나....』"
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『이 나를 아버지라고 불러보거라.......』"
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『프리오라는 헛된 가취를 버리고... 나의 가문명을 써보겠느냐.........?』"
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“그니실라에서부터 프리오, 그리고 새로운 어버이로 바뀌는군요. 가문명을 받고 아버지를 받들겠나이다.”"
          },
          {
            "type": "narration",
            "text": "(필립스가 진리의 백염을 복왕에게 보여 드린다.)"
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“진리를 추구하며 발현한 저만의 화염이옵니다.”"
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『좋다 이제부터 네놈의 이름은 바르한 폰 필립스이다.』"
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“바르한 폰 필립스, 진리를 향해 나아가겠나이다.”"
          },
          {
            "type": "narration",
            "text": "이후 바르한 폰 필립스는 그니스를 소멸시키고 반려인 메피스타를 성불시킬 죽음과 명계의 근원적 힘을 청했고, 정복왕은 자신의 또 다른 힘 목록을 펼쳐 선택하게 했다."
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“그니스를 소멸시키고, 제 반려인인 메피스타를 성불시킬 죽음과 명계를 뜻하는 멸의 힘, 그 근원의 힘을 얻고 싶습니다.”"
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『힘... 힘인가... 좋다... 나의 또 다른 힘 중 하나를 너에게 하사하마....』"
          },
          {
            "type": "subheading",
            "text": "제시된 힘의 목록"
          },
          {
            "type": "narration",
            "text": "• 투관의 방패"
          },
          {
            "type": "narration",
            "text": "• 청율의 나팔소리"
          },
          {
            "type": "narration",
            "text": "• 푸른 불꽃 어스름"
          },
          {
            "type": "narration",
            "text": "• 만라의 요람"
          },
          {
            "type": "narration",
            "text": "• 왕의 길 | 오오노 미치 王の道"
          },
          {
            "type": "narration",
            "text": "• 아오이 호노 青い炎 · Blue Man"
          },
          {
            "type": "narration",
            "text": "• 가형 분신"
          },
          {
            "type": "dialogue",
            "speaker": "phillips-apostles",
            "text": "“만라의 요람을 얻고 싶습니다.”"
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『 이녀석 가장 다루기 어려운 힘을 원하다니......』"
          },
          {
            "type": "dialogue",
            "speaker": "alexsus",
            "text": "『 좋다 나의 영역을 잘 구현해보거라......!』"
          }
        ]
      },
      {
        "id": "extra-dimensional-no-bad-pigs",
        "category": "extra-dimensional",
        "chapter": "비차원 여담",
        "session": "세상에 나쁜 돼지는 없다",
        "date": "여신력 1788년 3월 9일",
        "participants": [
          "한때 적왕이라 불렸던 사내(주빈)",
          "소녀(베아트리체)",
          "한때 염왕이라 불렸던 사내(아스란)",
          "백색 깃털의 홍룡",
          "식신 마허라"
        ],
        "cast": [
          "토실돼지(돈신 豚神) / 흑마왕 오돈",
          "사신 하트"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 무대: 그라니칸 대사막 → 우물 잔재 아래 전이진 → 붉은 달이 떠오른 전이 공간"
          },
          {
            "type": "heading",
            "text": "1. 그라니칸 대사막의 각성과 백색 깃털의 홍룡"
          },
          {
            "type": "narration",
            "text": "마허라 성채에서의 수련과 완전 현현된 식신의 부름을 뒤로하고, 주빈이 서늘한 기척을 풍기며 일어선 곳은 뜨거운 모래바람이 부는 그라니칸 대사막이었다. 그 곁에는 베아트리체와 아스란이 함께 있었다."
          },
          {
            "type": "narration",
            "text": "주빈이 허공에 백색 깃털의 홍룡(紅龍)을 띄우자, 세 사람은 홍룡의 등에 올라타 아득한 사막의 상공을 유영했다. 그 위에서 베아트리체가 성탄불 등잔을 소환해 맑은 불빛으로 단숨에 우물의 위치를 찾아냈고, 홍룡은 그대로 무너진 우물 잔재 아래로 착지했다."
          },
          {
            "type": "narration",
            "text": "그러나 바스러진 돌담과 모래 사이에서 발견한 것은 맑은 오아시스가 아니라, 지독하고 썩은 악취를 내뿜으며 불길하게 발동 중인 전이진(轉移陣) 하나였다."
          },
          {
            "type": "heading",
            "text": "2. 붉은 달 아래, 킁킁거리는 돈신"
          },
          {
            "type": "narration",
            "text": "전이진 너머로 발을 디딘 일행 앞에는 칠흑 같은 밤하늘 위로 떠오른 붉은 달과, 그 아래 덩그러니 앉아 있는 작고 통통한 토실돼지(돈신) 하나가 기다리고 있었다. 돈신은 베아트리체를 킁킁거린다."
          },
          {
            "type": "dialogue",
            "speaker": "pig-beatrice",
            "text": "\"...애 원래 이래?\""
          },
          {
            "type": "narration",
            "text": "토실돼지는 전혀 흑화하지 않았다. 귀엽고 무해한 토실돼지일 뿐이다."
          },
          {
            "type": "dialogue",
            "speaker": "aslan-log",
            "text": "\"계약하자고 꼬셔보시죠.\""
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "\"그쪽이 너무 이뻐서 맘에 든거 같은데...?\""
          },
          {
            "type": "narration",
            "text": "돈신이 베아트리체의 다리에 코를 파묻자, 당황한 베아트리체가 조심스럽게 말을 건넸다."
          },
          {
            "type": "dialogue",
            "speaker": "pig-beatrice",
            "text": "\"그, 음 계약할래?\" / \"?\""
          },
          {
            "type": "dialogue",
            "speaker": "odon",
            "text": "\"킁킁!!\""
          },
          {
            "type": "dialogue",
            "speaker": "pig-beatrice",
            "text": "\"변태잖아!!!\""
          },
          {
            "type": "narration",
            "text": "결국 베아트리체의 손에 맞은 토실돼지는 대굴데굴 굴러떨어졌다."
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "\"베아....계약하자고 말해줘요...\" / \"각광의 영약!!\""
          },
          {
            "type": "dialogue",
            "speaker": "aslan-log",
            "text": "\"돼지가 순수하게 인간을 좋아하는 마음으로 다가올 수도 있는 것 아닙니까?\""
          },
          {
            "type": "dialogue",
            "speaker": "pig-beatrice",
            "text": "\"으으윽... 하아아... 때려서 미안해.\""
          },
          {
            "type": "narration",
            "text": "눈물을 삼킨 토실돼지는 꿋꿋하게 다시 베아트리체를 향해 다가갔고, 베아트리체가 방어에 나섰다."
          },
          {
            "type": "dialogue",
            "speaker": "pig-beatrice",
            "text": "\"가랑이로는 못들어가게 막기.\""
          },
          {
            "type": "combat",
            "text": "주사위 D값 8 — 특성 [무한 굴레코 → D값 8 등장 시 변용] 발동."
          },
          {
            "type": "heading",
            "text": "3. 흑마왕 오돈의 강림과 「폭식의 전차」"
          },
          {
            "type": "narration",
            "text": "귀엽고 무해하던 토실돼지는 온데간데없이, 붉은 달을 등진 압도적인 흑마왕 오돈 (KHP 888|888)으로 변용했다."
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "\"조졌.\" / \"계약하자고 하지...\""
          },
          {
            "type": "dialogue",
            "speaker": "odon",
            "text": "\"미천한 자식이 감히 내 주둥이를....\""
          },
          {
            "type": "dialogue",
            "speaker": "pig-beatrice",
            "text": "\"계약하려고 왔긴한데!!\""
          },
          {
            "type": "narration",
            "text": "아스란은 베아트리체를 앞세운다."
          },
          {
            "type": "dialogue",
            "speaker": "pig-beatrice",
            "text": "\"아니 야!! 정당방위 아니야?? 어후...\""
          },
          {
            "type": "narration",
            "text": "분노한 오돈은 곧장 필살기 [폭식의 전차]를 발동했다."
          },
          {
            "type": "dialogue",
            "speaker": "odon",
            "text": "\"죽어라!!!! 폭식의 전차\""
          },
          {
            "type": "narration",
            "text": "땅을 울리며 전방으로 돌진해 적을 밀쳐내고, 경로의 모든 적에게 공격력의 두 배 피해를 준다. 일정 확률로 적을 굶주림 상태에 빠뜨려 방어력을 낮춘다."
          },
          {
            "type": "narration",
            "text": "하늘에 떠 있던 백색 깃털의 홍룡만이 간신히 피해를 피했을 뿐, 폭식의 전차가 매섭게 일행을 휘저어 단숨에 반파시켜 버렸다."
          },
          {
            "type": "dialogue",
            "speaker": "pig-beatrice",
            "text": "\"자, 잠시만 미안해!\" / \"계약하려고 왔어!\""
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "(하늘을 본다.) \"사신...좀 도와주면 안됨?\""
          },
          {
            "type": "heading",
            "text": "4. 마허라의 불완전 현현과 「배부른 쾅쾅파」"
          },
          {
            "type": "narration",
            "text": "다급해진 주빈이 마침내 식신을 불러냈다."
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "\"식신 나와라!!!\""
          },
          {
            "type": "dialogue",
            "speaker": "mahara",
            "text": "\"..........으으윽.....몸이 뻐근하군......\""
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "\"쟤좀 진정시켜봐.....부탁이야...\""
          },
          {
            "type": "dialogue",
            "speaker": "odon",
            "text": "\"호오라..마허라.... 270년만이구만... 살아있던게냐\""
          },
          {
            "type": "dialogue",
            "speaker": "pig-beatrice",
            "text": "\"내, 내가 쓰담쓰담도 해주고 간식도 줄테니까 진정좀해!!\""
          },
          {
            "type": "narration",
            "text": "그러나 주빈의 렌(練)이 부족했던 탓에 소환된 식신 마허라는, 꿈에서 만났던 완전한 모습이 아니라 어딘가 기형적인 불완전한 형상이었다."
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "\"아....\" / \"렌이 부족하시다!!!!\""
          },
          {
            "type": "dialogue",
            "speaker": "mahara",
            "text": "\".... 오돈... 얼마나 쳐먹은게냐....\""
          },
          {
            "type": "combat",
            "text": "마허라의 [견골식갑!!] — 주사위 1~35 → 18."
          },
          {
            "type": "narration",
            "text": "마허라가 응수해 보았으나, 곧바로 흑마왕 오돈의 거대한 필살기가 전장을 집어삼켰다."
          },
          {
            "type": "dialogue",
            "speaker": "odon",
            "text": "\"배부른 쾅쾅파\""
          },
          {
            "type": "narration",
            "text": "배에서 불꽃이 번지듯 강력한 파동을 쏘아내 앞의 적들에게 화염 피해를 주고, 적중한 적에게 화상을 남긴다."
          },
          {
            "type": "combat",
            "text": "오돈의 주사위 1~888 → 649."
          },
          {
            "type": "dialogue",
            "speaker": "mahara",
            "text": "\"무슨..얼토당토 않는..\""
          },
          {
            "type": "narration",
            "text": "식신과 일행 전원은 쾅쾅파의 불꽃과 화상 속에서 전멸했다."
          },
          {
            "type": "heading",
            "text": "여담 결과 요약"
          },
          {
            "type": "narration",
            "text": "이동 경로: 그라니칸 대사막 → 백색 깃털의 홍룡 비행 → 성탄불 등잔으로 우물 잔재 발견 → 우물 전이진 진입 → 붉은 달 아래"
          },
          {
            "type": "narration",
            "text": "조우 보스: 토실돼지(돈신 豚神) → 특성 [무한 굴레코] 발동으로 흑마왕 오돈 (KHP 888|888) 변용"
          },
          {
            "type": "narration",
            "text": "소환 기록: 주빈이 식신 마허라를 소환했으나 렌 부족으로 불완전(기형적) 현현"
          },
          {
            "type": "narration",
            "text": "전투 결과: 흑마왕 오돈의 「배부른 쾅쾅파」 (주사위 649)에 의해 식신 및 일행 전원 전멸"
          },
          {
            "type": "heading",
            "text": "후일담"
          },
          {
            "type": "dialogue",
            "speaker": "pig-heart",
            "text": "[ ... 무슨 일이야 ]"
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "나 / 돈신한테 바로 죽었어요..."
          },
          {
            "type": "dialogue",
            "speaker": "pig-heart",
            "text": "[ 그러니깐 라파엘라를 데려가라고 했잖아 ]"
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "라파엘라 데려가면 / 바로 되는거였나요"
          },
          {
            "type": "dialogue",
            "speaker": "pig-heart",
            "text": "[ 그녀의 기술중에 소생도 있다고 ... ]"
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "아니 그거 애초에 / KHP가 888이던데"
          },
          {
            "type": "dialogue",
            "speaker": "pig-heart",
            "text": "[ 그야 아니지 ... 돈신을 죽여야 길들일 수 있거든 ]"
          },
          {
            "type": "dialogue",
            "speaker": "pig-heart",
            "text": "[ 그러니깐 약한 상태일때 한번에 죽였어야지 ... ]"
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "좀 / 도와주면 안되나요...."
          },
          {
            "type": "dialogue",
            "speaker": "pig-heart",
            "text": "[ 왜 방심한거야 ... ] / [ 내가 등장해서 썰어달라고 ...? ]"
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "그 상태로 바로 계약이 될줄 알았죠... / 쪽지에선 / 아기 꿀꿀이 상태로 길들이라며..."
          },
          {
            "type": "dialogue",
            "speaker": "pig-heart",
            "text": "[ 그런 둔갑하나에 넘어가다니.... 뭐 어쩔 수 없지 ]"
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "\"썰어줄수 있어요?\" / \"돈신 장난아니게 강하던데.\""
          },
          {
            "type": "dialogue",
            "speaker": "pig-heart",
            "text": "[ 그야 뭐... 해줄 순 있는데 이몸이 너무 세서.. 도륙낼거 같은데... 그럼 사역을 못할거 아니야 ]"
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "\"에.\""
          },
          {
            "type": "dialogue",
            "speaker": "pig-heart",
            "text": "[ 네놈들이 죽여야 사역이 생기지 ]"
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "\"힘조절 해서 부탁 안되나요.\" / \"막타만 좀 요렇게...\""
          },
          {
            "type": "dialogue",
            "speaker": "pig-heart",
            "text": "[ 힘조절이라... 아쉽지만 내가 전투중엔 그게 잘 안되거든... ] / [ 그게 내가 내 주사위에건 [속박] 같은 거라... 말이지.. ]"
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "\"진짜 딱 한번만 부탁해요...\" / \"내 운에 맡겨볼게요...\""
          },
          {
            "type": "dialogue",
            "speaker": "pig-heart",
            "text": "[ 소모소모... 신인이 그런 자잘한 일에 등장하는...것도 그렇지 대외적으로.... ]"
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "\"신탁자 후계자 눈 딱 감고 도와주면 안되나....\""
          },
          {
            "type": "dialogue",
            "speaker": "pig-heart",
            "text": "[ 공개적으로 부두교와 척을 지는 행위가 되거든.... 하하 아무튼 잘해봐 . 반드시 라파엘라를 데려가 다음엔 ]"
          },
          {
            "type": "dialogue",
            "speaker": "pig-jubin",
            "text": "\"ㅠㅠ...\""
          },
          {
            "type": "dialogue",
            "speaker": "pig-heart",
            "text": "[ 그러니깐! 난 널 후계자로 삼을 생각 따위...... ]"
          }
        ]
      },
      {
        "id": "extra-dimensional-twisted-mercy",
        "date": "여신력 1788년 1월 16일 낮 5시",
        "category": "evening-primrose",
        "chapter": "비차원 여담",
        "session": "뒤틀린 자애",
        "participants": [
          "클로비스(꽃의 용)",
          "얄타퀴드(역왕 / 아카샤)"
        ],
        "cast": [
          "어린 여신(앨루나스의 주인)",
          "시계공(클락와이즈 넘버 잭)",
          "목신 비건(아홉신인)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "배경 — 순백과 푸르른 자연의 차원 앨루나스"
          },
          {
            "type": "heading",
            "text": "1. 순백의 정원, 앨루나스에서의 조우"
          },
          {
            "type": "narration",
            "text": "용족관리본부에서의 여담 이후, 클로비스는 티끌 하나 없는 순백의 하늘과 푸르른 초원만이 펼쳐진 공간에서 눈을 떴다. 해바라기 요정들과 푸르른 나비들이 맴도는 정원에서 나비들과 교감한 끝에(행동 판정 20), 클로비스는 새하얀 머릿결을 지닌 어린 소녀—오직 ‘여신’이라는 칭호만이 어울리는 존재와 마주했다."
          },
          {
            "type": "narration",
            "text": "여신은 이곳이 자신의 차원이자 정원인 ‘앨루나스’라고 밝히며, 삼천세계가 위기에 빠졌다는 사실을 알고 있으니 부탁을 말해도 좋다고 온화하게 허락했다. 이에 클로비스는 아버지 만라가 자신에게 여신이 되라고 하신 말씀을 꺼내며, 여신의 뒤를 이을 수 있다는 고결한 증표를 요청했다."
          },
          {
            "type": "narration",
            "text": "당혹스러워하던 여신은 앨루나스 시절 계약의 악마로 인해 억류된 적은 있으나, 귀한 혼을 지닌 계약자의 해방과 자신을 따르는 4명의 신관 덕분에 그런 우려는 접어 두어도 된다고 답하며, 원한다면 자신의 가호를 걸어 주겠다고 제안했다."
          },
          {
            "type": "heading",
            "text": "2. 뒤틀린 손길과 두 수호자의 난입"
          },
          {
            "type": "dialogue",
            "text": "\"그렇다면 아버지께서 여신이 되라고 하신 건 무슨 뜻이었을까요…….\" — 클로비스"
          },
          {
            "type": "narration",
            "text": "아버지의 말을 곱씹던 클로비스의 눈매에 불길함이 스쳤다. 그녀가 여신에게 다가가 손끝을 오므리며 괴이한 힘을 일으키자(행동 판정 20), 여신에게 깃든 고결한 마력이 클로비스의 안으로 사정없이 빨려 들기 시작했다."
          },
          {
            "type": "narration",
            "text": "바로 그 찰나, 두 개의 송환진이 열리며 시계공과 목신 비건이 현현했다."
          },
          {
            "type": "result",
            "text": "목신 비건은 아홉신인의 힘으로 자연수호 덩굴을 영창해 클로비스를 완전히 포박했고, 클로비스는 아직 미약한 마력 탓에 결계를 풀지 못하고 옴짝달싹 못 하게 되었다."
          },
          {
            "type": "result",
            "text": "시계공은 시간을 뒤틀어 클로비스의 모든 권능과 스킬의 쿨타임을 무한으로 고정했다."
          },
          {
            "type": "narration",
            "text": "결계 아래에서도 클로비스는 동공을 가늘게 좁히며 기괴하고 섬뜩한 미소를 지어 보였으나, 시계공의 소환으로 현현한 역왕 얄타퀴드가 아카샤로 클로비스를 강하게 타격했다."
          },
          {
            "type": "dialogue",
            "text": "\"누가 감히 여신을 해하려 드는가.\" — 얄타퀴드"
          },
          {
            "type": "narration",
            "text": "역왕의 일격이 전신을 관통하자 클로비스의 불길한 기운과 미소는 거짓말처럼 사그라들었고, 그녀는 미약한 숨결을 흘리며 깊은 기절에 빠졌다."
          },
          {
            "type": "heading",
            "text": "3. [대화 기록] 앨루나스 사태의 수습과 지하감옥 봉인"
          },
          {
            "type": "dialogue",
            "text": "Joker: [너무나 독단적이었습니다, 클로비스. 괴이권속은 완전하지 않다고 했을 터, 전성기 시절 마룡이라 해도 하지 않을 무모한 행동입니다. 귀인 클로비스여.]",
            "speaker": "joker"
          },
          {
            "type": "dialogue",
            "text": "얄타퀴드(역왕): \"...누가 그녀에게 이러한 짓을 하도록 종용하였을지...\""
          },
          {
            "type": "dialogue",
            "text": "얄타퀴드(역왕): \"괜찮으십니까, 여신이시여.\""
          },
          {
            "type": "narration",
            "text": "(여신은 클로비스가 저지른 흉악하고 괴이스러운 짓으로 인해 혼절한 상태이다.)"
          },
          {
            "type": "dialogue",
            "text": "목신 비건리: \"시계공, 우선 저 클로비스를 시계탑 가장 어두운 지하감옥에 봉인시키도록 하십시오.\""
          },
          {
            "type": "dialogue",
            "text": "얄타퀴드(역왕): \"...비건, 잠시.\""
          },
          {
            "type": "dialogue",
            "text": "시계공: \"그리하지요... 음, 역왕이시여... 할 말이 남았습니까?\""
          },
          {
            "type": "dialogue",
            "text": "얄타퀴드(역왕): \"시계탑 가장 어두운 지하감옥의 근처에... 그 계약의 악마 놈이 있지 않습니까?\""
          },
          {
            "type": "narration",
            "text": "(덩굴에 감싸진 클로비스의 육신은 천천히 차원에 들어섰다.)"
          },
          {
            "type": "dialogue",
            "text": "얄타퀴드(역왕): \"...세계수의 지하라... 여신님께선 세계수이시니...\""
          },
          {
            "type": "dialogue",
            "text": "시계공: \"......\""
          },
          {
            "type": "dialogue",
            "text": "얄타퀴드(역왕): \"...걱정되나, 다른 방도가 떠오르지 않군요.\""
          },
          {
            "type": "dialogue",
            "text": "시계공: \"역왕이시여... 그대도 이제 돌아가시지요. 뒷처리는 제가 맡겠나이다.\""
          },
          {
            "type": "dialogue",
            "text": "얄타퀴드(역왕): \"...절대로, 계약의 악마 그놈이 다시는 빛을 보게 하지 말도록 하기를.\""
          },
          {
            "type": "heading",
            "text": "비차원 여담 · 뒤틀린 자애 정산 요약"
          },
          {
            "type": "result",
            "text": "클로비스 — 운왕(운王) 신탁, 투신 신탁, 아기곰자리의 가호 철회. 여신의 저주 강화. 역왕의 타격으로 기절한 뒤 시계탑(세계수) 지하감옥으로 이송·봉인."
          },
          {
            "type": "result",
            "text": "어린 여신 — 마력 흡수 시도 및 충격으로 혼절."
          },
          {
            "type": "result",
            "text": "시계공 / 비건리 / 얄타퀴드 — 클로비스 제압 완료. 시계공이 뒷처리 및 지하감옥 봉인 담당."
          }
        ]
      },
      {
        "id": "side-evening-primrose",
        "category": "evening-primrose",
        "chapter": "여담",
        "session": "달맞이꽃",
        "participants": [
          "도란 (겟쇼우 / 달의 도인 · 면회자)",
          "죄인 클로비스"
        ],
        "cast": [],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 세계수 지하감옥 (등불 밝은 독채)"
          },
          {
            "type": "narration",
            "text": "면회가 허락된 유일한 귀인으로서 지하감옥을 찾은 도란(겟쇼우)이 처음으로 백면의 가면을 벗고 진심을 전하며, 체념 속에 갇혀 있던 클로비스의 족쇄와 철문을 풀어 함께 삼천세계로 복귀함."
          },
          {
            "type": "heading",
            "text": "1. 빗속의 면회와 그니스의 현현"
          },
          {
            "type": "narration",
            "text": "추적추적 내리는 빗속을 지나 등불 밝은 감옥 앞에 멈춰 선 면회자는 젖은 망토 자락을 가볍게 정리한 뒤 조용히 입을 열었다."
          },
          {
            "type": "dialogue",
            "speaker": "doran",
            "text": "\"펴…. 평온하셨습니까?\""
          },
          {
            "type": "narration",
            "text": "묵직한 족쇄가 절그럭거리며 움직임을 억누르는 가운데, 저항할 의지마저 체념한 듯 고개를 떨군 죄인 클로비스는 시선조차 주지 않은 채 나지막이 대꾸했다."
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "\"…이런 곳에는 무슨 일로 찾아오신 거죠…\""
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "\"…여신을 시해를한 자를 비웃기위해 오셨나요?\""
          },
          {
            "type": "narration",
            "text": "면회자는 그녀의 족쇄 울리는 소리에 시선을 내렸다가 이내 조용히 부인하며 본론을 꺼냈다."
          },
          {
            "type": "dialogue",
            "speaker": "doran",
            "text": "\"아…. 아닙니다. 그런 이유로 찾아온 건 아니에요.\""
          },
          {
            "type": "dialogue",
            "speaker": "doran",
            "text": "\"펴…. 평온하셨냐는 말도, 이런 곳에서 지내시는 분께 드리기엔 조금 무례했을지도 모르겠네요. 본론을 말씀드리겠습니다. 그니스가 현현했습니다.\""
          },
          {
            "type": "narration",
            "text": "그러나 그 소식에도 클로비스의 표정에는 한 조각의 걱정도, 불안감도 보이지 않았다."
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "\"…저와는 관계없는 자예요.\""
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "\"…누구를 죽이든, 무엇을 부수든, 그 모든 것은 이미 정해진 운명이랍니다.\""
          },
          {
            "type": "heading",
            "text": "2. 벗어 든 가면 — 「달의 도인, 도란」"
          },
          {
            "type": "narration",
            "text": "담담한 대답에 잠시 시선을 내린 면회자는 천천히 백면의 가면을 벗어 들었다. 드러난 맨얼굴로 그녀를 바라보며, 그는 처음으로 자신의 정체와 진심을 털어놓았다."
          },
          {
            "type": "dialogue",
            "speaker": "doran",
            "text": "\"그…. 그렇군요.\""
          },
          {
            "type": "dialogue",
            "speaker": "doran",
            "text": "\"다…. 달의 도인…. 도란입니다. 현재는 겟쇼우라고 알려져있고요.\""
          },
          {
            "type": "dialogue",
            "speaker": "doran",
            "text": "\"우…. 운명을 따라가는것은 태어나서부터 지금까지 충분히했습니다 원치도않는 명을받으며 누군가를 섬기고 여기까지 왔습니다. 이제는 운명을 비틀고싶어서요, 하하….\""
          },
          {
            "type": "dialogue",
            "speaker": "doran",
            "text": "\"재…. 재미없이 여기서 갇혀있는 상태로 운명을 받지마시고 같이 비틀어보지않겠습니까? 저도 더 이상은 갇혀살고싶지않아서요.\""
          },
          {
            "type": "narration",
            "text": "달의 도인은 처음으로 가면을 벗었다. 그의 말에 거짓은 없었고, 클로비스의 마음이 향한 유일한 귀인 역시 그녀를 생각하고 있었다."
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "\"…보기보다 대담한 생각을 가지고 계셨네요. 저는 운명을 비틀기보다는, 이미 정해진 운명을 억지로라도 흘러가게 할 생각이랍니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "\"…그렇다면 한 가지 여쭤보죠. 운명을 비튼다는 건 무엇을 말씀하시는 거죠?\""
          },
          {
            "type": "narration",
            "text": "도란은 손에 쥔 가면의 매끄러운 표면을 엄지로 천천히 쓸어내리며 어색하게 웃었다."
          },
          {
            "type": "dialogue",
            "speaker": "doran",
            "text": "\"거…. 거장한 뜻이 있는건 아닙니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "doran",
            "text": "\"…. 태어날 때부터 정해진 가문의 후계자라는 자리도, 누군가를 섬겨야 한다는 의무도…. 전부 제가 선택한 것은 아니었습니다. 그저 주어진 운명이라 여기며 따라왔을 뿐이지요.\""
          },
          {
            "type": "dialogue",
            "speaker": "doran",
            "text": "\"이제는 제 발걸음이 어디로 향할지, 누구를 위해 살아갈지…. 제 스스로 정하고 싶습니다. 그게 제가 말하는 운명을 비트는 일입니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "doran",
            "text": "\"…. 그러니까 적어도 당신이 말하는 그 운명이라는 것도 이제는 제 선택으로 하고싶을 뿐입니다.\""
          },
          {
            "type": "heading",
            "text": "3. 대성공(20) — 철문과 수갑의 해제, 그리고 동행"
          },
          {
            "type": "narration",
            "text": "진심을 들은 클로비스는 고개를 들어 조용히 물었다."
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "\"…저와 동행하는 길은 조금 지저분할 텐데, 괜찮으신가요.\""
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "\"…그렇군요. 당신의 뜻은 잘 이해했답니다.\""
          },
          {
            "type": "narration",
            "text": "그녀는 육중한 수갑이 채워진 두 손을 힘없이 들어 올려 가볍게 흔들어 보이며 담담하게 덧붙였다."
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "\"…하지만 이렇게 갇힌 신세라 어디로도 오도 가도 못하네요.\""
          },
          {
            "type": "narration",
            "text": "도란이 싱긋 미소 지었다."
          },
          {
            "type": "dialogue",
            "speaker": "doran",
            "text": "\"제…. 제가 꽤나 좀도둑같은 특기가 있습니다. 가능할지 시도는 해봐야겠지요.\""
          },
          {
            "type": "narration",
            "text": "도란이 「까치의 만능 철사」를 이용해 철문과 수갑을 풀기 시도한 결과, 주사위 판정 20 (대성공)이 터졌다."
          },
          {
            "type": "narration",
            "text": "찰칵— 띠릭, 덜컥!"
          },
          {
            "type": "narration",
            "text": "기적 같은 손놀림에 녹슨 빗장이 맥없이 풀리며 무겁게 잠겨 있던 감옥의 철문이 안쪽으로 스르르 열렸다. 동시에 클로비스의 손목을 억누르던 육중한 수갑마저 풀려 바닥으로 굴러떨어졌고, 등불의 노란 빛이 열린 틈새를 따라 안쪽으로 길게 번져 들었다... 이제 조커의 차원문을 통해 그들은 다시 삼천으로 발을 들였다."
          },
          {
            "type": "heading",
            "text": "여담 결과"
          },
          {
            "type": "result",
            "text": "클로비스 탈환 성공: 도란(겟쇼우)의 판정 20(대성공)으로 감옥 철문과 수갑을 완벽히 해제."
          },
          {
            "type": "result",
            "text": "삼천세계 복귀: 갇혀 있던 클로비스와 가면을 벗은 도란(겟쇼우)이 각자의 선택으로 함께 지하감옥을 빠져나와 다시 삼천세계로 향함."
          }
        ]
      },
      {
        "id": "evening-primrose-ghost-gate",
        "category": "evening-primrose",
        "chapter": "달맞이꽃 여정",
        "session": "귀문(鬼門)",
        "participants": [
          "도란(겟쇼우 · 달의 도인)",
          "클로비스"
        ],
        "cast": [
          "필립스",
          "슈나이더 슬렉(집사장)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 백궁 인근 → 나락(제5번대 아수라) → 아수라 별채 및 지하 구역"
          },
          {
            "type": "heading",
            "text": "1. 백궁 인근 복귀"
          },
          {
            "type": "narration",
            "text": "「까치의 만능 철사」로 판정 20(대성공)을 띄우며 철문과 수갑을 완벽히 해제해 함께 삼천세계로 복귀했다."
          },
          {
            "type": "narration",
            "text": "달맞이꽃이 사그라들고 두 사람은 백궁에서 조금 떨어진 공터에서 눈을 떴다. 아무런 명령 없이 스스로의 선택으로 세상을 돌아다닐 수 있게 된 밤, 두 사람은 나란히 달빛 아래로 발걸음을 옮겼다."
          },
          {
            "type": "heading",
            "text": "2. 나락 진입과 별채 조우"
          },
          {
            "type": "narration",
            "text": "나락으로 들어선 클로비스와 도란은 손가락을 지지대로 빙글 돌고 있는 열쇠를 향해 푸른 월령(月靈)을 보내 억눌리고 봉인된 기운을 추적했다. 월령이 가리킨 곳은 아수라 별채였다."
          },
          {
            "type": "narration",
            "text": "별채 내부로 들어서자 먼저 와 있던 필립스와 조우했으나, 클로비스는 그에게 별다른 관심을 보이지 않고 열쇠를 사용할 곳을 찾아 주변을 살폈다. 마땅한 위치를 찾지 못한 순간, 집사장 슈나이더 슬렉이 미소를 띠며 모습을 드러냈다. 그는 클로비스가 쥔 것이 「귀문의 열쇠」임을 단번에 알아보고는, 촛대를 들어 두 사람을 조용히 계단 아래로 안내했다."
          },
          {
            "type": "heading",
            "text": "3. 아수라 별채 지하와 귀문함(鬼門函) 개방"
          },
          {
            "type": "narration",
            "text": "아수라 별채의 깊고 축축한 지하로 내려선 일행은 세 갈래로 나뉜 석재 길 중 한 갈래 끝에서 귀문함을 발견했다. 어두운 표면에 기괴하고 위압적인 여섯 손의 도깨비가 그려진 함이었다."
          },
          {
            "type": "narration",
            "text": "귀문의 열쇠로 귀문함을 열어젖히자, 촛불의 노란 잔광 아래에서 기묘하고도 장엄한 기운을 뿜어내는 자그마한 아수라 동상 하나와 눈부시게 쌓인 666실링의 보화가 모습을 드러냈다."
          },
          {
            "type": "dialogue",
            "text": "\" 🎼 그럼요. 아수라의 은혜는 그대의 것이랍니다.. 다만 하나의 동전을 이곳에 놔두십시오.. 모든 것을 가져가지 않는 것이 도의입니다.  \""
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "💬 그러도록 할게요. 유산이라고 해도 전부 가져가는 건 도리가 아니니까요."
          },
          {
            "type": "narration",
            "text": "귀문함에 손을 뻗어 작은 아수라 동상과 665실링을 조심스럽게 꺼내 든다. 그중 333실링은 함께 찾아온 도란에게 건네주고, 나머지 332실링과 아수라 동상은 자신의 품에 챙긴다."
          },
          {
            "type": "narration",
            "text": "마지막으로 귀문함 앞에서 두 손을 가지런히 모아 합장한다. 두 눈을 살며시 감고 고개를 정중히 숙이며, 아수라의 유산을 얻은 것에 깊은 감사의 뜻을 표한다."
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "💬 동행한 것만으로도 충분하답니다."
          },
          {
            "type": "heading",
            "text": "결과 요약"
          },
          {
            "type": "result",
            "text": "이동 경로: 세계수 지하감옥 탈출 → 백궁 인근 복귀 → 나락 진입 → 아수라 별채 지하 도달"
          },
          {
            "type": "result",
            "text": "획득 보상: 아수라 동상 × 1, 666실링의 보화 중 1실링을 남기고 도란 333실링, 클로비스 332실링을 나누어 가짐."
          },
          {
            "type": "result",
            "text": "진행 상태: 귀문의 열쇠를 사용해 아수라 별채 지하의 귀문함 개방 완료"
          }
        ]
      },
      {
        "id": "evening-primrose-awakening-of-death-force",
        "category": "evening-primrose",
        "chapter": "달맞이꽃 여정",
        "session": "사력의 개화",
        "date": "여신력 1788년 3월 4일",
        "participants": [
          "도란(달의 도인)",
          "클로비스"
        ],
        "cast": [
          "슈가 요시히로(제5번대 명왕)",
          "슈나이더 슬렉(집사장)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 참백궁(백궁) 인근 공터 → 제5번대 아수라 명왕 집무실"
          },
          {
            "type": "heading",
            "text": "1. 달맞이꽃의 소멸과 자유로운 발걸음"
          },
          {
            "type": "narration",
            "text": "어둠을 수놓던 달맞이꽃이 소리 없이 사그라들고, 도란(겟쇼우)과 클로비스는 백궁에서 조금 떨어진 공터에서 눈을 떴다. 누구의 명도, 정해진 의무도 없이 오직 스스로의 선택으로 세상을 거닐게 된 두 사람은 나란히 달빛 아래로 발걸음을 옮겼다."
          },
          {
            "type": "heading",
            "text": "2. 명왕 집무실 방문과 사력(死力) 계통 판별"
          },
          {
            "type": "narration",
            "text": "여신력 1788년 3월 4일, 두 사람은 제5번대 명왕 슈가 요시히로의 집무실을 찾았다. 요시히로는 질그릇을 내어놓고 손아귀에 힘을 주어 짙은 혈류(血流)를 흩뿌린 뒤, 두 사람에게 그 혈을 바라보며 사력을 불어넣으라 일렀다."
          },
          {
            "type": "narration",
            "text": "클로비스 — 지배 술식(支配術式): 설명이 다소 불친절하다고 느끼면서도 사력을 흘려보내자, 질그릇의 혈류가 심장처럼 맥동하며 클로비스의 의지와 마음을 따라 허공으로 솟아오르듯 움직였다."
          },
          {
            "type": "narration",
            "text": "도란(겟쇼우) — 증폭 술식(增幅術式): 도란이 사력을 불어넣자 질그릇이 억눌린 듯 바들바들 떨다가 이내 산산조각 깨져 내렸다. 자신의 육체나 도구의 능력을 끌어올리는 계통이었다."
          },
          {
            "type": "narration",
            "text": "슈가 요시히로는 깨진 질그릇을 보고도 호탕하게 웃으며, 두 사람의 서로 다른 술식을 가리켜 “아름답습니다!”라며 크게 만족했다."
          },
          {
            "type": "heading",
            "text": "3. 공명(共鳴) 수련"
          },
          {
            "type": "narration",
            "text": "사력의 계통을 확인한 명왕은 곧바로 공명을 다음 단계로 제시했다. 렌(練)이 새로운 힘이라면 공명은 그 힘을 담는 그릇이라는 설명과 함께, 그는 손가락으로 총 모양을 만들어 도란의 가슴팍을 꾹 찍어 누르며 공격·체력·민첩의 기운을 휘감아 보라 지시했다."
          },
          {
            "type": "narration",
            "text": "도란 공명 성공: 흩어져 있던 세 가지 기운이 하나의 맑고 묵직한 심지처럼 엮여 들며, 거칠게 터져 나오던 증폭 술식의 기운이 안정적인 그릇 안에 고요히 자리 잡았다. 요시히로는 손뼉을 두 번 치며 도란의 성공을 칭찬했고, 이어 시선을 클로비스에게로 옮겼다."
          },
          {
            "type": "heading",
            "text": "결과 요약"
          },
          {
            "type": "result",
            "text": "사력 계통 확인: 클로비스 — 지배 술식 / 도란(겟쇼우) — 증폭 술식"
          },
          {
            "type": "result",
            "text": "공명 달성: 도란(겟쇼우), 공격·체력·민첩을 휘감아 공명 성공"
          },
          {
            "type": "result",
            "text": "다음 순서: 클로비스의 공명 수련 진행 예정"
          }
        ]
      },
      {
        "id": "evening-primrose-world-of-oni",
        "category": "evening-primrose",
        "chapter": "달맞이꽃 여정",
        "session": "도깨비의 세계",
        "date": "여신력 1788년 3월 8일 밤 (아수라 별채 4일간의 수련 직후)",
        "participants": [
          "도란",
          "클로비스"
        ],
        "cast": [
          "하늘색 머리 메이드(마부)",
          "오니 간식 가판대 주인",
          "흑왕 파이몬",
          "마족 소녀 알페",
          "검은 오니 정예 투사 15명",
          "집사장 슈나이더 슬렉"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 제5번대 아수라 별채 → 북부 제3번대 야차 흑왕성도(초입 · 오니 간식 가판대 · 알현실 · 수련실 · 회랑)"
          },
          {
            "type": "heading",
            "text": "1. 아수라 별채 — 클로비스의 공명(共鳴) 완성"
          },
          {
            "type": "narration",
            "text": "나흘간의 집중 수련에도 불구하고 클로비스는 마지막 문턱인 민첩에서 계속 엇박자가 나 공명을 완성하지 못하고 있었다. 이에 도란(겟쇼우)의 안정적인 공명에 기대어 중심을 잡은 채, 클로비스가 체내의 마력을 끌어올려 전신으로 고르게 퍼뜨려 반응 속도를 조율해 내면서 마침내 지배 술식과 공격·체력·민첩을 완벽히 엮은 공명(共鳴)을 완성했다."
          },
          {
            "type": "heading",
            "text": "2. 흑왕성도 도착과 오니 간식 가판대"
          },
          {
            "type": "narration",
            "text": "하늘색 머리 메이드가 모는 검은 마차를 타고 북부 흑왕성도 초입에 당도한 두 사람은, 붉은 종이등불이 걸린 오니 간식 가판대에 잠시 들렀다. 도란은 3실링을 내고 화끈한 매운맛의 염마 꼬치를 사서 홀로 시식하며 유유하게 깊어 가는 흑월의 밤을 만끽했다."
          },
          {
            "type": "heading",
            "text": "3. 흑왕 파이몬 알현"
          },
          {
            "type": "narration",
            "text": "도란이 품속에 지닌 마허라 통행패를 제시하여 성도 내부의 경계를 무사히 통과한 두 사람은 육중한 흑석 문을 열고 알현실로 들어섰다. 옥좌의 흑왕 파이몬은 두 사람이 귀인임을 알아보고, 클로비스가 정중히 예를 갖추며 마도서 •도깨비 주홍글씨•를 내보이자 도란의 야차의 감투를 흥미롭게 짚으며 배움을 허락했다."
          },
          {
            "type": "heading",
            "text": "4. 도깨비 요술과 도깨비 완력 전수"
          },
          {
            "type": "narration",
            "text": "클로비스 — 도깨비 요술 (지도: 알페): 수련실에서 알페로부터 도깨비의 요술은 정교한 수식이 아닌 ‘생과 사, 현실과 환상의 틈을 벌리는 술법’이며, 마도서의 주홍빛 문장을 읽으려 하지 말고 공명과 지배 술식으로 그 닻을 움켜쥐어 길들여야 한다는 핵심을 전수받았다."
          },
          {
            "type": "narration",
            "text": "도란(겟쇼우) — 도깨비 완력 (지도: 흑왕 파이몬): 회랑에서 파이몬으로부터 도깨비의 완력은 ‘사력을 뼈와 혈관 깊숙이 욱여넣어 단 한 번의 호흡으로 세상의 무게를 짓눌러 부수는 것’이라는 가르침을 받으며, 증폭의 기운을 주먹 끝에 실어 맞부딪히는 수련을 치렀다."
          },
          {
            "type": "heading",
            "text": "5. 집사장 슈나이더 슬렉의 급보"
          },
          {
            "type": "narration",
            "text": "수련을 마치고 흑왕성도 입구 쪽으로 나오던 찰나, 검은 마차에서 굴러떨어지듯 내린 집사장 슈나이더 슬렉이 사색이 되어 다급히 비명을 질렀다."
          },
          {
            "type": "dialogue",
            "text": "“……큰일입니다…… 귀인들이…… 백궁 아래서 전멸당했다 하오……!!!”"
          },
          {
            "type": "narration",
            "text": "그 외침에 회랑의 공기가 얼어붙었고, 옥좌 너머로 급보를 들은 흑왕 파이몬의 격노가 흑왕성도 전체를 뒤흔들며 막이 내렸다."
          },
          {
            "type": "subheading",
            "text": "결과 요약"
          },
          {
            "type": "result",
            "text": "공명 완성: 도란(겟쇼우) · 클로비스 전원 달성"
          },
          {
            "type": "result",
            "text": "전수 완료: 클로비스(도깨비 요술 기초 및 심화) / 도란(도깨비 완력)"
          },
          {
            "type": "result",
            "text": "지출: 3실링 (염마 꼬치)"
          },
          {
            "type": "result",
            "text": "긴급 발생: 백궁 아래 귀인 일행 전멸 급보 접수 (흑왕 파이몬 격노)"
          }
        ]
      },
      {
        "id": "evening-primrose-deicide",
        "category": "evening-primrose",
        "chapter": "달맞이꽃 여정",
        "session": "여신시해 (女神弑害)",
        "date": "여신력 1788년 3월 10일 점심 2시",
        "participants": [
          "클로비스"
        ],
        "cast": [
          "엘루나스 트리아"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 자애의 뜰"
          },
          {
            "type": "narration",
            "text": "서늘하게 식어 버린 자애의 뜰. 고목 안쪽에서 들려온 어린 여신의 목소리에는 짙은 경계심이 서려 있었다."
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“어째서 또, 저를 찾아오신 거죠……? 진심 어린 사과라도 하러 오신 걸까요? ……”"
          },
          {
            "type": "narration",
            "text": "여신의 모습이 시야에 들어오자, 클로비스는 입가에 자애로운 미소를 머금으며 눈매를 부드럽게 휘었다. 그러나 그 온화한 표정에서 느껴지는 분위기는 여신의 자애로움과는 사뭇 달랐다. 어딘가 이질적인 기운을 품은 미소를 유지한 채, 그녀가 나긋한 목소리로 입을 열었다."
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "“……그럼요. 그리고 당신에게 좋은 조건을 제시하러 왔답니다.”"
          },
          {
            "type": "narration",
            "text": "스르륵, 바르르르…… 고목을 겹겹이 에워싸고 있던 여러 그루의 가시나무들이 마치 살아 있는 파수꾼처럼 파들파들 경계하며, 뾰족하고 검붉은 가시들을 꼿꼿이 세워 앞을 가로막았다. 차가운 침묵 속에서 여신이 다시 물었다."
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“조건이라뇨……? 클로비스 그대는 적명을 자신의 희생으로 품어 마룡을 토벌한 영웅이지요…… 헌데 어째서 나쁜 음모를 품고 있는 거죠……?”"
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "“……저번에는 저도 모르게 저지른 행동이었어요. 그 부분에 대해서는 진심으로 사과드릴게요.”"
          },
          {
            "type": "narration",
            "text": "클로비스는 입가에 머금었던 미소를 거두고 두 손을 가지런히 모은 채, 여신을 향해 천천히 고개를 숙였다. 가벼운 목례에 그치지 않고 잠시 숙인 자세를 유지하며, 자신의 지난 행동에 대해 진심 어린 사과의 뜻을 전했다."
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“알… 알겠어요… 하지만 아직 위험해서 모습을 드러낼 순 없어요. 이해해 줘요 클로비스… 그리고 말해 봐요. 그… 조건이란 걸……?”"
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "“……제가 당신의 힘을 앗아간 탓에…… 또한 제 모든 것을 가져가셔도 좋습니다. 제 영혼과 육체는 아버지께서 빚으신, 그저 한없이 작은 흙덩이에 불과하니까요.”"
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "“……다만, 귀인들이 저를 싫어할 수 있도록 저주만큼은 그대로 내버려 두실 수 있을까요.”"
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“알… 알겠… 어요… 내버려 둘게요…….”"
          },
          {
            "type": "narration",
            "text": "여신은 잔뜩 겁을 먹은 소녀처럼 말을 떨려 했다. 그런 여신 앞에서 클로비스는 마치 왕의 알현에 임하듯 천천히 무릎을 굽혀 몸을 낮추었다. 두 손을 가지런히 모으고 정중하게 고개를 숙인 뒤, 두 눈을 살며시 감으며 예를 갖추었다."
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "“……조금만 협조해 주신다면, 이 세계가 여신님께서 바라시는 평화를 되찾을 수 있도록 하겠습니다.”"
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“좋아요. 아무도 없잖아요… 생명과 시간의 신관을 대동할까도 했지만… 그대를 믿었기에 이리 저와 독대하고 있는 거예요… 다만 더 이상 다가오진 말고 그곳에서 얘기해요…….”"
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "“……여신님께서 꼭 모습을 드러내 주셔야만 가능한 방법이라서요….”"
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "“……걱정 마세요. 이번만큼은 절대로 해치지 않겠다고 약속드릴게요.”"
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "“……제 모든 것과, 아버지의 이름을 걸고요.”"
          },
          {
            "type": "narration",
            "text": "여신이 떨리는 숨을 고르며 되물었다."
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“도대체 어떤 방법이죠?……”"
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "“……저를 믿으시면 됩니다, 여신님.”"
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "“……여신님의 육체에는 결코 손을 대지 않겠다고 맹세할게요.”"
          },
          {
            "type": "narration",
            "text": "그러나 여신의 의심은 쉽게 가시지 않았다."
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“믿을 수 없어요… 클로비스. 저에겐 지켜야 할 세계가 있답니다… 삼천도 중요하지만… 저에겐 엘루나스가 더 중요해요…….”"
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "“……여신님의 육체를 온전히 되돌려 드리려는 거예요.”"
          },
          {
            "type": "narration",
            "text": "클로비스는 여전히 몸을 낮추고 고개를 숙인 채 자세를 유지하며, 섣불리 시선을 들어 올리거나 재촉하지 않고 묵묵히 예를 갖추었다. 그러자 고목 안쪽에서 지친 체념이 섞인 목소리가 흘러나왔다."
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“미안하지만 클로비스, 괜찮아요. 성혈의 고목 안에서 어느 정도 회복했으니… 그리고 제 마력결정은 풍뎅이를 강화하시는 데 사용한 듯 하네요…… 그 풍뎅이와 함께 삼천을 구해 줘요… 클로비스…….”"
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "“……이 안에 있으신 건가요?”"
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“다가오지 말아요…. 무엇이 필요한가요…? 아이템이나 스킬이라도 전수해 드릴까요?…”"
          },
          {
            "type": "narration",
            "text": "가시나무들의 신경이 크게 곤두선 바로 그 순간, 클로비스는 앙상하게 말라 비틀어진 나뭇가지 앞으로 천천히 다가섰다. 메마른 표면에 손바닥을 살며시 얹고, 손끝을 통해 사력(死力)을 나무 안으로 흘려보냈다. 평온한 표정을 유지한 채 내부로 스며드는 사력에 정신을 집중하며, 렌 40을 소모해 왕급 도깨비 요술을 발동시켜 약해진 여신의 정신을 잠식하고 세뇌하고자 했다."
          },
          {
            "type": "narration",
            "text": "그러나 고목 안쪽에서 울음기 속에서도 결코 꺾이지 않는 단호한 울림이 자애의 뜰 전체에 찢어지듯 울려 퍼졌다."
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“……그만해요……! 아, 아아…… 내 안으로…… 들어오지 마……!”"
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“아무리 지치고 연약해도…… 이 뜰과, 내 이름만큼은…… 당신 마음대로 꺾이게 두지 않을 거예요……! 물러나요, 어서……!!”"
          },
          {
            "type": "narration",
            "text": "순백의 신성과 주홍빛 사력이 고목의 껍질을 사이에 두고 맹렬하게 충돌하며, 멈추었던 나비들의 날갯짓 사이로 매캐한 연기와 서늘한 꽃잎이 어지럽게 흩날렸다. 클로비스는 자신이 다치든, 가시에 찔리든 온화한 미소를 지으며 집중했으나, 주사위(1~20)는 야속하게도 4를 가리켰다."
          },
          {
            "type": "narration",
            "text": "이내 앙상한 고목 안쪽에서 무언가 꺾이는 듯한 가냘픈 신음이 터져 나왔다."
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“……으, 윽……! 아아…… 아파……!”"
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“……머, 머리가…… 깨질 것 같아요…… 제발…… 그만해 줘요…… 너무…… 아파요……!”"
          },
          {
            "type": "narration",
            "text": "고통에 반응하듯 자애의 뜰에 감돌던 맑은 꽃향기가 탁하게 일그러지고, 고목을 에워싸고 꼿꼿이 가시를 세우던 가시나무들의 붉은 잎사귀마저 파르르 떨리며 가늘게 잦아들었다. 다시 던져진 주사위(1~15) 역시 4에 머물렀다."
          },
          {
            "type": "narration",
            "text": "순백의 신성과 주홍빛 사력이 맞부딪혀 임계점을 넘긴 찰나, 고목의 메마른 표면에서 눈부신 충격파가 폭발하듯 터져 나왔다."
          },
          {
            "type": "narration",
            "text": "클로비스는 그 거센 여신의 반동에 손끝조차 제대로 거두지 못한 채 펑 하고 허공으로 튕겨 나가더니, 자애의 뜰의 부드러운 꽃밭 위로 데굴데굴 볼품없이 굴러떨어졌다. 머리에 안착해 있던 황금만상 풍뎅이가 놀란 듯 허공으로 날아올라 맴돌았고, 바닥에 나뒹군 클로비스의 몸에서는 붉은 주홍빛 도깨비불의 잔해들이 재처럼 부서져 흩어졌다."
          },
          {
            "type": "narration",
            "text": "서늘하게 가라앉은 정적 속에서, 고목 너머로부터 여신의 마지막 경고가 낮게 울려 퍼졌다."
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“……클로비스. 더는…… 다가오지 마세요.”"
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“당신이 어떤 힘과 주술을 빌려 와도…… 이 뜰의 주인은 나예요. 내 이름을 짓밟고, 내 마음을 억지로 꺾으려 든다면…… 다음엔 그저 튕겨 내는 것으로 끝나지 않을 거예요.”"
          },
          {
            "type": "dialogue",
            "speaker": "elunas",
            "text": "“……돌아가요, 클로비스. 지금의 당신은…… 이 자애의 뜰에 더 머물 자격이 없으니까.”"
          },
          {
            "type": "narration",
            "text": "⋮"
          },
          {
            "type": "narration",
            "text": "클로비스는 입맛을 다시며 나즈막이 내뱉는다."
          },
          {
            "type": "dialogue",
            "speaker": "clovis",
            "text": "“거의 다 됐는데....”"
          },
          {
            "type": "narration",
            "text": "⋮"
          }
        ]
      },
      {
        "id": "crescent-teacup-ren",
        "category": "crescent-company",
        "session": "녹찻잔에 감도는 렌",
        "date": "여신력 1788년 1월 15일",
        "participants": [
          "아스란(염왕)",
          "라피스 아퀼라 (금창쇄 소지)",
          "렌 (뇌신 집무실 합류)",
          "쿠지야 아쿠사베"
        ],
        "cast": [],
        "chapter": "여담",
        "lines": [
          {
            "type": "narration",
            "text": "주요 경유지 — 제1번대 참백궁 외부 → 제4번대 간다르(뇌옥성채 외곽 · 뇌신 집무실) → 백색관문 → 사로나이트 채굴장"
          },
          {
            "type": "heading",
            "text": "1. 백궁 밖, 미완의 시도와 뇌옥으로의 도약"
          },
          {
            "type": "narration",
            "text": "서막이 걷히고 가까스로 백궁 밖으로 나온 라피스 아퀼라와 아스란은 밤바람 속에서 다음 행선지를 논의함."
          },
          {
            "type": "narration",
            "text": "아스란은 『금제의 묵시록』을 펼쳐 구(球)의 완결성에 묶인 붉은 ‘류’를 무정형의 개념으로 승화하려 시도했으나(8/46), 변수를 붙들지 못하고 파열음과 함께 미완으로 실패함."
          },
          {
            "type": "narration",
            "text": "이후 아스란은 자신을 “번류를 깨우친 사내”라 칭하며 뇌신 쿠지야 아쿠사베의 웃음소리를 떠올려 뇌옥을 의지의 좌표로 설정, 공허 차원 포탈을 개방하여 일행을 제4번대 간다르 뇌옥성채로 이동시킴."
          },
          {
            "type": "heading",
            "text": "2. 뇌신 집무실과 렌(練)의 깨우침"
          },
          {
            "type": "narration",
            "text": "붉은 벼락과 흔들리는 벚나무가 융합하여 서사침식을 유발하는 외곽을 지나 뇌옥성채 내부로 진입한 일행은, 뇌신 집무실에서 먼저 찾아와 대담 중이던 묘령의 소녀 렌과 쿠지야 아쿠사베를 마주함."
          },
          {
            "type": "narration",
            "text": "쿠지야는 사념적으로 존재하는 마력을 극한까지 집중시키는 기술인 렌(練)을 설명하며, 세 개의 녹찻잔을 통해 각자의 렌 계통을 확인하는 수견식(水見式)을 진행함."
          },
          {
            "type": "result",
            "text": "라피스 아퀼라: 녹찻물이 잔 밖으로 왈칵 넘쳐흐름 — 발산(發散) 술식"
          },
          {
            "type": "result",
            "text": "아스란 & 렌: 찻물이 넘치거나 변색되지 않고 시선과 의지에 따라 매끄럽게 움직임 — 지배(支配) 술식"
          },
          {
            "type": "dialogue",
            "text": "“🌸 좀 더 깊숙이 들어가 볼까? 이제 그짝들은 렌(練)을 깨우치고 스스로의 렌 조식이 어느 타입인지도 깨우쳤으니께…… 말여…… 렌 술식을 정하는 것이 가능혀…….”"
          },
          {
            "type": "dialogue",
            "text": "“🌸 그짝들이 확인한 계통—발산이든 지배든—은 어디까지나 타고난 그릇의 모양새일 뿐이여. 이제 그 그릇 안에 무엇을 담아, 어떤 법칙으로 빚어내어 싸울지…… 스스로만의 고유한 렌 술식을 정해 볼 차례구마잉.”"
          },
          {
            "type": "narration",
            "text": "아스란은 수면에서 분리한 녹차 한 방울을 허공에 띄워 라피스에게 쏘아 보내며 지배 계통의 감각을 확인했고, 이어 렌의 손을 맞잡으며 함께 조커의 연극을 끝내자고 제안하여 동행을 성사시킴."
          },
          {
            "type": "heading",
            "text": "3. 번류의 극의와 침식룡의 재각성, 그리고 채굴장 진입"
          },
          {
            "type": "narration",
            "text": "아스란이 최상의 번류를 사사받기 위해 왔음을 밝히자, 쿠지야는 번류란 일반 벼락과 달리 “흐르는 성질이 추가된 것”이라 짚어 주며, 간다르 번대에 머물며 번류의 극의를 함께 깨우쳐 보자고 파격적으로 제안함. 라피스와 렌에게도 함께 수련할 것을 권함."
          },
          {
            "type": "narration",
            "text": "바깥의 소란을 묻는 질문에 쿠지야는 씁쓸한 기색을 내비치며, “뇌오니 토벌 후 사흘은 좋았으나 침식룡이 눈을 떴다는 소문이 전해지며 다시 침식이 번지고 있다. 결국 종막을 빨리 걷어 내지 않으면 도돌이표”라고 밝힘."
          },
          {
            "type": "narration",
            "text": "대담 직후 아스란의 마력이 0으로 완전히 소진되면서 돌연 사로나이트 채굴장으로 향하는 백색관문이 개방되었고, 일행(아스란, 라피스, 렌)은 눅눅한 돌가루와 쇠 냄새, 그리고 쾡한 눈으로 곡괭이질을 반복하는 광산 노예들이 가득한 사로나이트 채굴장 내부로 진입함."
          },
          {
            "type": "heading",
            "text": "결과 및 다음 과제 요약"
          },
          {
            "type": "result",
            "text": "렌(練) 개방: 라피스(발산), 아스란(지배), 렌(지배) 각자의 계통 확인 완료. (고유 렌 술식 설정 단계)"
          },
          {
            "type": "result",
            "text": "신규 동행 합류: 묘령의 소녀 렌 (조커의 연극 종식을 위해 합류)"
          },
          {
            "type": "result",
            "text": "아스란 상태: 마력 0 (완전 소진) / 번류 각인 시도 미완 (8/46)"
          },
          {
            "type": "result",
            "text": "번류의 본질: 형태에 갇히지 않고 흘러서 이어지는 성질이 추가된 벼락."
          },
          {
            "type": "result",
            "text": "간다르 현안: 침식룡의 각성 소문과 함께 서사침식이 재확산 중이며, 종막을 걷어 내지 않으면 반복됨."
          },
          {
            "type": "result",
            "text": "사로나이트 채굴장 내부 진입 완료. 감독관의 기척이 감도는 채굴장을 수색하고, 마력을 소진한 아스란을 보호하며 활로를 모색할 것."
          }
        ]
      },
      {
        "id": "crescent-city-of-souls-and-steam",
        "category": "crescent-company",
        "session": "영혼과 증기의 도시",
        "date": "여신력 1788년 1월 18일",
        "participants": [
          "아스란",
          "라피스 아퀼라"
        ],
        "cast": [
          "클락와이즈 (넘버 잭 · 시계공)",
          "킹 아그라타 (우물왕도의 주인 · 그란기스 시절 아스란의 옛 사역마)",
          "폰 자동인형 문지기 2기"
        ],
        "chapter": "여담",
        "lines": [
          {
            "type": "narration",
            "text": "배경 및 시점: 우물왕도, 여신력 1788년 1월 18일"
          },
          {
            "type": "heading",
            "text": "1. 우물왕도 도착과 왕성 진입"
          },
          {
            "type": "narration",
            "text": "시간 확인: 안개와 수증기가 자욱한 우물왕도 상층부 증기 교량에서 눈을 뜬 아스란은 중절모의 신사를 멈춰 세워 현재가 여신력 1788년 1월 18일임을 확인함."
          },
          {
            "type": "narration",
            "text": "동행과 통과: 왕성 정문을 지키던 폰(Pawn) 자동인형 문지기들에게 제지당했으나, 뒤따라온 클락와이즈(넘버 잭)가 통행티켓을 제시하며 아스란을 동행으로 소개해 천장이 투명하게 뚫린 알현실로 진입함."
          },
          {
            "type": "heading",
            "text": "2. 킹 아그라타와의 재회 및 유산 회수"
          },
          {
            "type": "narration",
            "text": "주종 관계: 왕좌에 앉아 있던 킹 아그라타는 아스란을 ‘언더리치, 오버로드, 주인 되는 자’로 부르며 무릎을 꿇고 복종을 표함."
          },
          {
            "type": "narration",
            "text": "마력 한계 분배 (총량 33): 아스란은 그란디스 시절의 잔존 유산을 모두 거두어들이려 했으나 현재 마력의 한계로 총 33의 여력 안에서 선택을 진행함."
          },
          {
            "type": "narration",
            "text": "사용 내역 (27 / 33, 잔여 6 소멸)"
          },
          {
            "type": "narration",
            "text": "[24] 킹 아그라타의 사역화 (그림자/영혼 권속으로 재귀속)"
          },
          {
            "type": "narration",
            "text": "[3] 한 마리의 폰 (자동인형 문지기 1기 회수 및 『금제의 묵시록』 안치)"
          },
          {
            "type": "dialogue",
            "text": "\"♟️……감사하옵니다, 주인님. 이 미천한 몸을 다시 당신의 곁에 거두어 주셨으니…… 언제든 부르시면, 우물왕도의 안개를 뚫고 달려오겠사옵니다.\""
          },
          {
            "type": "narration",
            "text": "뒤이어 아스란의 시선이 정문 쪽에서 놋쇠 지팡이를 들고 서 있던 폰 자동인형 문지기 하나에게로 향했다. 마력 3이 닿자 태엽이 틱, 틱 경쾌하게 풀리는 소리와 함께, 둥근 머리통에 푸른 렌즈를 품은 폰 문지기 한 기가 작은 체스 말의 형상으로 압축되어 『금제의 묵시록』의 페이지 안으로 스며들었다."
          },
          {
            "type": "heading",
            "text": "3. 라피스와 클락와이즈의 재회, 그리고 ‘시간 모래’"
          },
          {
            "type": "narration",
            "text": "3년 만의 조우: 유산 회수를 마친 뒤, 라피스가 클락와이즈를 끌어안으며 약 3년 만의 재회를 나눔."
          },
          {
            "type": "narration",
            "text": "주사사 강화 단서: 데블 다이스 출현 등에 대비해 주사사를 강화할 방법을 묻는 라피스에게, 클락와이즈는 부두교의 악마인 주사사에게 ‘시간 모래의 힘’을 전수하면 일행의 기류가 보다 매끄러워질 것이라 조언하며 모래의 결정을 건넴."
          },
          {
            "type": "heading",
            "text": "정산 요약"
          },
          {
            "type": "result",
            "text": "복속 사역마: 킹 아그라타 (그란기스 시절의 옛 사역마)"
          },
          {
            "type": "result",
            "text": "회수 기물: 폰(Pawn) 1기 (자동인형 문지기 · 『금제의 묵시록』 안치)"
          },
          {
            "type": "result",
            "text": "획득 아이템/단서: 시간 모래의 힘 (주사사에게 전수 시 기류 조율 보조)"
          },
          {
            "type": "result",
            "text": "기존 유지: 볼의 각인 안정화(서사침식 경고·저항), 1회용 영창 「붉은 류의 뇌격」"
          }
        ]
      },
      {
        "id": "crescent-crystal-cave-commotion",
        "category": "crescent-company",
        "chapter": "여담",
        "session": "수정침굴 소동",
        "date": "여신력 1788년 1월 18일 밤",
        "participants": [
          "아스란",
          "라피스 아퀼라",
          "렌",
          "주빈",
          "라파엘라",
          "이미스",
          "블뢰사르",
          "얄타퀴드",
          "필립스",
          "겟쇼우",
          "베아트리체",
          "메피스타"
        ],
        "cast": [
          "작업반장 트롤(오펠 사사라키)",
          "수정무상",
          "명왕 슈가 요시히로",
          "샹그리아 사사라키",
          "마허라 병사"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 장소: 사로나이트 채굴장 → 금지구역: 수정침굴 → 제8번대 마허라 성채 회랑"
          },
          {
            "type": "heading",
            "text": "1. 사로나이트 채굴장 폭발과 난전"
          },
          {
            "type": "narration",
            "text": "미완의 류 대실패: 아스란이 자신의 한계에 맞춰 미완의 류(流)를 구로 빚어 매듭지으려 했으나 대실패하며 붉은 류 역파동 폭발이 발생했다. 마력이 완전히 고갈(0)된 아스란은 큰 반동을 입었고, 굉음에 감독관과 사로나이트 중독 트롤 광부들이 자극받았다."
          },
          {
            "type": "narration",
            "text": "번류창의 일격: 분노한 트롤들이 곡괭이를 휘두르며 포위해 오자, 라피스 아퀼라가 발산조식: 심판자의 번류창을 투척해 가장 후위의 광질 트롤을 방어력 무시 치명타로 관통(마비 및 3턴 출혈 부여)하고 포위망을 찢어 놓았다."
          },
          {
            "type": "narration",
            "text": "작업반장 트롤 확보: 혼란 속에서 발목 경련으로 쓰러진 고글 쓴 작업반장 트롤(오펠 사사라키)을 라피스가 안아 올렸다. 작업반장은 석 달 전 침식이 시작되기 전, 금지구역인 수정침굴 깊숙한 안쪽 천장의 보물지도 같은 그림에서 주사위 문양을 보았다고 증언했다."
          },
          {
            "type": "heading",
            "text": "2. 금지구역: 수정침굴과 수정무상의 각성"
          },
          {
            "type": "narration",
            "text": "진입과 대면: 별도의 열쇠 없이 차가운 외풍과 푸른 잔광이 감도는 수정침굴로 들어서자, 동굴 한가운데 떠 있는 검은 큐브 수정무상이 깨어나며 분노했다."
          },
          {
            "type": "narration",
            "text": "그때 원인 모를 귀인들(주빈, 라파엘라, 이미스, 블뢰사르, 얄타, 필립스, 겟쇼우, 베아트리체, 메피스타 등)이 빨려 들어가 소동을 벌인다."
          },
          {
            "type": "narration",
            "text": "룬의 봉쇄와 6가지 계율: 수정무상은 룬 문자로 아스란과 라피스의 마력을 봉쇄한 뒤, 접근 금지·큐브 접촉 금지·룬 훼손 금지·천장 문양 탐지 금지·무단 마력 행사 금지·위반 시 즉사라는 6가지 엄중한 경고(계율)를 내렸다."
          },
          {
            "type": "narration",
            "text": "광역 파동과 내분: 수정무상의 거대한 수정파동이 동굴 전체를 휩쓸며 일행의 절반이 반파되었다. 이 아수라장 속에서 주빈과 라피스 아퀼라가 서로 충돌하며 내분까지 벌어졌다."
          },
          {
            "type": "heading",
            "text": "3. 수정무상의 파멸과 천장의 광명"
          },
          {
            "type": "narration",
            "text": "처형 선고와 파괴: 수정무상이 룬어로 “불허한다. 그저 명을 달리해라.”라며 처형 태세에 돌입한 찰나, 명왕삼천지계 · 아수라(冥王三千之界 · 阿修羅)의 기운과 함께 어둠 속에서 솟아오른 여섯 개의 손이 수정무상을 산산이 잡아 뜯어 완전히 파괴했다."
          },
          {
            "type": "narration",
            "text": "드러난 단서: 수정무상이 소멸하며 마력 봉쇄가 해제되었고, 동굴 천장에 쏟아져 내린 하나의 광명 아래 어둠에 가려져 있던 ‘보물지도’와 ‘주사위 문양’이 선명하게 드러났다."
          },
          {
            "type": "narration",
            "text": "처절한 결말: 그러나 연이은 파동과 충격으로 인해, 아스란과 금창을 잃은 라피스 아퀼라는 차가운 침굴 바닥 위에 처절하게 기절해 버렸다."
          },
          {
            "type": "heading",
            "text": "4. 제8번대 마허라 성채 귀환과 샹그리아의 발견"
          },
          {
            "type": "narration",
            "text": "간신히 비틀거리는 몸을 가눈 라피스 아퀼라가 피를 흘리며 제8번대 마허라 성채 안으로 들어섰다."
          },
          {
            "type": "narration",
            "text": "푸른 오니 가면의 병사가 흠칫하는 사이, 회랑을 지나던 샹그리아 사사라키 부관이 피투성이가 된 라피스를 발견하고 다급히 다가와 물었다."
          },
          {
            "type": "dialogue",
            "text": "“너…… 괜찮은 거야?”"
          },
          {
            "type": "heading",
            "text": "현재 상태 요약"
          },
          {
            "type": "result",
            "text": "아스란: 마력 0(고갈), 마력 봉쇄 해제, 수정침굴에 기절 상태."
          },
          {
            "type": "result",
            "text": "라피스 아퀼라: 금창 상실, 심한 부상 및 출혈 상태로 마허라 성채 회랑 진입 (샹그리아와 조우)."
          },
          {
            "type": "result",
            "text": "확보 단서: 수정침굴 천장의 보물지도와 주사위 문양 (광명으로 완전히 노출됨)."
          },
          {
            "type": "result",
            "text": "미해결 과제: 아스란의 구출 및 회복, 잃어버린 금창의 행방, 주사위 문양이 가리키는 다음 목적지 추적."
          }
        ]
      },
      {
        "id": "crescent-gandar-training",
        "category": "crescent-company",
        "chapter": "여담",
        "session": "특훈, 간다르의 길",
        "date": "여신력 1788년 1월 24일 ~ 2월 21일",
        "participants": [
          "라피스 아퀼라",
          "아스란"
        ],
        "cast": [
          "뇌신 쿠지야 아쿠사베",
          "호권"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 장소: 4번대 간다르 뇌옥 정문 → 도감(圖鑑) 수련장 → 뇌신 집무실"
          },
          {
            "type": "heading",
            "text": "1. 간다르 뇌옥 입성"
          },
          {
            "type": "narration",
            "text": "붉은 벼락이 치고 타 들어가는 벚꽃잎이 흩날리는 서사침식 속을 뚫고 정문에 당도했다."
          },
          {
            "type": "narration",
            "text": "비파를 뜯던 삿갓 쓴 문지기들은 뇌신 쿠지야 아쿠사베와 호권의 기척을 확인하자마자 서둘러 철문을 열었다."
          },
          {
            "type": "narration",
            "text": "쿠지야는 호권에게 두 사람의 교육을 일임한 뒤, 아천세계(阿天世界) 습득의 어려움(5년 소요 언급)을 넌지시 던지고 먼저 자리를 떴다."
          },
          {
            "type": "heading",
            "text": "2. 도감(圖鑑) 수련 — 마력을 배제한 물리 타격"
          },
          {
            "type": "narration",
            "text": "과제: 호권의 지시에 따라 마력(원소의 힘 포함)을 일절 쓰지 않고 철 허수아비를 부수는 수련."
          },
          {
            "type": "narration",
            "text": "시행착오: 아스란은 번류를 실어 반파시켰으나 마력 사용 판정으로 허수아비가 복구되었고, 순수 근력으로 들이받은 일격은 반동만 남았다."
          },
          {
            "type": "narration",
            "text": "돌파와 완성: 호권의 조언대로 ‘때린다는 생각조차 비우고 호흡만 남긴 상태’에서, 라피스가 닿지 않고 베어 내는 절권으로 철 허수아비를 양단했다. 아스란 역시 힘을 하나로 엮어 외피 너머의 안쪽으로 관통시키며 철 허수아비를 양단해 냈다."
          },
          {
            "type": "narration",
            "text": "호권은 마력이 제한되는 상황에 대비한 물리 공격기의 필요성을 강조하며 두 사람의 수련을 인정했다."
          },
          {
            "type": "heading",
            "text": "3. 뇌신 집무실 — 공명(쿄우메이)의 일체"
          },
          {
            "type": "narration",
            "text": "한 달간의 동고동락 끝에 육체 훈련과 렌(鍊) 술식 습득을 마친 두 사람은 집무실에서 쿠지야와 재회했다."
          },
          {
            "type": "narration",
            "text": "쿠지야는 명왕의 언급을 들어 최소 10년이 걸릴 아천세계와 공명(共鳴)의 본질을 짚어 주었다: ‘공격 · 체력 · 민첩’ 세 가지를 하나의 중심에 두고 단결하는 것."
          },
          {
            "type": "narration",
            "text": "라피스의 심부가 찬란한 황금빛 파동으로 물들며 먼저 공명을 깨우쳤고, 뒤이어 아스란 또한 전신의 거친 진동과 함께 세 기운이 맞물리며 공명의 일체에 도달했다."
          },
          {
            "type": "heading",
            "text": "4. 아천세계의 이치와 백뢰(白雷) 전수"
          },
          {
            "type": "narration",
            "text": "쿠지야는 아천세계가 ‘삼천을 가슴에 품고 자신만의 아공간을 만드는 것’이며, 신수는 그 세계 안에서만 발동하는 궁기임을 설명했다."
          },
          {
            "type": "narration",
            "text": "공명을 심화시키며 깨달을 청뢰(푸른 낙뢰)와 번뢰(흐르는 낙뢰)를 소개한 뒤, 마지막으로 백뢰(白雷)를 전수했다. (※ 주의: 아군 전체에게 쓰면 방출량이 커져 다치므로 반드시 자신에게만 사용할 것.)"
          },
          {
            "type": "narration",
            "text": "두 사람의 전신을 순백의 전류(백뢰)가 휘감은 순간, 쿠지야의 윤곽이 아스라히 옅어지며 마지막 당부를 남겼다."
          },
          {
            "type": "dialogue",
            "text": "“……그…… 침식룡의 둥지에서…… 정말…… 거대해졌어……. 30레벨을 찍고선 나를 찾아오구마이…… 그때 보자구마…….”"
          },
          {
            "type": "heading",
            "text": "현재 상태 및 핵심 정산"
          },
          {
            "type": "result",
            "text": "달성 경지: 공명(共鳴 / 쿄우메이) 각성 (라피스 · 아스란)"
          },
          {
            "type": "result",
            "text": "습득/전수 술식: 렌(鍊) 술식, 마력 배제 물리 타격(양단), 백뢰(白雷) (청뢰 · 번뢰는 추후 공명 심화 시 습득)"
          },
          {
            "type": "result",
            "text": "다음 목표: 30레벨 달성 후 뇌신 쿠지야 아쿠사베 재방문 / 침식룡의 둥지 단서 확인."
          }
        ]
      },
      {
        "id": "crescent-shugen-riddle",
        "category": "crescent-company",
        "chapter": "여담",
        "session": "슈겐의 수수께끼",
        "date": "여신력 1788년 3월 4일 저녁",
        "participants": [
          "라피스",
          "얄타퀴드",
          "필립스"
        ],
        "cast": [
          "경계의 수리 × 3",
          "길잡이 딱정벌레",
          "마족 소녀 겔 사이퍼"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 무대: 적명 · 마국 경계 외곽(빛바랜 노을의 경계선) → 서쪽 능선 → 사막 한가운데 붉은 슈겐문(포털) → 포털 내부(40피트 밀실)"
          },
          {
            "type": "heading",
            "text": "1. 빛바랜 노을의 경계선과 경계의 수리"
          },
          {
            "type": "narration",
            "text": "차원이 아스라히 흩어지고 조커와의 대화가 귓가에 옅은 잔향으로 멀어지던 끝에, 얄타퀴드, 라피스, 필립스 세 사람은 노을이 빛바랜 쓸쓸한 경계선 위에서 깨어났다. 북쪽으로 불과 100피트 앞에 거대한 마국(魔國)의 경계가 장벽처럼 웅크리고 있었다."
          },
          {
            "type": "narration",
            "text": "얄타퀴드는 “그럼, 서쪽 방향부터 가도록 하지.”라는 말과 함께 서쪽으로 발걸음을 옮겼으나, 곧 머리 위로 급강하한 경계의 수리 세 마리의 기습을 받았다. 이에 얄타퀴드가 나서며 시범을 보였다."
          },
          {
            "type": "dialogue",
            "text": "\"새로이 시범을 보이도록 하마.\""
          },
          {
            "type": "dialogue",
            "text": "\"영구적인 소모가 아니라, 불안정할 터이지만…… 잘될 터이지.\""
          },
          {
            "type": "narration",
            "text": "혈류창조를 응용해 등 뒤에 여덟 개의 혈못(창)을 소환·조정하여 쏘아 낸 일격에 경계의 수리 두 마리가 단숨에 추락해 털썩 주저앉았다. 이어 얄타퀴드가 자신의 《렌(練)》을 개방해 거대한 홀로마틱을 등단시키자, 압도당한 마지막 수리 한 마리 역시 겁을 먹고 허공에서 크게 물러섰다."
          },
          {
            "type": "heading",
            "text": "2. 지식의 파편과 쇠똥구리의 인도"
          },
          {
            "type": "narration",
            "text": "전열을 가다듬은 얄타퀴드는 박스에서 나온 지식의 파편을 들어 올렸고, 표면에 새겨진 '붕대를 감은 꼬마 신'의 문양을 확인했다. 일행이 데블다이스의 정확한 위치와 안내를 청하자, 파편이 공명하며 단 한 줄의 답을 띄웠다."
          },
          {
            "type": "dialogue",
            "text": "[ 붉은 슈겐의 포털 내부, 게로가 소지 중 ]"
          },
          {
            "type": "narration",
            "text": "그와 동시에 공중에 쇠똥구리(딱정벌레) 한 마리가 피어올랐다. 본능적으로 길잡이임을 깨달은 일행이 “따라갑시다!”라며 뒤를 밟자, 딱정벌레는 마국 경계 너머 광활한 사막 한가운데 우뚝 선 붉은 슈겐문(포털) 앞으로 세 사람을 인도했다."
          },
          {
            "type": "heading",
            "text": "3. 슈겐의 수수께끼와 보랏빛 개방"
          },
          {
            "type": "narration",
            "text": "얄타퀴드가 먼저 “답은 악마로 하자.”고 선언했으나, 열린 문틈의 붉은 룬 문자들이 꿈틀거리며 기이한 룬음(音)이 사막을 울렸다."
          },
          {
            "type": "dialogue",
            "text": "[ 무엇을 가지러 이곳까지 온 게냐…… 수수께끼를 맞히면 들여보내 주도록 하지. ]"
          },
          {
            "type": "dialogue",
            "text": "[ 나는 누구일까? ]"
          },
          {
            "type": "narration",
            "text": "얄타퀴드가 “흐음, 어려워 보이는군.”이라며 고심했다."
          },
          {
            "type": "narration",
            "text": "귀인. 슈겐. 악의 세력? 삼천세계! 등등 다양한 답이 나온다."
          },
          {
            "type": "narration",
            "text": "그중 필립스가 육갑 악마라는 답을 내놓는다."
          },
          {
            "type": "narration",
            "text": "답에 근접한 사이, 라피스가 낮고 또렷하게 “악마”라고 정답을 맞혔다. 그러자 굳게 닫혀 있던 슈겐문이 짙고 불길한 보랏빛으로 강하게 맥동하며 안쪽의 통로를 열었다."
          },
          {
            "type": "heading",
            "text": "4. 포털 내부의 대치 — 겔 사이퍼와 좌표 전송 실패"
          },
          {
            "type": "narration",
            "text": "보랏빛 안개가 감도는 포털 내부로 들어선 일행 앞에는, 연두색 머리에 검은 망토를 두른 마족 소녀 겔 사이퍼가 서 있었다."
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "\"뭐하러 온 거여?\""
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "\"역시…… 불가능해, 꺼져……. 이걸 가져 봤자 세계선만 들쑤시고 자멸하게 되겠지. 그래서 내가 지키고 있는 거야……. 고대신님의 유물을 너희 귀인들에게서…… 이 유물을 사용할 수 있는 건 귀인뿐이거든……. 이걸 탐내는 녀석도 그렇고…….\""
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "\"만라의 연이건 신뢰건…… 금지야, 금지! 만라님께서 직접 금지하신 거야. 귀인이 이걸 사용하는 건. 백날 떠들어도 불가능해!!!!\""
          },
          {
            "type": "narration",
            "text": "그 완강한 거부 속에서 라피스는 시선이 끌린 틈을 타, [좌표 전송](차원 이동형 스킬 · 대상 최대 2명: 라피스, 데블다이스)을 발동해 유물을 훔쳐 달아나려 시도했다. 그러나 허공을 가른 손끝에 잡힌 것은 아무것도 없었다."
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "\"하! 방금 뭐 하려던 거야, 도둑질? 것도 내 품에서 데블다이스를 훔쳐서 도망치려고? 꿈 깨, 귀인! 내가 바보인 줄 알아? 그런 위험천만한 고대신의 유물을 이 몸에 직접 지니고 다닐 리가 없잖아!\""
          },
          {
            "type": "heading",
            "text": "5. 텅 빈 40피트 밀실, 그리고 사라진 라피스와 겔"
          },
          {
            "type": "narration",
            "text": "이후 일행은 어두운 공간 내부를 샅샅이 뒤졌으나, 그곳은 가로세로 40피트짜리 작은 공간에 불과했고 건축물도, 숨겨진 유물도 없이 완전히 텅 비어 있었다. 겔 사이퍼는 일행이 공간을 뒤지든 말든 일절 신경 쓰지 않았다."
          },
          {
            "type": "narration",
            "text": "그리고 마침내—라피스가 겔 사이퍼를 데리고 포털 바깥으로 강제 소환되듯 사라져 버렸고, 포털 내부에 남겨진 얄타퀴드와 필립스를 감싸던 기류 역시 모래처럼 흩어지며 점점 아득하게 흐려져 갔다."
          },
          {
            "type": "heading",
            "text": "결과 및 다음 과제 요약"
          },
          {
            "type": "narration",
            "text": "지식의 파편('붕대를 감은 꼬마 신' 문양)을 통해 데블다이스의 소재가 '붉은 슈겐의 포털 내부, 게로 소지 중'으로 안내되었으나, 실제 포털 내부의 소녀는 겔 사이퍼였으며 유물을 직접 지니고 있지 않았음."
          },
          {
            "type": "narration",
            "text": "데블다이스는 고대신 만라가 귀인의 사용을 직접 금지한 유물이며, 이를 탐내는 또 다른 귀인이 존재함."
          },
          {
            "type": "narration",
            "text": "얄타퀴드: 혈류창조 응용(8개의 혈못) 시범 성공, 《렌》 개방을 통한 거대한 홀로마틱 등단."
          },
          {
            "type": "narration",
            "text": "파티 분리: 라피스가 겔 사이퍼를 대동하여 포털 외부로 소환·이탈함."
          },
          {
            "type": "narration",
            "text": "잔류 인원: 얄타퀴드, 필립스 (기류가 아득해지며 다른 공간으로 전이되는 중)."
          }
        ]
      },
      {
        "id": "crescent-cloak-thief",
        "category": "crescent-company",
        "chapter": "여담",
        "session": "망토 도둑",
        "participants": [
          "라피스",
          "얄타퀴드 (얄)",
          "조커"
        ],
        "cast": [
          "겔 사이퍼 (연두색 머리 · 검은 망토의 마족 소녀)"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "주요 장소 — 그라니칸 사막, 붉은 슈겐문 포털 내부"
          },
          {
            "type": "heading",
            "text": "슈겐 앞 — 조커와의 조우 & 두 번째 수수께끼"
          },
          {
            "type": "narration",
            "text": "그라니칸 사막의 슈겐문 앞에서 라피스가 합류했다."
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“일을 처리하느라 조금 늦었습니다.”"
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "“괜찮습니다… 음 이곳은 그라니칸이군요. 저 문이… 슈겐이라는 것일까요?”"
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "“먼저 말씀드리자면 저는…… 음… 데블다이스를 찾는 걸 도와드릴 순 없습니다.”"
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "“데블다이스는 만라의 장난에 불과합니다. 그것은 가장 효과적으로 귀인을 혼멸시키는 도구이기 때문입니다.”"
          },
          {
            "type": "narration",
            "text": "다시 룬음이 울리며 “나는 누구일까?”라는 바다거북 수프 수수께끼가 출제됐다. 신격 여부를 묻는 질문이 대기 중이었다. 만라와 오펠은 일행이 이미 만났으므로 제외됐고, 코사키는 육갑악마에 속해 제외됐다."
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "“하, 어려운 문제네요… 이거”"
          },
          {
            "type": "narration",
            "text": "라피스가 정답이 데블 다이스임을 간파하고 들어선다."
          },
          {
            "type": "heading",
            "text": "1. 다시 마주한 수호자"
          },
          {
            "type": "narration",
            "text": "두 사람이 개척왕의 위엄을 두르고 다시 모습을 드러내자, 겔 사이퍼는 미간을 잔뜩 구기며 혀를 찼다."
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“하, 또 온 거야? 지긋지긋한 녀석들!”"
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“너. 다이스의 현신화 인거지?”"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "“...”"
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“말했잖아, 내가 몸에 지니고 있지도 않다고! 만라님께서 직접 금지하신 걸 자꾸 기어들어 와서 들쑤시려는 거야? 대체 얼마나 질겨야 성이 차는 건데!”"
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“그럼 어딨는데. 비켜봐.”"
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“그래 데블다이스는 악마 그 자체지.. 그것을 소유하게 되는 것 만으로.. 악마와 계약하게 된 셈이니깐.... 귀인여. 네놈 손아귀에 신의 권능이 잡힌다고 생각해봐”"
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“미안하지만. 다이스가 정말 필요해. 손을 대고 싶지 않지만 이러면 어쩔 수 없어.”"
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“며칠이나 버틸 수 있을거라 생각해?···”"
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“무거운 운명을 짊어지고 사는 건 익숙해. 다이스 따위. 그저 욕망 덩어리일 뿐이야”"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "“...흐음...”"
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“주고싶어도 줄 수 있는 권한이 나한테 없다고!!!”"
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“나한테 오지말고 귀인이라면 고대신 만라님을 직접뵙고 달라고 간청해봐!!! 그게 빠르겠다!”"
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“그니까 그게 어딨는지 어떻게 얻는지 말해봐 그럼. 마지막이야 겔 사이퍼”"
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“큿흠...모른다고......! 꺼지라고 제발!!”"
          },
          {
            "type": "heading",
            "text": "2. 결박과 위협 — 안와에 닿은 손길"
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“그렇구나. 알았어 대화는 끝이야. 이정도면 정말 기회를 많이 준 거야.”"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "“죽이라는건가.”"
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“하고 싶은대로 하시죠.”"
          },
          {
            "type": "narration",
            "text": "겔 사이퍼는 저항하지 않고 순순히 묶인 채 이를 갈았다."
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“하고싶은 대로 해봐. 조금이라도 나에게 위해를 가하는 순간. 사술이 발동될거니깐”"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "“아아 그래, 마침 안구가 부족하였었지.”"
          },
          {
            "type": "narration",
            "text": "얄타퀴드는 겔의 오른쪽 안와에 오른손을 가져다 댔다."
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“뭐하는 거야?!!”"
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“다이스를 안 주면 어떻게 될지는 상상하는 대로겠지.”"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "“아닐지도.”"
          },
          {
            "type": "narration",
            "text": "겁에 질린 겔 사이퍼의 눈에 눈물이 고였다."
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“기회는 지금이야. 못 본척 떨어뜨려.”"
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“으윽····”"
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“우린 주워갈게 그럼”"
          },
          {
            "type": "narration",
            "text": "손이 안와에 닿지 않자 겔은 눈을 끔뻑이며 숨을 골랐다."
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“음·····”"
          },
          {
            "type": "heading",
            "text": "3. 룬의 침묵과 벗겨진 망토"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "“···아 하나 묻지. 정말로 그대가 데블 다이스를 소지중인가?”"
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“이게 시험이라면 따라줘야지.”"
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“없다고 몇번 말해!”"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "“그럼 위치를 아는가?”"
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“그런데 왜 여길 지키고 있지? 저 룬은?”"
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“몰라! 만라님이 아시겠지. 나는 만라인의 명을 따라 여기서 그 다이스를 지키고 있는 거 뿐이야”"
          },
          {
            "type": "narration",
            "text": "라피스가 직접 룬에 손을 대 보았으나 아무 반응이 없었다."
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“먼저 시작한거다..?”"
          },
          {
            "type": "narration",
            "text": "이어진 소동 속에서 라피스가 겔 사이퍼의 망토를 벗기자 그녀가 비명을 질렀다."
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“이 변태같은 녀석이 !!”"
          },
          {
            "type": "narration",
            "text": "얄타퀴드는 말없이 라피스를 경멸 섞인 눈빛으로 바라보았다. 라피스는 망토를 겔 사이퍼에게 돌려주었다."
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“할 건 해야겠지 그럼.”"
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“......💢”"
          },
          {
            "type": "narration",
            "text": "겔 사이퍼는 분노를 삼키며 망토를 받아 다시 목에 걸었다."
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "“잠깐. 망토 가운데 장식을 줘.”"
          },
          {
            "type": "heading",
            "text": "4. 사술의 폭주와 전투 개시"
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“싫어 꺼져!”"
          },
          {
            "type": "dialogue",
            "speaker": "gel-cipher",
            "text": "“死ね”"
          },
          {
            "type": "narration",
            "text": "겔 사이퍼는 이번엔 라피스와 얄타퀴드에게 동시에 사술을 걸었다. 두 사람은 산화했다."
          }
        ]
      },
      {
        "id": "crescent-red-eye-transplant",
        "category": "crescent-company",
        "chapter": "여담",
        "session": "적안 이식수술",
        "date": "여신력 1788년 3월 7일 오후",
        "participants": [
          "하트",
          "블뢰사르",
          "얄(얄타퀴드)",
          "한때 염왕이라 불렸던 사내(디컴벨 벤 아스란)"
        ],
        "cast": [],
        "lines": [
          {
            "type": "narration",
            "text": "장소: 장의사 지하 수술방"
          },
          {
            "type": "heading",
            "text": "1. 하트의 등장과 대면"
          },
          {
            "type": "narration",
            "text": "오리박스를 둘러쓰고 정장에 핏자국이 묻은 채 하트가 수술방 안으로 들어왔다."
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"아, 블뢰사르군 잘했습니다. 새로운 사신 사도들을 모셔온 건 가요?\""
          },
          {
            "type": "narration",
            "text": "그는 가장 가까운 탁자에 앉아 탁자 위에 놓인 이쿼시스 하나를 물었다."
          },
          {
            "type": "dialogue",
            "speaker": "oracle-bloesar",
            "text": "\"확답하기에는 무리가 있습니다. 하트님.\""
          },
          {
            "type": "narration",
            "text": "하트는 탁자 위에 놓인 격자신문을 펼쳐 읽어 내렸다."
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"한쪽은 엘루나스를 구한 영웅, 다른 쪽은 그란디스를 구한 왕자 맞지요?\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"... 디컴벨 벤 아스란... 우린 구면이었을까요? 오래전 일이라 가물가물하네요.\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"예. 맞습니다.\" (정중하게 하트의 질문에 답한다.)"
          },
          {
            "type": "dialogue",
            "speaker": "aslan-log",
            "text": "\"저를 처음 보는 것처럼 말씀하시는군요. 시간이 그렇게 오래 지났나요?\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\".... 이마에 새겨진 그 붉은 벼락 문양도 세월이 지나 많이 흐려졌군요.\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"뇌왕을 다시 만났다면 그 인장을 다시 찍어냈으면 좋았을 터입니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"..... 쓰읍... 후우\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"안구이식이 목적이죠?\""
          },
          {
            "type": "dialogue",
            "speaker": "aslan-log",
            "text": "\"맞습니다.\" (각룡적안을 꺼내 유리병에 눈알을 조심히 넣는다.)"
          },
          {
            "type": "narration",
            "text": "하트는 유리병에 담긴 눈알을 이리저리 살펴보다가 이내 다시 탁자에 올려두고, 읽고 있던 격자신문을 펼쳤다. 그리고 피고 있던 이쿼시스를 담뱃재에 털고 새로 한 개비를 문 뒤, 일행에게도 양재갑을 겨눠 보였다."
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"쓰읍 후우..... 좋습니다.. 천천히 말해보시죠. 제루만... 아 그리고 적안이라... 어울리네요?\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"이쿼시스 피시는 분 계십니까?\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-bloesar",
            "text": "\"...끊었습니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "aslan-log",
            "text": "\"저는 비흡연자입니다.\""
          },
          {
            "type": "heading",
            "text": "2. 수술 준비와 각룡적안 이식"
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"제루만군... 음 그대의 .... 상태를 볼때는 ... 그래도 .... 혈제급 스킬 하나정도는 전수해드릴 수 있을 거 같긴하네요 ··· 뭐 따로 원하는 방면의 스킬이 있으신 겁니까?\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"그럼 일단 수술부터 시작해볼까요?\""
          },
          {
            "type": "narration",
            "text": "그는 가볍게 하얀 장갑을 낀 손으로 양제 소파 먼지를 털어냈다."
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"여기 누우면 됩니다. 아스란\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "(귓속말) \"아무 통증도 없을거야 그러니깐 긴장 풀어\""
          },
          {
            "type": "dialogue",
            "speaker": "aslan-log",
            "text": "\"저는 각룡적안의 잠재력을 끌어올리기 위해 두 명을 데려온 건데... 혼자 집도하십니까?\" (하트가 가리킨 곳에 눕는다.)"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"흐음...\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"아하 뭐 그래요. 그럼 수술을 집도할 동안 제 등을 손으로 대고 계세요 두분\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"미약하게 렌을 흘려주시면 됩니다.\""
          },
          {
            "type": "narration",
            "text": "하트는 품에서 손수건을 꺼내 서서히 식칼을 닦았다."
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"알겠습니다.\" (하트의 등에 손을 올리고, 렌을 흘려넣는다.)"
          },
          {
            "type": "dialogue",
            "speaker": "oracle-bloesar",
            "text": "\"알겠습니다. 하트님.\" (그의 등에 손을 대며)"
          },
          {
            "type": "combat",
            "text": "[렌 굴림] 얄님이 주사위를 던졌습니다. (1~33)"
          },
          {
            "type": "narration",
            "text": "수술이 끝나고 하트는 기존 염왕의 좌안을 유리병에 잘 넣어 블뢰사르에게 넘겼다."
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"성공이군요 다행입니다.\""
          },
          {
            "type": "narration",
            "text": "어떠한 거부 반응도, 찢어질 듯한 격통도, 핏줄을 타고 역류하는 부작용도 없었다. 이식된 각룡의 적안(赤眼)은 마치 본래부터 아스란의 것이었던 것처럼 안와에 완벽하게 접합되어, 서늘하고도 선명한 빛을 머금은 채 조용히 자리를 잡았다."
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"아 그리고 까먹었네 ··· 사신의 신탁 수용을 먼저 받아야 했는데 ··.\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-bloesar",
            "text": "\"구 염왕의 좌안은 제가 잘 양도 받았습니다.\" (소지품에 넣으며)"
          },
          {
            "type": "dialogue",
            "speaker": "aslan-log",
            "text": "\"아쉽게도 개화는 안 됐군요.\""
          },
          {
            "type": "heading",
            "text": "3. 사신 신탁 수용과 제안"
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"아스란 각룡의 적안도 잘 접합된 김에 모든 가호를 내려두고 , 사신 신탁을 수용하시겠습니까?... 보상으로 제가 소지한 장비중에 하나를 선물로 드리죠\""
          },
          {
            "type": "dialogue",
            "speaker": "aslan-log",
            "text": "\"물론 수용하겠습니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"그리고 좋아요 제루만군.. 그대도 모든 가호를 내려두고 사신신탁을 수용한다면.. 혈제급. 죽음계통의 혈계를 전수해드리죠\""
          },
          {
            "type": "dialogue",
            "speaker": "aslan-log",
            "text": "\"모든 가호를 내려두고요?\""
          },
          {
            "type": "combat",
            "text": "[투표] 모든 가호를 내려두고 사신신탁 — 수용: 1 / 얄타퀴드: 0 (얄님 투표 완료)"
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...모든 가호라...\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"그 소녀를 해치지 않고 데블다이스를 안전하게 확보할 방법을 알려드리죠 물론 혈제와 함께 말입니다. 마지막 제안입니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"하하하하하.... 역시\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...형제와 정복왕님께 큰 결례이나...\" / \"한 소녀를 죽이기엔.\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"그 정복왕은 그저 당신들을 장기말로 밖에 여기지 않아요 저의 한 배를 타게 되신걸 경하드리지요\""
          },
          {
            "type": "dialogue",
            "speaker": "oracle-bloesar",
            "text": "\"형제가 되신걸 환영합니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"제한 몸 희생해야겠지요.\" / \"정복왕의 분노를 받더라도... 나아가야할테니\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"아라라...정복왕과의 대담은 끝난 걸까요?\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"...죄를 짓는 기분이군요.\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"그래도 걱정하지 말아요, 사신 신탁과 함께라면 적어도 네임드는 당신을 죽이거나 혼멸할 수 없으니깐 안심하세요\""
          },
          {
            "type": "heading",
            "text": "4. 죽음의 혈계 전수 시험"
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"죽음의 혈계를 전수해드리겠습니다. 아주 간단합니다. 육면체 주사위 4번을 굴려 4를 한번이라도 등단시키면 됩니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"알겠습니다.\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\"만약 실패하신다면.. 아직 렌이나 공명그릇이 부족한겁니다.. 엘루나스에서 혈신까지 하셨으니.. 잠재성은 충분하다고 생각들어요\""
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"굴리도록하지요.\""
          },
          {
            "type": "combat",
            "text": "[주사위 판정 — 죽음의 혈계 전수 (1~6, 4회 중 '4' 1회 이상)]"
          },
          {
            "type": "combat",
            "text": "1차 시도: 3"
          },
          {
            "type": "combat",
            "text": "2차 시도: 1"
          },
          {
            "type": "narration",
            "text": "결국 실패."
          },
          {
            "type": "dialogue",
            "speaker": "yaldabaoth",
            "text": "\"제가 부족하니, 더욱 정진할수밖에.\""
          },
          {
            "type": "dialogue",
            "speaker": "undertaker-heart",
            "text": "\" 🫀 레벨 30이 되면 다시 저를 찾아오십시오.. 그땐 혈신을 전수해드리죠 · · ·. \""
          }
        ]
      },
      {
        "id": "crescent-lapis-final-moments",
        "category": "crescent-company",
        "chapter": "여담",
        "session": "라피스의 최후",
        "date": "여신력 1788년 3월 8일경",
        "participants": [
          "라피스 아퀼라"
        ],
        "cast": [
          "조커"
        ],
        "lines": [
          {
            "type": "narration",
            "text": "어둠과 차가운 정적이 내려앉은 공간, 현실과 허구 사이의 얇은 경계 위로 보이지 않는 주사위의 파동이 아스라이 흩어진다."
          },
          {
            "type": "narration",
            "text": "조커는 한쪽 입꼬리를 느릿하게 끌어올린 채, 손끝으로 허공을 톡 튕기며 나른하면서도 오만한 어조로 말을 꺼냈다."
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"오펠은 안 된다니깐. 소악마가 이 큰 기류를 어찌 감당하겠어요? 나니깐 감당하는 것이죠.\""
          },
          {
            "type": "narration",
            "text": "그의 눈동자가 차갑게 가라앉으며, 맞은편에 선 용기사 라피스를 꿰뚫어 보듯 응시했다."
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"혹시라도 데블다이스로 나를 죽일 작정이라면 관두는 게 좋을 것이에요. 내가 없어진다면…… 귀인들은 진행의 행복을 잃게 되요. 귀인들의 행복을 져버리지 마시죠? 아퀼라군....\""
          },
          {
            "type": "narration",
            "text": "잠시 숨 막히는 침묵이 두 사람 사이를 가로질렀다. 라피스는 흔들리지 않는 눈빛으로 조커를 똑바로 마주 보며, 오랫동안 억눌러 왔던 물음을 나직이 던졌다."
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "\"묻고 싶은 게 있어. 조커는 라피스를 뭐라고 생각하지?\""
          },
          {
            "type": "narration",
            "text": "조커의 표정이 미동도 하지 않자, 라피스는 한 걸음도 물러서지 않고 말을 이었다."
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "\"그리고 조커는 귀인을 뭐라고 생각하지? 한 번이라도 진심이 듣고 싶다, 나는. 오펠이 전달 안 해주던가. 오펠은 내 밤이야. 괴롭히는 짓은 그만해 줘. 이건 우리 둘의 이야기잖아.\""
          },
          {
            "type": "narration",
            "text": "그 묵직한 호소에 조커는 잠시 눈을 감았다가 뜨더니, 뜻밖에도 조롱기 없는 담담한 목소리로 답을 내놓았다."
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"라피스는 꿋꿋한 의지를 가진 용기사이자 귀인 중 가장 용감한 자이지요. 귀인들은 우리의 삼천을 지키고 어둠 속에서 구원할 존재이자 자유의지를 가진 유일한 존재입니다.\""
          },
          {
            "type": "narration",
            "text": "그러나 그 고결한 찬사 끝에 붙은 조커의 다음 말은 서늘한 칼날처럼 날아와 박혔다."
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"제가 오펠을 괴롭히게 만드는 건 당신 때문입니다. 오펠을 마스터에서 해방하고 여정에 합류하세요. 그럼 오펠은 안전할 겁니다.\""
          },
          {
            "type": "narration",
            "text": "조커의 목소리가 한층 더 낮아지며, 방금 전까지의 온기가 거짓말처럼 사라졌다."
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"……라피스 아퀼라.\""
          },
          {
            "type": "narration",
            "text": "조커가 허공에 손을 긋자, 기록—라피스가 베아트리체(Beatrice)에게 남긴 \"조커의 규칙 따위, 알 거 없죠.\", \"불안하면 그냥 듣고만 있어도 됩니다.\"라는 은밀한 대화의 잔상이 차가운 거울처럼 허공에 떠올랐다."
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"플레이어 간 개인 채팅 하는 순간, 저의 권능으로 혼멸시킨다고 했을 텐데. 왜 그러신 건가요.\""
          },
          {
            "type": "narration",
            "text": "무거운 정적이 다시 흐르고, 조커는 실망과 노기가 뒤섞인 눈빛으로 라피스를 내려다보았다."
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"……. 변명도 하지 않겠단 것인가.\""
          },
          {
            "type": "narration",
            "text": "라피스의 입에서 \"왜 그랬냐고요.\"라는 짧은 반문이 흘러나왔을 때, 조커의 인내심은 마침내 바닥을 드러냈다."
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"엘루나스 트리아님을 봐서라도…… 봐주고 싶었는데 규칙을 어기면…… 그리고 규칙을 어긴 걸 알고도 했단 것은 저에 대한 도전으로 간주하죠. 잘 가세요, 라피스 아퀼라군.\""
          },
          {
            "type": "narration",
            "text": "살의가 담긴 선고가 떨어지는 순간에도, 라피스는 \"제가 하고 있는 모든 일은……\"이라며 입을 열려 했지만 조커는 그의 말을 거칠게 잘라 내며 냉소를 터뜨렸다."
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\" 끌끌끌....그대는 절대 날 죽일 수 없을 것입니다.... 한낱 귀인 하나가 감히 육갑악마 지위에 도전장인건가요……. 참 상스러운 녀석이군요...…… 아퀼라의 영웅은 다른 이름으로 바뀔 것입니다....\""
          },
          {
            "type": "narration",
            "text": "하지만 멸망의 문턱 앞에서도 용기사의 눈빛은 꺾이지 않았다. 라피스는 서늘한 미소를 머금은 채 담담하게 받아쳤다."
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "\"뭐. 내 죽음으로 협력할 사람 안 할 사람 잘 고르겠지.\""
          },
          {
            "type": "narration",
            "text": "짧은 침묵—조커가 말없이 \"…….\" 하고 입을 다문 사이, 라피스의 육신이 서서히 빛가루로 흩어지며 소멸의 경계로 빨려 들어가기 시작했다. 사라져 가는 그 마지막 순간까지, 라피스의 목소리는 선명하고도 강인하게 허공을 울렸다."
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "\"엘루나스에서 지켜본다, 나는. 난 공허의 계승자. 내 육신을 지워도 의지는 지워지지 않아, 조커.\""
          },
          {
            "type": "narration",
            "text": "육신이 완전히 소멸한 자리. 잠시 정적을 지키던 조커는 이내 흥미롭다는 듯 낮고 기묘한 웃음소리를 흘렸다."
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"후후후. 엘루나스는 식어버린 땅에 불과하죠. 이곳만은 열어두지. 그래도 명색이 엘루나스를 구한 것은 사실이니, 그 레거시는 인정해드리도록 할게요.\""
          },
          {
            "type": "narration",
            "text": "아득한 허공 너머에서 들려오는 라피스의 마지막 목소리에, 기묘한 여운이 남았다."
          },
          {
            "type": "dialogue",
            "speaker": "lapis-log",
            "text": "\"영웅에 대한 예우인가? 악마에게 받는 대접은 꽤 신선하네.\""
          },
          {
            "type": "narration",
            "text": "어둠 속에 홀로 남은 조커의 나직한 웃음소리만이 공간의 잔향처럼 길게 번져 나갔다."
          },
          {
            "type": "dialogue",
            "speaker": "joker",
            "text": "\"후후후.\""
          }
        ]
      }
    ]
  };
}
