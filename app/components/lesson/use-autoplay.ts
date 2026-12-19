import { useState, useEffect, useCallback } from "react";

export const AUTOPLAY_KEY = "cadence-autoplay";

export function useAutoplay() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    try {
      setEnabled(localStorage.getItem(AUTOPLAY_KEY) === "true");
    } catch {
      /* silently fail */
    }
  }, []);

  const toggle = useCallback(() => {
    const next = !enabled;
    setEnabled(next);
    try {
      localStorage.setItem(AUTOPLAY_KEY, String(next));
    } catch {
      /* silently fail */
    }
  }, [enabled]);

  return [enabled, toggle] as const;
}
