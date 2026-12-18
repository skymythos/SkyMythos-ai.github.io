import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Maximize2 } from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { getCapabilities } from "./content";
import { SiteShell } from "./site-shell";
import styles from "./site.module.css";

const featureScreens: Record<string, string> = {
  skybot: "skybot-project-workspace",
  employees: "employees-skill-upgrade",
  flows: "tasks-execution-dag",
  automations: "autopilot-mcp-approval",
  knowledge: "knowledge-lightrag-citation",
  environments: "vault-inbox-governance",
};

export function ProductDetail({ slug, locale = "en" }: { slug: string; locale?: Locale }) {
  const capabilities = getCapabilities(locale);
  const capability = capabilities.find((item) => item.slug === slug);
  if (!capability) notFound();
  const zh = locale === "zh";
  const screen = `/sites/fusion/whitepaper/${locale}/${featureScreens[slug]}.png`;
  return (
    <SiteShell>
      <main id="main-content" className={`${styles.container} ${styles.article}`}>
        <header className={styles.featureHeader}>
          <nav className={styles.breadcrumbs} aria-label={zh ? "面包屑" : "Breadcrumb"}>
            <Link href={localizeHref("/", locale)}>{zh ? "首页" : "Home"}</Link>
            <ChevronRight size={13} />
            <Link href={localizeHref("/harness", locale)}>SkyMythos Harness</Link>
            <ChevronRight size={13} />
            <span>{capability.name}</span>
          </nav>
          <div className={styles.featureHero}>
            <div>
              <h1>{capability.title}</h1>
              <p className={styles.articleLead}>{capability.description}</p>
              <div className={styles.articleActions}>
                <Link className={styles.primaryLink} href={localizeHref("/poc", locale)}>
                  {zh ? "预约演示" : "Book a demo"} <ArrowRight size={16} />
                </Link>
                <Link
                  className={styles.secondaryLink}
                  href={localizeHref(capability.docLinks?.[0]?.href ?? "/docs", locale)}
                >
                  {zh ? "阅读文档" : "Read the docs"}
                </Link>
              </div>
            </div>
            <a className={styles.featureScreen} href={screen} target="_blank" rel="noopener noreferrer">
              <Image
                unoptimized
                src={screen}
                width={2880}
                height={1800}
                className={slug === "skybot" ? styles.screenLight : undefined}
                alt={zh ? capability.name + " 界面" : capability.name + " interface"}
              />
              {slug === "skybot" && (
                <Image
                  unoptimized
                  src={`/sites/fusion/home/harness/${locale}-dark.webp`}
                  width={2880}
                  height={1800}
                  className={styles.screenDark}
                  alt={zh ? "SkyBot 项目工作区" : "SkyBot project workspace"}
                />
              )}
              <span>{zh ? "查看完整界面" : "View full screenshot"} <Maximize2 size={14} aria-hidden="true" /></span>
            </a>
          </div>
        </header>
        <div className={styles.articleContent}>
          <nav className={styles.articleNav} aria-label={zh ? "产品能力" : "Product capabilities"}>
            <p>{zh ? "产品能力" : "Product capabilities"}</p>
            {capabilities.map((item) => (
              <Link
                key={item.slug}
                href={localizeHref(`/product/${item.slug}`, locale)}
                aria-current={item.slug === slug ? "page" : undefined}
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <div className={styles.articleBody}>
            {capability.points.map((point, index) => (
              <section key={point.title} id={`point-${index}`}>
                <h2>{point.title}</h2>
                <p>{point.text}</p>
              </section>
            ))}
            {capability.docLinks && capability.docLinks.length > 0 && (
              <section id="related-guides">
                <h2>{zh ? "相关文档与最佳实践" : "Related Guides & Best Practices"}</h2>
                <div className={styles.spotlightLinks}>
                  {capability.docLinks.map((doc) => (
                    <Link key={doc.href} href={localizeHref(doc.href, locale)}>
                      <span>{doc.label}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </section>
            )}
            <aside className={styles.articleNote}>
              {zh
                ? "从一个范围明确的工作开始，先约定目标、授权和验收标准，再用真实结果决定如何扩大使用。"
                : "Start with a clearly scoped task. Agree on goals, permissions and acceptance criteria, then use real results to decide how to expand."}
            </aside>
            <div className={styles.articleActions}>
              <Link className={styles.textLink} href={localizeHref("/docs/private-deployment", locale)}>
                {zh ? "了解企业接入" : "Explore enterprise setup"} <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
