import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { FlagshipProduct } from "./products-data";
import { productScreen } from "./product-screens";
import styles from "./flagship-product.module.css";

export function ProductVisual({ product, locale }: { product: FlagshipProduct; locale: Locale }) {
  const image = productScreen(product.slug, locale);
  const zh = locale === "zh";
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
