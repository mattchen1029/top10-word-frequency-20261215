// Fastest Top-10 Word Frequency Sprint
// One pass over the raw bytes with a custom open-addressing hash table.
// Words are never materialised as strings while counting: each distinct
// word is remembered as (start, length) into the input buffer, hash hits
// are always confirmed by an exact byte comparison (so hash collisions,
// including engineered ones, can never merge two different words), and
// only the final ten words are decoded. Long words are hashed from a
// sample of their bytes plus their length -- the exact comparison, not
// the hash, decides equality -- and compared with native memcmp.
const { readFileSync, readdirSync, writeFileSync } = require('node:fs');

const inDir = process.argv[2] || '/input';
const outDir = process.argv[3] || '/output';
const name = readdirSync(inDir).find((f) => f.endsWith('.in'));
const buf = readFileSync(inDir + '/' + name);
const n = buf.length;

// Table sized from the input, grown (rehashing by stored hash) if the
// distinct-word count ever pushes the load past 70%.
let cap = 16384;
while (cap < 262144 && cap * 8 < n) cap <<= 1;
let mask = cap - 1;
let table = new Int32Array(cap); // slot -> distinct id + 1, 0 = empty
let dStart = new Int32Array(cap);
let dLen = new Int32Array(cap);
let dCount = new Int32Array(cap);
let dHash = new Int32Array(cap);
let distinct = 0;

let s = -1; // start of the current word, -1 between words
let h = 0; // running hash of the current word's first bytes
for (let i = 0; i <= n; i++) {
  const c = i < n ? buf[i] : 32;
  if (c >= 97 && c <= 122) {
    if (s < 0) { s = i; h = 5381; }
    if (i - s < 32) h = (Math.imul(h, 33) ^ c) | 0;
  } else if (s >= 0) {
    const len = i - s;
    if (len > 32) {
      for (let p = s + 32; p < i; p += 61) h = (Math.imul(h, 33) ^ buf[p]) | 0;
      h = (Math.imul(h, 33) ^ buf[i - 1]) | 0;
    }
    const hh = (h ^ len) | 0;
    let idx = (hh ^ (hh >>> 16)) & mask;
    for (;;) {
      const v = table[idx];
      if (v === 0) {
        const id = distinct++;
        dStart[id] = s; dLen[id] = len; dCount[id] = 1; dHash[id] = hh;
        table[idx] = id + 1;
        if (distinct > cap * 0.7) {
          const ncap = cap << 1, nmask = ncap - 1;
          const nt = new Int32Array(ncap);
          const ns = new Int32Array(ncap), nl = new Int32Array(ncap);
          const nc = new Int32Array(ncap), nh = new Int32Array(ncap);
          ns.set(dStart); nl.set(dLen); nc.set(dCount); nh.set(dHash);
          for (let id2 = 0; id2 < distinct; id2++) {
            let j = (nh[id2] ^ (nh[id2] >>> 16)) & nmask;
            while (nt[j] !== 0) j = (j + 1) & nmask;
            nt[j] = id2 + 1;
          }
          cap = ncap; mask = nmask; table = nt;
          dStart = ns; dLen = nl; dCount = nc; dHash = nh;
        }
        break;
      }
      const id = v - 1;
      if (dHash[id] === hh && dLen[id] === len) {
        const st = dStart[id];
        let eq = true;
        if (len <= 32) {
          for (let j = 0; j < len; j++) {
            if (buf[st + j] !== buf[s + j]) { eq = false; break; }
          }
        } else {
          eq = buf.compare(buf, s, i, st, st + len) === 0;
        }
        if (eq) { dCount[id]++; break; }
      }
      idx = (idx + 1) & mask;
    }
    s = -1;
  }
}

// Keep the best ten as we sweep the distinct words once: count descending,
// ties by ascending lexicographic (byte) order, a prefix word first.
// Tie-break detail: cmp() below compares the raw byte spans in place, so
// ordering never depends on hash values or on first-seen order; when one
// word is a strict prefix of the other, the shorter word sorts first
// (la - lb). The insertion sweep maintains `best` fully sorted, and the
// early skip only rejects a candidate that is strictly worse than the
// current tenth entry under that same (count, lexicographic) order --
// an equal-count word that sorts before tenth place still displaces it.
const cmp = (a, b) => {
  const sa = dStart[a], sb = dStart[b], la = dLen[a], lb = dLen[b];
  const m = la < lb ? la : lb;
  for (let j = 0; j < m; j++) {
    const d = buf[sa + j] - buf[sb + j];
    if (d !== 0) return d;
  }
  return la - lb;
};
const best = [];
for (let id = 0; id < distinct; id++) {
  const c = dCount[id];
  if (best.length === 10) {
    const l = best[9];
    if (c < dCount[l]) continue;
    if (c === dCount[l] && cmp(id, l) > 0) continue;
  }
  let i = best.length < 10 ? best.length : 9;
  while (i > 0) {
    const p = best[i - 1];
    if (c > dCount[p] || (c === dCount[p] && cmp(id, p) < 0)) {
      best[i] = p; i--;
    } else break;
  }
  best[i] = id;
}

let out = '';
for (const id of best) {
  out += buf.toString('latin1', dStart[id], dStart[id] + dLen[id]) +
    ' ' + dCount[id] + '\n';
}
writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', out);
