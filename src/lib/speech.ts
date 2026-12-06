/**
 * Read aloud, with the browser's own speech synthesis.
 *
 * Nothing is sent to a third party: the voice is the one installed on the
 * visitor's device. This is for people who do not use a screen reader but
 * find listening easier than reading: dyslexia, low literacy, low vision,
 * fatigue, or a learning or cognitive disability. Screen-reader users should
 * keep their own reader; the player says so.
 *
 * The page is read one block at a time (headings, paragraphs, list items,
 * table cells, captions), and the block being read is outlined so a listener
 * can follow along.
 */

export type SpeechState = "idle" | "playing" | "paused";

const BLOCKS = "h1, h2, h3, h4, p, li, dt, dd, caption, figcaption, blockquote, th, td, summary";
const SKIP = "[aria-hidden='true'], [data-a11y-chrome], script, style, .sr-only, [hidden]";

let state: SpeechState = "idle";
let queue: HTMLElement[] = [];
let index = 0;
let rate = 1;
let current: HTMLElement | null = null;
/** Each utterance carries a token, so an old one ending after a skip or stop is ignored. */
let token = 0;
let saved = { outline: "", outlineOffset: "", background: "" };
const listeners = new Set<() => void>();

function emit(next: SpeechState) {
  state = next;
  listeners.forEach((listener) => listener());
}

export function speechSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export const getSpeechState = () => state;
export const getServerSpeechState = (): SpeechState => "idle";

export function subscribeSpeech(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function visible(element: HTMLElement) {
  if (element.closest(SKIP)) return false;
  if (!element.textContent?.trim()) return false;
  const rect = element.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

/** The readable blocks inside `root`, outermost duplicates removed. */
export function readableBlocks(root: ParentNode = document.querySelector("main") ?? document.body) {
  const all = Array.from(root.querySelectorAll<HTMLElement>(BLOCKS)).filter(visible);
  // A list item that holds a paragraph would otherwise be read twice.
  return all.filter((element) => !all.some((other) => other !== element && element.contains(other)));
}

function mark(element: HTMLElement | null) {
  if (current) {
    current.style.outline = saved.outline;
    current.style.outlineOffset = saved.outlineOffset;
    current.style.backgroundColor = saved.background;
  }
  current = element;
  if (!element) return;
  saved = {
    outline: element.style.outline,
    outlineOffset: element.style.outlineOffset,
    background: element.style.backgroundColor,
  };
  element.style.outline = "3px solid var(--focus)";
  element.style.outlineOffset = "4px";
  element.style.backgroundColor = "var(--reading-guide)";
  const rect = element.getBoundingClientRect();
  if (rect.top < 80 || rect.bottom > window.innerHeight - 120) {
    element.scrollIntoView({ block: "center", behavior: "auto" });
  }
}

function pickVoice(lang: string) {
  const voices = window.speechSynthesis.getVoices();
  const base = lang.split("-")[0];
  return voices.find((voice) => voice.lang === lang) ?? voices.find((voice) => voice.lang.startsWith(base)) ?? null;
}

function speakNext() {
  if (state !== "playing") return;
  const element = queue[index];
  if (!element) {
    stopSpeech();
    return;
  }
  mark(element);
  const mine = ++token;
  const text = (element.innerText || element.textContent || "").replace(/\s+/g, " ").trim();
  const utterance = new SpeechSynthesisUtterance(text);
  const lang = document.documentElement.lang || "en";
  utterance.lang = lang === "en" ? "en-GB" : lang;
  const voice = pickVoice(utterance.lang);
  if (voice) utterance.voice = voice;
  utterance.rate = rate;
  utterance.onend = () => {
    if (state !== "playing" || mine !== token) return;
    index += 1;
    speakNext();
  };
  utterance.onerror = (event) => {
    // "interrupted" and "canceled" are our own stop and skip.
    if (mine === token && event.error !== "interrupted" && event.error !== "canceled") stopSpeech();
  };
  window.speechSynthesis.speak(utterance);
}

/** Read from `start` (a block, or anything inside one) to the end of the page. */
export function speakFrom(start?: Element | null) {
  if (!speechSupported()) return;
  window.speechSynthesis.cancel();
  queue = readableBlocks();
  const from = start ? queue.findIndex((block) => block === start || block.contains(start) || start.contains(block)) : 0;
  index = Math.max(0, from);
  emit("playing");
  speakNext();
}

/** Read only the given blocks, e.g. one section of a report. */
export function speakBlocks(root: Element) {
  if (!speechSupported()) return;
  window.speechSynthesis.cancel();
  queue = readableBlocks(root);
  index = 0;
  emit("playing");
  speakNext();
}

export function pauseSpeech() {
  if (state !== "playing") return;
  window.speechSynthesis.pause();
  emit("paused");
}

export function resumeSpeech() {
  if (state !== "paused") return;
  window.speechSynthesis.resume();
  emit("playing");
}

export function stopSpeech() {
  token += 1;
  if (speechSupported()) window.speechSynthesis.cancel();
  mark(null);
  queue = [];
  index = 0;
  emit("idle");
}

/** Skip back or forward one block. */
export function skipSpeech(step: -1 | 1) {
  if (state === "idle") return;
  index = Math.min(Math.max(0, index + step), queue.length - 1);
  window.speechSynthesis.cancel();
  if (state === "paused") emit("playing");
  speakNext();
}

export function setSpeechRate(next: number) {
  rate = next;
}

export const getSpeechRate = () => rate;
