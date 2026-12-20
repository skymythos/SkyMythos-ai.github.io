"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import styles from "./site-controls.module.css";

const THEME_STORAGE_KEY = "skymythos-theme";

function resolveSystemTheme(media: MediaQueryList): "light" | "dark" {
  return media.matches ? "dark" : "light";
}

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const zh = locale === "zh";

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const syncFromSystem = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(THEME_STORAGE_KEY);
      } catch {
        /* Private browsing allows in-memory theme toggling. */
      }
      if (saved !== "light" && saved !== "dark") {
        document.documentElement.dataset.theme = resolveSystemTheme(media);
      }
    };

    const syncFromStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
      const value = event.newValue;
      document.documentElement.dataset.theme =
        value === "light" || value === "dark" ? value : resolveSystemTheme(media);
    };

    media.addEventListener("change", syncFromSystem);
    window.addEventListener("storage", syncFromStorage);
    return () => {
      media.removeEventListener("change", syncFromSystem);
      window.removeEventListener("storage", syncFromStorage);
    };
  }, []);

  const handleToggle = () => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const systemTheme = resolveSystemTheme(media);
    const current =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = next;
    try {
      if (next === systemTheme) {
        localStorage.removeItem(THEME_STORAGE_KEY);
      } else {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      }
    } catch {
      /* Ignore storage write restrictions. */
    }
  };

  const iconSize = compact ? 15 : 17;

  return (
    <button
      type="button"
      className={
        compact
          ? `${styles.iconControl} ${styles.themeToggleCompact}`
          : styles.iconControl
      }
      onClick={handleToggle}
    >
      <Sun
        size={iconSize}
        strokeWidth={1.75}
        className={styles.lightAsset}
        aria-hidden="true"
      />
      <Moon
        size={iconSize}
        strokeWidth={1.75}
        className={styles.darkAsset}
        aria-hidden="true"
      />
      <span className={`${styles.srOnly} ${styles.lightAsset}`}>
        {zh ? "切换到深色主题" : "Switch to dark theme"}
      </span>
      <span className={`${styles.srOnly} ${styles.darkAsset}`}>
        {zh ? "切换到浅色主题" : "Switch to light theme"}
      </span>
    </button>
  );
}
