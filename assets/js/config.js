// ==========================================================
// config.js — 앱 전역 상수
// ==========================================================

export const STORAGE_KEY = 'crimson_trpg_v2';

/** 라우팅 가능한 화면 목록 (#/home, #/logs ...) */
export const VIEWS = ['home', 'logs', 'sheets', 'items', 'rules'];
export const DEFAULT_VIEW = 'home';

/** 장비 세트 12칸 */
export const EQUIP_SLOTS = [
  { key: 'helmet', label: '투구' },
  { key: 'armor', label: '갑옷' },
  { key: 'legs', label: '하의' },
  { key: 'boots', label: '신발' },
  { key: 'mainWeapon', label: '주무기' },
  { key: 'subWeapon', label: '보조무기' },
  { key: 'acc1', label: '장신구 1' },
  { key: 'acc2', label: '장신구 2' },
  { key: 'acc3', label: '장신구 3' },
  { key: 'wings', label: '날개' },
  { key: 'familiar', label: '사역마' },
  { key: 'stand', label: '스탠드' }
];

export const BASE_GRADES = ['일반', '희귀', '서사', '전설', '신화'];
export const GRADE_PREFIXES = ['준', '', '초'];

export const GRADE_COLORS = {
  '일반': '#9ca3af',
  '희귀': '#38bdf8',
  '서사': '#c084fc',
  '전설': '#fbbf24',
  '신화': '#fb7185'
};

export const STAT_KEYS = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
