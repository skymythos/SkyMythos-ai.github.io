import { useRef, type TouchEvent } from "react";

export function useSwipe(onSwipe: (offset: number) => void) {
  const start = useRef<[number, number] | null>(null);
  return {
    onTouchStart(e: TouchEvent) {
      const p = e.touches[0];
      start.current = e.touches.length === 1 ? [p.clientX, p.clientY] : null;
    },
    onTouchCancel() {
      start.current = null;
    },
    onTouchEnd(e: TouchEvent) {
      const s = start.current;
      start.current = null;
      if (!s || !e.changedTouches.length) return;
      const p = e.changedTouches[0],
        x = p.clientX - s[0],
        y = p.clientY - s[1];
      if (Math.abs(x) > Math.max(44, Math.abs(y) * 1.55)) onSwipe(x < 0 ? 1 : -1);
    },
  };
}
