import { createHash } from 'node:crypto';
import { createCharacter, createDefaultState } from '../assets/js/data/default-state.js';

export const archive = createDefaultState();
archive.characters.push(
  createCharacter({ id: 'beatrice', name: '베아트리체', role: '' }),
  createCharacter({ id: 'ragnis', name: '라그니스', role: '' })
);
export const scopeByLog = new Map(Object.entries({
  'chapter-0-act-0-tutorial': ['jubin', 'aslan', 'yaldabaoth', 'hermes'],
  'act-0-chapter-1-west-alley-ashes': ['bloesar', 'imis', 'clovis', 'jubin', 'yaldabaoth', 'aslan'],
  'act-0-chapter-3-blue-rose': ['imis', 'clovis', 'yaldabaoth', 'phillips-prio', 'jubin', 'aslan', 'bloesar', 'raphaela'],
  'act-1-chapter-0-road-to-karbin': ['clovis', 'imis', 'phillips-prio', 'lapis-aquila', 'jubin', 'aslan', 'yaldabaoth'],
  'act-1-chapter-1-empty-bone-throne': ['phillips-prio', 'yaldabaoth', 'aslan', 'raphaela'],
  'act-1-chapter-2-gandar-red-lightning': ['aslan', 'raphaela', 'imis', 'clovis', 'lapis-aquila', 'yaldabaoth'],
  'act-1-chapter-3-thunder-god-talk': ['aslan', 'raphaela', 'imis', 'lapis-aquila', 'yaldabaoth', 'jubin'],
  'aslan-library-voice': ['aslan'],
  'jubin-morning-walk': ['jubin', 'clovis', 'yaldabaoth'],
  'phillips-missing-star': ['phillips-prio'],
  'lapis-white-deer': ['lapis-aquila'],
  'karbin-ivory-tower': ['lapis-aquila', 'yaldabaoth'],
  'dreaming-one': ['imis', 'clovis', 'hermes'],
  'hermes-destruction-device-surgery': ['hermes'],
  'desert-creator-sand-castle': ['clovis', 'lapis-aquila'],
  'getsou-moonlight-under-white-mask': ['getsou'],
  'child-in-bathtub': ['bloesar', 'lapis-aquila'],
  'raphaela-star-in-white-wings': ['raphaela'],
  'dreaming-one-ii': ['lapis-aquila', 'aslan', 'imis']
}));

export const digest = code => createHash('sha256').update(code).digest('hex');

export function archiveFor(id) {
  if (id === 'gm') return archive;
  const character = archive.characters.find(character => character.id === id);
  if (!character) throw new Error('Unknown character');
  const possessions = new Set([
    ...character.inventory.map(item => item.name),
    ...Object.values(character.equipment).map(item => item.name)
  ]);
  return {
    activeCharId: id,
    characters: [character],
    logs: archive.logs.filter(log => scopeByLog.get(log.id)?.includes(id)),
    items: archive.items.filter(item => possessions.has(item.name)),
    rulesMemo: archive.rulesMemo
  };
}
