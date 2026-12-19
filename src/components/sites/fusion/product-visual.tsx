import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { GatewayPreview } from "./gateway-preview";
import type { FlagshipProduct } from "./products-data";
import styles from "./flagship-product.module.css";

export function ProductVisual({ product, locale }: { product: FlagshipProduct; locale: Locale }) {
  const zh = locale === "zh";
  if (product.slug === "ai-gateway") {
    return (
      <figure className={styles.productVisual}>
        <figcaption>
          <span>{zh ? "Lyra 编排执行详情" : "Lyra orchestration details"}</span>
          <span>{zh ? "示例数据" : "Sample data"}</span>
        </figcaption>
        <div className={styles.gatewayScene}>
          <GatewayPreview locale={locale} phase={3} />
        </div>
      </figure>
    );
  }

  const images = {
    harness: {
      light: `/sites/fusion/whitepaper/${locale}/skybot-project-workspace.png`,
      dark: `/sites/fusion/home/harness/${locale}-dark.webp`,
      label: zh ? "SkyBot 项目工作区" : "SkyBot project workspace",
    },
    solir: {
      light: `/sites/fusion/home/solir/${locale}/tasks-window.png`,
      dark: `/sites/fusion/home/solir/${locale}/tasks-window-dark.webp`,
      label: zh ? "Solir 任务看板" : "Solir task board",
    },
  };
  const image = images[product.slug];

  return (
    <figure className={styles.productVisual}>
      <figcaption>
        <span>{image.label}</span>
        <span>{zh ? "示例数据" : "Sample data"}</span>
      </figcaption>
      <Image
        className={styles.visualLight}
        src={image.light}
        width={2880}
        height={1800}
        alt={image.label}
        unoptimized
        fetchPriority="high"
      />
      <Image
        className={styles.visualDark}
        src={image.dark}
        width={2880}
        height={1800}
        alt={image.label}
        unoptimized
        fetchPriority="high"
      />
    </figure>
  );
}
