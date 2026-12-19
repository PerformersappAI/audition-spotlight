// Fits a meta description inside the limit without ever leaving a broken ending.
// Order of preference: the text as written, whole sentences, a whole clause,
// then whole words. It never appends "…".
export const DESC_MAX = 160;
export const DESC_MIN = 70;

const ABBREVIATIONS = /(?:\b(?:vs|etc|e\.g|i\.e|mr|mrs|ms|dr|st|no|inc|ltd|co|u\.s|u\.k)|\b[A-Z])$/i;
// Words that cannot end a description on their own.
const DANGLING = /(?:\s+(?:and|or|but|nor|so|the|a|an|of|to|for|with|without|in|on|at|by|from|into|as|that|which|who|whose|your|their|its|our|how|what|why|when|where|is|are|was|be|plus|than|then|vs\.?|&|—|–|-))+$/i;

function balanced(s: string): boolean {
  const count = (re: RegExp) => (s.match(re) || []).length;
  return (
    count(/\(/g) === count(/\)/g) &&
    count(/“/g) === count(/”/g) &&
    count(/"/g) % 2 === 0
  );
}

// Conjunctions left hanging when a list is cut between items.
const HANGING_CONJUNCTION = /(?:\s+(?:and|or|but|plus|&))+$/i;

function tidyEnd(s: string, words: RegExp = DANGLING): string {
  let out = s.trim();
  let prev = "";
  while (out !== prev) {
    prev = out;
    out = out.replace(/[\s,;:—–\-&(]+$/, "").replace(words, "");
  }
  return out;
}

const closed = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`);

export function fitDescription(raw: string, max: number = DESC_MAX): string {
  const text = (raw || "").replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;

  // 1. As many whole sentences as fit.
  let sentenceEnd = 0;
  for (const m of text.matchAll(/[.!?]["”’')]*(?=\s+["“‘(]?[A-Z0-9])/g)) {
    const end = (m.index ?? 0) + m[0].length;
    if (end > max) break;
    if (m[0][0] === "." && ABBREVIATIONS.test(text.slice(0, m.index))) continue;
    sentenceEnd = end;
  }
  if (sentenceEnd >= DESC_MIN) return text.slice(0, sentenceEnd);

  // 2. A whole clause. A dash, colon or semicolon closes a clause on its own; a comma
  //    only counts between the items of a list (at least two items already kept), so a
  //    sentence is never stopped after an opening phrase.
  let clause = "";
  let shortClause = "";
  let commasInSegment = 0;
  for (const m of text.slice(sentenceEnd).matchAll(/\s[—–]\s|[,;:]\s/g)) {
    const at = sentenceEnd + (m.index ?? 0);
    if (at > max - 1) break;
    const isComma = m[0][0] === ",";
    const candidate = tidyEnd(text.slice(0, at), HANGING_CONJUNCTION);
    const allowed = isComma ? commasInSegment >= 1 : true;
    if (allowed && candidate.length <= max - 1 && balanced(candidate)) {
      if (candidate.length >= DESC_MIN) clause = candidate;
      else if (!isComma && candidate.length >= 50) shortClause = candidate;
    }
    if (isComma) commasInSegment++;
    else commasInSegment = 0;
  }
  if (clause) return closed(clause);

  // 3. Shorter but whole: complete sentences, or the clause before a dash or colon.
  if (sentenceEnd >= 50) return text.slice(0, sentenceEnd);
  if (shortClause) return closed(shortClause);

  // 4. Whole words.
  const slice = text.slice(0, max - 1);
  return closed(tidyEnd(slice.slice(0, slice.lastIndexOf(" "))));
}
