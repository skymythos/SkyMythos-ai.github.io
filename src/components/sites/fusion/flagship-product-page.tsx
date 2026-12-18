import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight, Layers, Network } from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import {
  AiGatewayArchitectureTabs,
  AiGatewayConnectionSection,
  AiGatewayEditionsSection,
  AiGatewayFaqSection,
  AiGatewayFinOpsSection,
  AiGatewayRoutingSection,
} from "./ai-gateway-sections";
import { getCapabilities } from "./content";
import { GatewayPreview } from "./gateway-preview";
import { ProductShowcase } from "./product-showcase";
import { getFlagshipProduct, type FlagshipProduct, type ProductLink } from "./products-data";
import { SiteShell } from "./site-shell";
import { SolirDownloadButton, SolirDownloadDialog } from "./solir-download";
import { getRoleSolutions } from "./solutions-data";
import site from "./site.module.css";
import styles from "./flagship-product.module.css";

function CtaLink({
  link,
  locale,
  variant,
}: {
  link: ProductLink;
  locale: Locale;
  variant: "primary" | "secondary" | "text";
}) {
  const className =
    variant === "primary"
      ? site.primaryLink
      : variant === "secondary"
        ? site.secondaryLink
        : site.textLink;

  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        <span>{link.label}</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    );
  }
  return (
    <Link href={localizeHref(link.href, locale)} className={className}>
      <span>{link.label}</span>
      <ArrowRight size={15} aria-hidden="true" />
    </Link>
  );
}

function ProductHeroHeader({
  product,
  locale,
  visual,
}: {
  product: FlagshipProduct;
  locale: Locale;
  visual?: React.ReactNode;
}) {
  const zh = locale === "zh";

  return (
    <section className={styles.heroBand}>
      <div className={site.container}>
        <nav className={styles.breadcrumbs} aria-label={zh ? "面包屑" : "Breadcrumb"}>
          <Link href={localizeHref("/", locale)}>{zh ? "官网首页" : "Home"}</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span>{product.name}</span>
        </nav>

        <div className={visual ? styles.heroGrid : undefined}>
          <div className={styles.heroCopy}>
            <div className={styles.productIdentity}>
              <strong>{product.name}</strong>
              <span>{product.editionBadge}</span>
            </div>
            <h1 aria-label={product.heroTitle.replace("\n", " ")}>
              {product.heroTitle.split("\n").map((line) => <span key={line}>{line}</span>)}
            </h1>
            <p>{product.heroDescription}</p>
            <div className={styles.heroActions}>
              {product.primaryCta === "download-solir" ? (
                <SolirDownloadButton locale={locale} />
              ) : (
                <CtaLink link={product.primaryCta} locale={locale} variant="primary" />
              )}
              <CtaLink link={product.secondaryCta} locale={locale} variant="secondary" />
              {product.tertiaryCta && (
                <CtaLink link={product.tertiaryCta} locale={locale} variant="text" />
              )}
            </div>
          </div>

          {visual}
        </div>
      </div>
    </section>
  );
}

