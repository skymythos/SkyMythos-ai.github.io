"use client";

import { Maximize2, Minimize2, X } from "lucide-react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import styles from "./doc-screenshot.module.css";

export function ScreenshotZoom({
  children,
  locale,
  label,
}: {
  children: ReactNode;
  locale: Locale;
  label: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"zoom" | "fit" | null>(null);
  const zh = locale === "zh";
  const zoomed = mode === "zoom";
  const action = zoomed
    ? (zh ? "查看全图" : "Fit to window")
    : (zh ? "放大图片" : "Zoom in");
  useLayoutEffect(() => {
    const area = viewport.current;
    if (!area || !mode) return;
    area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2;
    area.scrollTop = 0;
  }, [mode]);
  return (
    <div className={`${styles.preview} not-prose`}>
      {children}
      <button
        type="button"
        className={styles.expand}
        aria-haspopup="dialog"
        aria-label={zh ? `放大查看${label}` : `Enlarge ${label}`}
        onClick={() => {
          setMode("zoom");
          dialog.current?.showModal();
        }}
      >
        <Maximize2 size={15} aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={label}
        onClose={() => setMode(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <form method="dialog">
          <span>{label}</span>
          <button
            type="button"
            className={styles.resize}
            aria-label={action}
            title={action}
            onClick={() => setMode(zoomed ? "fit" : "zoom")}
          >
            {zoomed ? <Minimize2 size={16} aria-hidden="true" /> : <Maximize2 size={16} aria-hidden="true" />}
          </button>
          <button type="submit" aria-label={zh ? "关闭大图" : "Close preview"}>
            <X size={18} aria-hidden="true" />
          </button>
        </form>
        <div ref={viewport} className={styles.scroll} data-zoomed={zoomed} tabIndex={0}>
          {mode && children}
        </div>
      </dialog>
    </div>
  );
}
