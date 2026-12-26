import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { lyraScreenRoot } from "@/lib/screenshot-roots";
import styles from "./gateway-preview.module.css";

const gatewayDemoViews = ["logs", "detail", "timeline"] as const;
export const gatewayViews = ["overview", ...gatewayDemoViews] as const;
export const gatewayDagPhase = gatewayViews.indexOf("detail");
export type GatewayView = typeof gatewayViews[number];

const previewSizes = [
  { name: "wide", width: 1640, height: 656, minRatio: 47 / 20 },
  { name: "laptop", width: 1456, height: 656, minRatio: 21 / 10 },
  { name: "desktop", width: 1296, height: 656, minRatio: 16 / 9 },
  { name: "standard", width: 1184, height: 740, minRatio: 7 / 5 },
  { name: "tablet", width: 928, height: 740, minRatio: 1 },
  { name: "portrait", width: 640, height: 792, minRatio: 0 },
];

function screenshot(locale: Locale, view: string, dark: boolean) {
  return `${lyraScreenRoot}/home/lyra/${locale}-${view}${dark ? "-dark" : ""}.webp`;
}

export function GatewayPreview({ locale, view: current }: { locale: Locale; view: typeof gatewayDemoViews[number] }) {
  const viewport = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<typeof previewSizes[number]>();

  useEffect(() => {
    const node = viewport.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) setSize(previewSizes.find(size => width / height >= size.minRatio));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={viewport} className={styles.viewport}>
      {size && (
        <span
          className={styles.frame}
          data-current={current}
          style={{ "--width": size.width, "--height": size.height } as CSSProperties}
        >
          {gatewayDemoViews.map((view) => {
            const file = view === "detail" ? size.name : `${view}-${size.name}`;
            return (
              <span
                key={view}
                className={styles.layer}
                data-view={view}
                data-active={view === current}
                style={{
                  "--light": `url("${screenshot(locale, file, false)}")`,
                  "--dark": `url("${screenshot(locale, file, true)}")`,
                } as CSSProperties}
              />
            );
          })}
        </span>
      )}
    </span>
  );
}

type GatewayFrameProps = {
  locale: Locale;
  view: GatewayView;
  dark: boolean;
  alt: string;
  preview?: boolean;
};

export function GatewayFrame({ locale, view, dark, alt, preview }: GatewayFrameProps) {
  return (
    <picture>
      <source
        media={preview ? "(max-width: 700px) and (orientation: portrait)" : "(max-width: 700px)"}
        srcSet={screenshot(locale, view === "overview" ? "compact" : `${view}-compact`, dark)}
        width={1280}
        height={view === "overview" ? 1728 : 1440}
      />
      <Image src={screenshot(locale, view, dark)} width={2880} height={view === "overview" ? 2032 : 1800} unoptimized alt={alt} />
    </picture>
  );
}
