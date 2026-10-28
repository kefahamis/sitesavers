"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Charts are drawn at the container's real pixel width rather than scaled from
 * a fixed viewBox. Scaling an SVG shrinks its text with it, which breaks at
 * phone widths and under browser zoom; drawing at true size keeps labels at the
 * size they were specified.
 */
export function useContainerWidth(fallback = 720) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(fallback);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new ResizeObserver((entries) => {
      const next = entries[0]?.contentRect.width;
      if (next && next > 0) setWidth(next);
    });
    observer.observe(node);
    setWidth(node.getBoundingClientRect().width || fallback);

    return () => observer.disconnect();
  }, [fallback]);

  return { ref, width };
}
