import Image from "next/image";
import type { CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { solirScreenRoot } from "@/lib/screenshot-roots";
import styles from "./solir-preview.module.css";

export const solirDemoViews = ["project", "session", "tasks"] as const;
export const solirViews = [...solirDemoViews, "thread"] as const;
export type SolirView = typeof solirViews[number];

type SolirFrameProps = {
  locale: Locale;
  view: SolirView;
  dark: boolean;
  alt: string;
  cover?: boolean;
  className?: string;
};

export function SolirFrame({ locale, view, alt, dark, cover, className }: SolirFrameProps) {
  const suffix = dark ? "-dark.webp" : ".png";
  const src = `${solirScreenRoot}/home/solir/${locale}/${view}`;
  const thread = view === "thread";
  const useWindow = thread || cover;
  return (
    <picture className={className}>
      <source
        media="(max-width: 640px) and (orientation: portrait)"
        srcSet={`${src}-compact${suffix}`}
        width={thread ? 1680 : 1200}
        height={thread ? 2100 : 1648}
      />
      {!useWindow && (
        <source
          media="(max-aspect-ratio: 7/5), (max-height: 640px) and (max-aspect-ratio: 27/10)"
          srcSet={`${src}-window${suffix}`}
          width={2800}
          height={1750}
        />
      )}
      <Image
        src={`${src}${useWindow ? "-window" : ""}${suffix}`}
        width={2800}
        height={useWindow ? 1750 : 1192}
        loading="eager"
        unoptimized
        alt={alt}
      />
    </picture>
  );
}

function previewImages(locale: Locale, view: SolirView) {
  const src = `${solirScreenRoot}/home/solir/${locale}/${view}`;
  return {
    "--wide": `url("${src}.png")`,
    "--wide-dark": `url("${src}-dark.webp")`,
    "--window": `url("${src}-window.png")`,
    "--compact": `url("${src}-compact.png")`,
    "--window-dark": `url("${src}-window-dark.webp")`,
    "--compact-dark": `url("${src}-compact-dark.webp")`,
  } as CSSProperties;
}

export function SolirPreview({ locale, phase }: { locale: Locale; phase: number }) {
  return solirDemoViews.map((view, index) => (
    <span
      key={view}
      className={styles.frame}
      data-view={view}
      data-active={index === phase}
      style={previewImages(locale, view)}
    />
  ));
}
