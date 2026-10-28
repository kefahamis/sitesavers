"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { getPrefs, getServerPrefs, subscribePrefs } from "@/lib/a11y-prefs";

/**
 * True when motion should be suppressed, by either route: the operating-system
 * setting, or the site's own "reduce motion" preference. A visitor who cannot
 * change an OS setting — on a shared or locked-down machine — still gets the
 * quiet version.
 */
export function useReducedMotion() {
  const prefs = useSyncExternalStore(subscribePrefs, getPrefs, getServerPrefs);
  const [systemReduced, setSystemReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSystemReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return prefs.motion === "reduced" || systemReduced;
}
