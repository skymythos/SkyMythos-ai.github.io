import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { FlagshipProduct } from "./products-data";
import { SolirFrame } from "./solir-preview";
import { productScreen } from "./product-screens";
import styles from "./flagship-product.module.css";

type ProductVisualProps = {
  product: FlagshipProduct;
  locale: Locale;
  showCaption?: boolean;
};

export function ProductVisual({ product, locale, showCaption = true }: ProductVisualProps) {
  const image = productScreen(product.slug, locale);
  const zh = locale === "zh";
  return (
    <figure className={styles.productVisual}>
      {showCaption && (
        <figcaption>
          <span>{image.label}</span>
          <span>{zh ? "示例数据" : "Sample data"}</span>
        </figcaption>
      )}
      {[false, true].map((dark) => {
        const className = dark ? styles.visualDark : styles.visualLight;
        const theme = dark ? "dark" : "light";
        if (product.slug === "solir" && !showCaption) {
          return (
            <SolirFrame key={theme} className={className} locale={locale} view="tasks" dark={dark} alt={image.label} cover />
          );
        }
        return (
          <Image
            key={theme}
            className={className}
            src={image[theme]}
            width={2880}
            height={1800}
            alt={image.label}
            unoptimized
            fetchPriority="high"
          />
        );
      })}
    </figure>
  );
}
