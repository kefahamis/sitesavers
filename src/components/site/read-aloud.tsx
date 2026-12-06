"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { Pause, Play, SkipBack, SkipForward, Square, X } from "lucide-react";

import { getPrefs, getServerPrefs, setPrefs, subscribePrefs } from "@/lib/a11y-prefs";
import {
  getServerSpeechState,
  getSpeechState,
  pauseSpeech,
  resumeSpeech,
  setSpeechRate,
  skipSpeech,
  speakFrom,
  speechSupported,
  stopSpeech,
  subscribeSpeech,
} from "@/lib/speech";
import { useLocale } from "./locale-provider";

const RATES = [0.75, 1, 1.25, 1.5];

/** Clicks on these start nothing: they already do something of their own. */
const INTERACTIVE = "a, button, input, select, textarea, label, summary, [role='button'], [role='tab'], [contenteditable]";

/**
 * The read-aloud player, shown while the "Read aloud" preference is on.
 * Play starts from the item that has keyboard focus, or the top of the page;
 * clicking any paragraph or heading starts from there. Every control has a
 * visible word as well as an icon, and the player never starts on its own.
 */
export function ReadAloud() {
  const { t } = useLocale();
  const { readAloud } = useSyncExternalStore(subscribePrefs, getPrefs, getServerPrefs);
  const state = useSyncExternalStore(subscribeSpeech, getSpeechState, getServerSpeechState);
  const supported = useSyncExternalStore(
    () => () => {},
    speechSupported,
    () => true,
  );
  const [rate, setRate] = useState(1);
  const rateId = useId();

  // Click a paragraph or heading in the page to start reading there.
  useEffect(() => {
    if (!readAloud || !supported) return;
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest(INTERACTIVE) || target.closest("[data-a11y-chrome]") || !target.closest("main")) return;
      if (window.getSelection()?.toString()) return;
      speakFrom(target);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [readAloud, supported]);

  // Turning the preference off stops the voice, and so does leaving.
  useEffect(() => {
    if (!readAloud) stopSpeech();
  }, [readAloud]);
  useEffect(() => () => stopSpeech(), []);

  if (!readAloud) return null;

  function play() {
    if (state === "paused") return resumeSpeech();
    const focused = document.activeElement;
    speakFrom(focused && focused !== document.body && focused.closest("main") ? focused : null);
  }

  const button =
    "inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-sm font-bold transition-colors duration-[var(--duration-fast)]";

  return (
    <section
      data-a11y-chrome=""
      aria-label={t.a11y.readAloud}
      className="read-aloud fixed inset-x-3 bottom-3 z-50 rounded-[var(--radius-card)] bg-[var(--brand-deep)] p-2.5 text-[var(--brand-foreground)] shadow-[var(--shadow-lift)] ring-1 ring-[var(--a11y-on-brand-line)] print:hidden md:inset-x-auto md:bottom-7 md:left-1/2 md:-translate-x-1/2"
    >
      {supported ? (
        <div className="flex flex-wrap items-center gap-1 md:gap-1.5">
          <button
            type="button"
            onClick={state === "playing" ? pauseSpeech : play}
            className={`${button} bg-[var(--brand-foreground)] text-[var(--brand-deep)] hover:opacity-90`}
          >
            {state === "playing" ? (
              <Pause aria-hidden="true" className="size-4" strokeWidth={2.5} />
            ) : (
              <Play aria-hidden="true" className="size-4" strokeWidth={2.5} />
            )}
            {state === "playing" ? t.a11y.pause : state === "paused" ? t.a11y.resume : t.a11y.play}
          </button>
          <button
            type="button"
            onClick={() => skipSpeech(-1)}
            disabled={state === "idle"}
            className={`${button} px-2.5 hover:bg-[var(--a11y-on-brand-tile)] disabled:opacity-50`}
          >
            <SkipBack aria-hidden="true" className="size-4" />
            <span className="sr-only">{t.a11y.previous}</span>
          </button>
          <button
            type="button"
            onClick={() => skipSpeech(1)}
            disabled={state === "idle"}
            className={`${button} px-2.5 hover:bg-[var(--a11y-on-brand-tile)] disabled:opacity-50`}
          >
            <SkipForward aria-hidden="true" className="size-4" />
            <span className="sr-only">{t.a11y.next}</span>
          </button>
          <button
            type="button"
            onClick={stopSpeech}
            disabled={state === "idle"}
            className={`${button} hover:bg-[var(--a11y-on-brand-tile)] disabled:opacity-50`}
          >
            <Square aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
            <span className="max-md:sr-only">{t.a11y.stop}</span>
          </button>
          <label htmlFor={rateId} className="flex items-center gap-1.5 text-sm font-semibold">
            <span className="max-md:sr-only">{t.a11y.speed}</span>
            <select
              id={rateId}
              value={rate}
              onChange={(event) => {
                const next = Number(event.target.value);
                setRate(next);
                setSpeechRate(next);
              }}
              className="min-h-11 rounded-full border border-[var(--a11y-on-brand-line)] bg-[var(--brand-deep)] px-2 text-sm font-semibold text-[var(--brand-foreground)]"
            >
              {RATES.map((value) => (
                <option key={value} value={value}>
                  {value}×
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => setPrefs({ readAloud: false })}
            className={`${button} ml-auto px-2.5 hover:bg-[var(--a11y-on-brand-tile)]`}
          >
            <X aria-hidden="true" className="size-4" strokeWidth={2.5} />
            <span className="sr-only">{t.a11y.readAloudOff}</span>
          </button>
          <p className="w-full px-1.5 pb-0.5 text-xs leading-snug text-[var(--highlight-on-brand)]">{t.a11y.readAloudHint}</p>
        </div>
      ) : (
        <p className="px-2 py-1 text-sm">{t.a11y.readAloudUnsupported}</p>
      )}
    </section>
  );
}