function ArchitectureTableSection({
  product,
  id,
}: {
  product: FlagshipProduct;
  id: string;
}) {
  return (
    <section className={styles.section} aria-labelledby={`${id}-heading`}>
      <div className={site.container}>
        <header className={styles.sectionHeader}>
          <h2 id={`${id}-heading`}>{product.architectureTitle}</h2>
          <p>{product.architectureSubtitle}</p>
        </header>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby={`${id}-heading`}
          className={styles.tableWrapper}
        >
          <table className={styles.archTable}>
            <caption>{product.architectureTitle}</caption>
            <thead>
              <tr>
                <th scope="col">{product.architectureHeaders.layer}</th>
                <th scope="col">{product.architectureHeaders.tech}</th>
                <th scope="col">{product.architectureHeaders.responsibility}</th>
              </tr>
            </thead>
            <tbody>
              {product.architectureRows.map((row) => (
                <tr key={row.layer}>
                  <th scope="row">{row.layer}</th>
                  <td>
                    <span className={styles.techBadge}>{row.tech}</span>
                  </td>
                  <td>{row.responsibility}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function QuickStartSection({
  product,
  id,
}: {
  product: FlagshipProduct;
  id: string;
}) {
  return (
    <section className={styles.section} aria-labelledby={`${id}-heading`}>
      <div className={site.container}>
        <header className={styles.sectionHeader}>
          <h2 id={`${id}-heading`}>{product.quickStartTitle}</h2>
          <p>{product.quickStartSubtitle}</p>
        </header>

        <div className={styles.codeList}>
          {product.quickStartCommands.map((item) => (
            <div key={item.label} className={styles.codeBlockCard}>
              <div className={styles.codeBlockLabel}>{item.label}</div>
              <pre>
                <code>{item.code}</code>
              </pre>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductVisual({ product, locale }: { product: FlagshipProduct; locale: Locale }) {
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

export function SolirProductPage({ locale = "en" }: { locale?: Locale }) {
  const zh = locale === "zh";
  const text = (z: string, e: string) => (zh ? z : e);
  const product = getFlagshipProduct("solir", locale);

  return (
    <SiteShell>
      <main id="main-content" className={styles.page}>
        <ProductHeroHeader
          product={product}
          locale={locale}
          visual={<ProductVisual product={product} locale={locale} />}
        />

        <section className={styles.section} aria-labelledby="solir-features-heading">
          <div className={site.container}>
            <header className={styles.sectionHeader}>
              <h2 id="solir-features-heading">{product.featuresTitle}</h2>
              <p>{product.featuresSubtitle}</p>
            </header>
            <div className={styles.featureGrid}>
              {product.features.map((feat) => (
                <article key={feat.title} className={styles.featureCard}>
                  <div className={styles.featureTop}>
                    <h3>{feat.title}</h3>
                    {feat.tag && <span className={styles.featureTag}>{feat.tag}</span>}
                  </div>
                  <p>{feat.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ArchitectureTableSection product={product} id="solir-arch" />

        <QuickStartSection product={product} id="solir-quickstart" />

        {product.boundaryRows && product.boundaryHeaders && (
          <section className={styles.section} aria-labelledby="solir-boundary-heading">
            <div className={site.container}>
              <header className={styles.sectionHeader}>
                <h2 id="solir-boundary-heading">{product.boundaryTitle}</h2>
                <p>{product.boundarySubtitle}</p>
              </header>

              <div
                tabIndex={0}
                role="region"
                aria-labelledby="solir-boundary-heading"
                className={styles.tableWrapper}
              >
                <table className={styles.archTable}>
                  <caption>{product.boundaryTitle}</caption>
                  <thead>
                    <tr>
                      <th scope="col">{product.boundaryHeaders.dimension}</th>
                      <th scope="col">{product.boundaryHeaders.oss}</th>
                      <th scope="col">{product.boundaryHeaders.enterprise}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.boundaryRows.map((row) => (
                      <tr key={row.dimension}>
                        <th scope="row">{row.dimension}</th>
                        <td>{row.ossValue}</td>
                        <td>{row.enterpriseValue}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {product.upgradeNote && (
                <div className={styles.upgradeBanner}>
                  <div>
                    <h3>{product.upgradeNote.title}</h3>
                    <p>{product.upgradeNote.description}</p>
                  </div>
                  <code className={styles.upgradeCmd}>{product.upgradeNote.command}</code>
                </div>
              )}
            </div>
          </section>
        )}

        <section className={site.cta}>
          <div className={site.container}>
            <h2>{text("在你的设备上使用 Solir", "Get Solir for your device")}</h2>
            <p>
              {text(
                "在电脑上启动任务，离开工位后也能用手机查看进度、处理审批。",
                "Start tasks on your computer, then check progress and approve changes from your phone.",
              )}
            </p>
            <div>
              <SolirDownloadButton locale={locale} />
              <a
                href={product.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={site.secondaryLink}
              >
                {text("查看 GitHub 源码", "View source on GitHub")}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link href={localizeHref("/harness", locale)} className={site.textLink}>
                {text("了解企业级 Harness", "Explore Enterprise Harness")}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
        <SolirDownloadDialog locale={locale} />
      </main>
    </SiteShell>
  );
}

export function AiGatewayProductPage({ locale = "en" }: { locale?: Locale }) {
  const zh = locale === "zh";
  const text = (z: string, e: string) => (zh ? z : e);
  const product = getFlagshipProduct("ai-gateway", locale);

  return (
    <SiteShell>
      <main id="main-content" className={styles.page}>
        <ProductHeroHeader
          product={product}
          locale={locale}
          visual={<ProductVisual product={product} locale={locale} />}
        />

        <AiGatewayConnectionSection locale={locale} />

        <AiGatewayFinOpsSection locale={locale} />

        <AiGatewayRoutingSection locale={locale} />

        <AiGatewayArchitectureTabs locale={locale} />

        <AiGatewayEditionsSection locale={locale} />

        <AiGatewayFaqSection locale={locale} />

        <section className={site.cta}>
          <div className={site.container}>
            <h2>
              {text("一条命令启动 Rust 网关与 FinOps 控制台", "Launch your open-source LLM gateway today")}
            </h2>
            <p>
              {text(
                "遵循 AGPL-3.0-only 开源，内置 Docker Compose 与 Kubernetes 部署指南。",
                "Open-source under AGPL-3.0-only with Docker Compose and Kubernetes guides included.",
              )}
            </p>
            <div>
              <a
                href={product.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={site.primaryLink}
              >
                <Network size={16} aria-hidden="true" />
                {text("前往 GitHub 仓库", "View on GitHub")}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link href={localizeHref("/docs/lyra", locale)} className={site.secondaryLink}>
                {text("阅读部署指南", "Read Deployment Guide")}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href={localizeHref("/ai-gateway/whitepaper", locale)} className={site.textLink}>
                {text("16 页产品白皮书", "16-Page Whitepaper")}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}

export function HarnessProductPage({ locale = "en" }: { locale?: Locale }) {
  const zh = locale === "zh";
  const text = (z: string, e: string) => (zh ? z : e);
  const product = getFlagshipProduct("harness", locale);
  const capabilities = getCapabilities(locale);
  const roles = getRoleSolutions(locale);

  const pipeline = [
    {
      step: "01",
      title: text("冻结 TaskSpec 与知识版本", "Freeze TaskSpec & Knowledge"),
      desc: text(
        "启动任务时锁定 Flow、模型与 Knowledge Release Set，确保执行可重放。",
        "Pin Flow, model, capabilities, and Knowledge Release Set at launch.",
      ),
    },
    {
      step: "02",
      title: text("创建一 Task 一隔离沙箱", "Isolated K8s / E2B Sandbox"),
      desc: text(
        "运行于独立 Kubernetes Agent Sandbox / gVisor，密钥不落地明文。",
        "Execute inside isolated K8s or stateless E2B sandboxes behind Vault.",
      ),
    },
    {
      step: "03",
      title: text("分阶段 DAG 与人工门禁", "Staged DAG & Human Gates"),
      desc: text(
        "Understand → Code / Review → Deliver 协同推进，高危操作人工放行。",
        "Coordinate Understand → Code / Review → Deliver with explicit approvals.",
      ),
    },
    {
      step: "04",
      title: text("Artifact 契约与能力回流", "Artifacts, Unit Gates & Reuse"),
      desc: text(
        "交付 Git Diff、artifacts.json 与验证证据，经验经审阅后沉淀复用。",
        "Hand over diffs, artifacts.json, and Unit Gate logs; compound vetted knowledge.",
      ),
    },
  ];

  return (
    <SiteShell>
      <main id="main-content" className={styles.page}>
        <ProductHeroHeader product={product} locale={locale} visual={<ProductVisual product={product} locale={locale} />} />

        <div className={styles.showcaseFrame}>
          <div className={site.container}>
            <ProductShowcase />
          </div>
        </div>

        <section className={styles.section} aria-labelledby="harness-pipeline-heading">
          <div className={site.container}>
            <header className={styles.sectionHeader}>
              <h2 id="harness-pipeline-heading">
                {text("从需求到可交付变更的工程流水线", "Deterministic Agent Engineering Pipeline")}
              </h2>
              <p>
                {text(
                  "在隔离环境中组织研发和业务工作，保留执行过程、验证结果与交付证据。",
                  "Organize engineering and business work in isolated environments, with execution history and delivery evidence.",
                )}
              </p>
            </header>

            <div className={styles.pipelineStrip}>
              {pipeline.map((p) => (
                <div key={p.step} className={styles.pipelineStep}>
                  <span>{p.step}</span>
                  <strong>{p.title}</strong>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>

            <header className={styles.sectionHeader}>
              <h2>{product.featuresTitle}</h2>
              <p>{product.featuresSubtitle}</p>
            </header>

            <div className={styles.moduleGrid}>
              {capabilities.map((cap) => (
                <Link
                  key={cap.slug}
                  href={localizeHref(`/product/${cap.slug}`, locale)}
                  className={styles.moduleCard}
                >
                  <div>
                    <h3>{cap.name}</h3>
                    <p>{cap.summary}</p>
                  </div>
                  <span className={styles.moduleLinkLabel}>
                    <span>{text("查看模块详情", "Explore module")}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ArchitectureTableSection product={product} id="harness-arch" />

        <section className={styles.section} aria-labelledby="harness-roles-heading">
          <div className={site.container}>
            <header className={styles.sectionHeader}>
              <h2 id="harness-roles-heading">
                {text("为团队的不同工作提供支持", "Support work across your team")}
              </h2>
              <p>
                {text(
                  "开箱即用支持产研与业务 8 大职能场景；底层可直接对接开源 AI-Gateway 进行模型供应与费用管控，并接收从 Solir 导出的 skybot.bundle/v1 数字员工资产包。",
                  "Ready across 8 enterprise functions. Connect your self-hosted AI-Gateway for model routing and import skybot.bundle/v1 employee packages crafted in Solir.",
                )}
              </p>
            </header>
            <div className={styles.roleChipRow}>
              {roles.map((role) => (
                <Link
                  key={role.slug}
                  href={localizeHref(`/solutions/${role.slug}`, locale)}
                  className={styles.roleChip}
                >
                  <span>{role.name}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <QuickStartSection product={product} id="harness-quickstart" />

        <section className={site.cta}>
          <div className={site.container}>
            <h2>
              {text("在企业自有环境内预约 Harness 演示与 POC", "Validate SkyMythos Harness in your VPC")}
            </h2>
            <p>
              {text(
                "支持 BYOC 私有云软件授权与全托管 SaaS（InComing），架构师团队协助评估网络边界、SSO 与试点目标。",
                "Available via BYOC software licensing today (with managed SaaS InComing). Align with our architects on boundaries, SSO, and POC goals.",
              )}
            </p>
            <div>
              <Link href={localizeHref("/poc", locale)} className={site.primaryLink}>
                <Layers size={16} aria-hidden="true" />
                {text("预约演示 / 申请 POC", "Book a Demo / POC")}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href={localizeHref("/pricing", locale)} className={site.secondaryLink}>
                {text("查看 BYOC 与 SaaS 定价", "View Pricing & Licensing")}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href={localizeHref("/security", locale)} className={site.textLink}>
                {text("查看安全合规详情", "Security & Compliance")}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
