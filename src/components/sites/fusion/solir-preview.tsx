import Image from "next/image";
import { useSyncExternalStore, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import styles from "./solir-preview.module.css";

export const solirViews = ["project", "session", "tasks"] as const;
export type SolirView = typeof solirViews[number];

type SolirFrameProps = {
  locale: Locale;
  view: SolirView;
  alt: string;
};

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function SolirFrame({ locale, view, alt }: SolirFrameProps) {
  const dark = useSyncExternalStore(subscribeTheme, () => document.documentElement.dataset.theme === "dark", () => false);
  const suffix = dark ? "-dark.webp" : ".png";
  const src = `/sites/fusion/home/solir/${locale}/${view}`;
  return (
    <picture>
      <source media="(max-aspect-ratio: 1/1)" srcSet={`${src}-compact${suffix}`} />
      <source
        media="(max-aspect-ratio: 7/5), (max-height: 640px) and (max-aspect-ratio: 27/10)"
        srcSet={`${src}-window${suffix}`}
        width={2800}
        height={1750}
      />
      <Image src={`${src}${suffix}`} width={2800} height={1192} loading="eager" unoptimized alt={alt} />
    </picture>
  );
}

function previewImages(locale: Locale, view: SolirView) {
  const src = `/sites/fusion/home/solir/${locale}/${view}`;
  return {
    "--wide": `url("${src}.png")`,
    "--window": `url("${src}-window.png")`,
    "--compact": `url("${src}-compact.png")`,
    "--wide-dark": `url("${src}-dark.webp")`,
    "--window-dark": `url("${src}-window-dark.webp")`,
    "--compact-dark": `url("${src}-compact-dark.webp")`,
  } as CSSProperties;
}

export function SolirPreview({ locale, phase }: { locale: Locale; phase: number }) {
  return solirViews.map((view, index) => (
    <span
      key={view}
      className={styles.frame}
      data-view={view}
      data-active={index === phase}
      style={previewImages(locale, view)}
    />
  ));
}
