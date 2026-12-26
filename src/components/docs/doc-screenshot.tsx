import { harnessScreenRoot, lyraScreenRoot, solirScreenRoot } from "@/lib/screenshot-roots";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { ScreenshotZoom } from "./screenshot-zoom";
import styles from "./doc-screenshot.module.css";

export type ScreenshotAnnotationItem = {
  step: string;
  title: string;
  description: string;
};

export type DocScreenshotProps = {
  locale: Locale;
  name: string;
  alt: string;
  caption?: string;
  annotations?: ScreenshotAnnotationItem[];
};

type SolirScreen = `${"access" | "project" | "session" | "tasks" | "thread"}-window`;
type ProductScreen = SolirScreen | "console-overview" |
  "providers-ledger" | "model-catalog-v1" | "api-keys-quotas" | "billing-audit-health" |
  "lyra-orchestration-detail";

export function ProductScreenshot({ locale, name, alt }: {
  locale: Locale;
  name: ProductScreen;
  alt: string;
}) {
  const solir = name.endsWith("-window");
  const directory = solir ? `${solirScreenRoot}/home/solir` : `${lyraScreenRoot}/lyra-whitepaper`;
  const path = `${directory}/${locale}/${name}`;
  return (
    <figure className={`${styles.wrapper} not-prose`}>
      <ScreenshotZoom locale={locale} label={alt}>
        <Image src={`${path}.png`} alt={alt} width={1440} height={900} unoptimized
          className={solir ? `${styles.image} ${styles.lightImage}` : styles.image} />
        {solir && (
          <Image src={`${path}-dark.webp`} alt={alt} width={1440} height={900} unoptimized
            className={`${styles.image} ${styles.darkImage}`} />
        )}
      </ScreenshotZoom>
      <figcaption className={styles.productCaption}>
        {alt}
        <span>{locale === "zh" ? "示例数据" : "Sample data"}</span>
      </figcaption>
    </figure>
  );
}

export function DocScreenshot({
  locale,
  name,
  alt,
  caption,
  annotations,
}: DocScreenshotProps) {
  const src = `${harnessScreenRoot}/docs/${locale}/${name}.png`;
  const tall = ["im-feishu-settings", "im-lark-settings", "im-slack-settings"].includes(name);
  const im = name.startsWith("im-") || name === "account-im-linking";
  const hasLegend = Boolean(caption || (annotations && annotations.length > 0));

  return (
    <figure className={`${styles.wrapper} not-prose`} data-slot="doc-screenshot">
      <ScreenshotZoom locale={locale} label={alt}>
        <Image
          src={src}
          alt={alt}
          width={1620}
          height={tall ? 1400 : im ? 1100 : 960}
          unoptimized
          className={styles.image}
        />
      </ScreenshotZoom>
      {hasLegend ? (
        <figcaption className={styles.legend}>
          {caption ? <p className={styles.caption}>{caption}</p> : null}
          {annotations && annotations.length > 0 ? (
            <ol
              className={
                caption ? styles.list : `${styles.list} ${styles.captionOnly}`
              }
            >
              {annotations.map((item) => (
                <li key={item.step} className={styles.item}>
                  <span className={styles.badge} aria-hidden="true">
                    {item.step}
                  </span>
                  <div className={styles.itemBody}>
                    <strong className={styles.itemTitle}>{item.title}</strong>
                    <span className={styles.itemSep}>—</span>
                    <span>{item.description}</span>
                  </div>
                </li>
              ))}
            </ol>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
