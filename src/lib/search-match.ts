/**
 * Forgiving text matching, shared by the site search and the impact report's
 * own search. Plain module (no "use client") so server pages can use it too.
 */

/** Lower case, letters and digits only, single spaces. */
export const normalise = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Two neighbouring letters swapped, as in "langauge". */
function swapped(a: string, b: string) {
  if (a.length !== b.length) return false;
  const diff = [...a].flatMap((ch, i) => (ch === b[i] ? [] : [i]));
  return diff.length === 2 && diff[1] === diff[0] + 1 && a[diff[0]] === b[diff[1]] && a[diff[1]] === b[diff[0]];
}

/** Prefix match, or one typo (a wrong, missing, extra or swapped letter) on a word of five letters or more. */
export function near(a: string, b: string) {
  if (a === b || (a.length >= 3 && b.startsWith(a))) return true;
  if (a.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  if (swapped(a, b)) return true;
  let [i, j, edits] = [0, 0, 0];
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}
