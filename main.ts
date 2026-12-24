// Longest palindromic substring length per stdin line: Manacher O(n).
// ASCII lines run over raw bytes (fast path); a line with bytes above 127
// is decoded to code points so length counts characters, not bytes.
import { readFileSync } from 'node:fs';

const buf = readFileSync(0);
// Line ranges [start, end) split on LF; a trailing LF ends the last line
// rather than starting an extra empty one. CR of a CRLF pair is dropped.
const ranges = [];
let start = 0, maxLen = 0;
for (let i = 0; i <= buf.length; i++) {
  if (i === buf.length || buf[i] === 10) {
    if (i === buf.length && start === i) break;
    let end = i;
    if (end > start && buf[end - 1] === 13) end--;
    ranges.push(start, end);
    if (end - start > maxLen) maxLen = end - start;
    start = i + 1;
  }
}
const d = new Int32Array(maxLen);

// a: array-like of symbols, n: its length. Reuses the shared radii buffer.
function longest(a, n) {
  if (n < 2) return n;
  let best = 1, l = 0, r = -1;
  for (let i = 0; i < n; i++) { // odd radii
    let k = i > r ? 1 : Math.min(d[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && a[i - k] === a[i + k]) k++;
    d[i] = k--;
    if (i + k > r) { l = i - k; r = i + k; }
    if (2 * d[i] - 1 > best) best = 2 * d[i] - 1;
  }
  if (best === n) return n;
  l = 0; r = -1;
  for (let i = 0; i < n; i++) { // even radii
    let k = i > r ? 0 : Math.min(d[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && a[i - k - 1] === a[i + k]) k++;
    d[i] = k--;
    if (i + k > r) { l = i - k - 1; r = i + k; }
    if (2 * d[i] > best) best = 2 * d[i];
  }
  return best;
}

const out = [];
for (let i = 0; i < ranges.length; i += 2) {
  const s = ranges[i], e = ranges[i + 1];
  let ascii = true;
  for (let j = s; j < e; j++) if (buf[j] > 127) { ascii = false; break; }
  if (ascii) out.push(longest(buf.subarray(s, e), e - s));
  else {
    const cps = Array.from(buf.toString('utf8', s, e), (c) => c.codePointAt(0));
    out.push(longest(cps, cps.length));
  }
}
process.stdout.write(out.length ? out.join('\n') + '\n' : '');
