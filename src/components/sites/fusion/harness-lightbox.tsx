"use client";

import Image from "next/image";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import styles from "./harness-lightbox.module.css";

type LightboxProps = {
  locale: Locale;
  src: string;
  title: string;
  onClose: () => void;
};

export function HarnessLightbox({ locale, src, title, onClose }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [zoom, setZoom] = useState(1);
  const zh = locale === "zh";

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    const trigger = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    node.showModal();
    return () => {
      node.close();
      document.body.style.overflow = overflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  function resize(level: number) {
    setZoom(level);
    if (level === 1) viewport.current?.scrollTo(0, 0);
  }

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <header>
        <h2 id={titleId}>{title}</h2>
        <button type="button" aria-label={zh ? "关闭" : "Close"} onClick={onClose} autoFocus>
          <X size={20} />
        </button>
      </header>
      <div className={styles.tools}>
        <span>{zh ? "产品界面 · 示例数据" : "Product view · Sample data"}</span>
        <button
          type="button"
          aria-label={zh ? "缩小" : "Zoom out"}
          disabled={zoom === 1}
          onClick={() => resize(zoom - 1)}
        >
          <ZoomOut size={18} />
        </button>
        <button type="button" aria-label={zh ? "适应屏幕" : "Fit to screen"} onClick={() => resize(1)}>
          {zoom}×
        </button>
        <button
          type="button"
          aria-label={zh ? "放大" : "Zoom in"}
          disabled={zoom === 5}
          onClick={() => resize(zoom + 1)}
        >
          <ZoomIn size={18} />
        </button>
      </div>
      <div ref={viewport} className={styles.viewport} tabIndex={0} role="region" aria-label={title}>
        <Image
          src={src}
          unoptimized
          width={1380}
          height={896}
          alt={title}
          style={{ width: `${zoom * 100}%` }}
        />
      </div>
    </dialog>
  );
}
