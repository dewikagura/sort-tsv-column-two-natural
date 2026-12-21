// TSV sort by second field, numeric-aware.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'fs';

const file = readdirSync('/input')[0];
const rows = readFileSync('/input/' + file, 'utf8').split('\n');
if (rows.at(-1) === '') rows.pop();

const key = (row: string) => row.split('\t')[1] ?? '';
const digit = (c: string) => c >= '0' && c <= '9';

function compare(x: string, y: string): number {
  const a = key(x), b = key(y);
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (digit(a[i]) && digit(b[j])) {
      const s = i, t = j;
      while (i < a.length && digit(a[i])) i++;
      while (j < b.length && digit(b[j])) j++;
      const u = a.slice(s, i).replace(/^0+/, '');
      const v = b.slice(t, j).replace(/^0+/, '');
      if (u.length !== v.length) return u.length - v.length;
      if (u !== v) return u < v ? -1 : 1;
    } else {
      if (a[i] !== b[j]) return a[i] < b[j] ? -1 : 1;
      i++; j++;
    }
  }
  return (a.length - i) - (b.length - j);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + file.replace(/\.in$/, '.out'),
  rows.sort(compare).map(r => r + '\n').join(''));
