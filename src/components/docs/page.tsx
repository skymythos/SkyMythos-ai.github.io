import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "fumadocs-ui/page";
import { getMDXComponents } from "@/components/docs/mdx";
import { DocFeedback } from "@/components/docs/doc-feedback";
import { ScreenshotZoom } from "@/components/docs/screenshot-zoom";
import { ProductVisual } from "@/components/sites/fusion/product-visual";
import { getFlagshipProduct, type FlagshipProduct } from "@/components/sites/fusion/products-data";
import { SolirDownloadButton, SolirDownloadDialog } from "@/components/sites/fusion/solir-download";
import site from "@/components/sites/fusion/site.module.css";
import { getDocsSource } from "@/lib/docs-source";
import { localizeHref, localizedMetadata, type Locale } from "@/lib/i18n";

type PageProps = { slug?: string[]; locale: Locale };

export function getDocumentationMetadata({
  slug,
  locale,
}: PageProps): Metadata {
  const page = getDocsSource(locale).getPage(slug);
  if (!page) notFound();
  return localizedMetadata(
    locale,
    `/docs${slug?.length ? `/${slug.join("/")}` : ""}`,
    page.data.title,
    page.data.description,
  );
}

function OverviewActions({ product, locale }: { product: FlagshipProduct; locale: Locale }) {
  const zh = locale === "zh";
  const harness = product.slug === "harness";
  const solir = product.slug === "solir";
  const start = harness ? "getting-started" : "quick-start";
  const guide = harness
    ? { href: "/docs/workspace-guide", label: zh ? "认识工作台" : "Workspace tour" }
    : { href: "/docs/lyra/deployment", label: zh ? "部署指南" : "Deployment" };
  return (
    <div className="docsActions">
      {solir && <SolirDownloadButton locale={locale} />}
      <Link
        className={solir ? site.secondaryLink : site.primaryLink}
        href={localizeHref(`${product.docsRoute}/${start}`, locale)}
      >
        {zh ? "快速入门" : "Quickstart"}
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
      {solir ? (
        <SolirDownloadDialog locale={locale} />
      ) : (
        <Link className={site.secondaryLink} href={localizeHref(guide.href, locale)}>
          {guide.label}
        </Link>
      )}
    </div>
  );
}

export function DocumentationPageContent({ slug, locale }: PageProps) {
  const page = getDocsSource(locale).getPage(slug);
  if (!page) notFound();
  const Content = page.data.body;
  const pagePath = localizeHref(
    `/docs${slug?.length ? `/${slug.join("/")}` : ""}`,
    locale,
  );
  const product = getFlagshipProduct(
    slug?.[0] === "lyra" ? "ai-gateway" : slug?.[0] === "solir" ? "solir" : "harness",
    locale,
  );
  const docsHome = localizeHref(product.docsRoute, locale);
  const overview = pagePath === docsHome;
  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      breadcrumb={{ enabled: !overview, includeRoot: { url: docsHome } }}
    >
      <header className={overview ? "docsOverview" : "docsArticleHeading"}>
        <div>
          {overview && (
            <Link
              className="docsIdentity"
              href={localizeHref(product.route, locale)}
              aria-label={`${product.name} · ${product.editionBadge}`}
            >
              <span className={site[product.slug === "ai-gateway" ? "gatewayMark" : `${product.slug}Mark`]} aria-hidden="true" />
              {product.editionBadge}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          )}
          <DocsTitle>{page.data.title}</DocsTitle>
          <DocsDescription>{page.data.description}</DocsDescription>
          {overview && <OverviewActions product={product} locale={locale} />}
        </div>
        {overview && (
          <ScreenshotZoom locale={locale} label={product.name}>
            <ProductVisual product={product} locale={locale} />
          </ScreenshotZoom>
        )}
      </header>
      <DocsBody data-doc-selection-root="">
        <Content components={getMDXComponents(locale)} />
      </DocsBody>
      <DocFeedback
        key={pagePath}
        locale={locale}
        pageTitle={page.data.title}
        pagePath={pagePath}
      />
    </DocsPage>
  );
}
