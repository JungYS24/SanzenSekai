import { randomBytes } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { archive, digest } from './access.js';

const directory = resolve(process.env.ARCHIVE_PRIVATE_DIR || '.archive-private');
const registry = resolve(directory, 'accounts.json');
const ids = ['gm', ...archive.characters.map(character => character.id)];
const requested = process.argv.slice(2);
const targets = requested.length ? requested : ids;
if (new Set(targets).size !== targets.length || targets.some(id => !ids.includes(id))) {
  throw new Error('Unknown or repeated account ID');
}

await mkdir(directory, { recursive: true, mode: 0o700 });
let accounts;
try {
  accounts = JSON.parse(await readFile(registry, 'utf8'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  accounts = {};
}
const codes = {};
for (const id of targets) {
  const code = randomBytes(18).toString('base64url');
  accounts[id] = digest(code);
  codes[id] = code;
}
const receipt = resolve(directory, 'issued-' + randomBytes(8).toString('hex') + '.json');
await writeFile(receipt, JSON.stringify(codes, null, 2) + '\n', { mode: 0o600, flag: 'wx' });
await writeFile(registry, JSON.stringify(accounts, null, 2) + '\n', { mode: 0o600 });
console.log('Codes saved to ' + receipt);
