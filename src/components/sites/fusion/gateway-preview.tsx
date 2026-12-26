import Image from "next/image";
import type { CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { lyraScreenRoot } from "@/lib/screenshot-roots";
import styles from "./gateway-preview.module.css";

export const gatewayViews = ["overview", "logs", "detail", "timeline"] as const;
export type GatewayView = typeof gatewayViews[number];

function screenshot(locale: Locale, view: string, dark: boolean) {
  return `${lyraScreenRoot}/home/lyra/${locale}-${view}${dark ? "-dark" : ""}.webp`;
}

export function GatewayPreview({ locale }: { locale: Locale }) {
  const images = Object.fromEntries(
    ["portrait", "tablet", "standard", "desktop", "laptop", "wide"].flatMap(view => [
      [`--${view}`, `url("${screenshot(locale, view, false)}")`],
      [`--${view}-dark`, `url("${screenshot(locale, view, true)}")`],
    ]),
  );
  return <span className={styles.frame} data-view="detail" style={images as CSSProperties} />;
}

type GatewayFrameProps = {
  locale: Locale;
  view: GatewayView;
  dark: boolean;
  alt: string;
};

export function GatewayFrame({ locale, view, dark, alt }: GatewayFrameProps) {
  return (
    <picture>
      <source
        media="(max-width: 700px)"
        srcSet={screenshot(locale, view === "overview" ? "compact" : `${view}-compact`, dark)}
        width={1280}
        height={view === "overview" ? 1728 : 1440}
      />
      <Image src={screenshot(locale, view, dark)} width={2880} height={view === "overview" ? 2032 : 1800} unoptimized alt={alt} />
    </picture>
  );
}
