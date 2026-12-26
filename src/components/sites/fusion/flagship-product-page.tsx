import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight, Network } from "lucide-react";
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
import { HarnessDetails } from "./harness-details";
import { HarnessHighlights } from "./harness-highlights";
import { HarnessWorkspace } from "./harness-workspace";
import harness from "./harness-page.module.css";
import { getPricingCopy } from "./pricing-data";
import { ProductPreview } from "./home-product-scenes";
import { ProductVisual } from "./product-visual";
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
    <section className={styles.heroBand} data-product={product.slug}>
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
          visual={
            <ProductPreview product="solir" locale={locale}>
              <ProductVisual product={product} locale={locale} showCaption={false} />
            </ProductPreview>
          }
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
                "选择适合你 Mac 芯片的安装包，打开本地项目，开始第一次对话。",
                "Choose the installer for your Mac, open a local project and start your first conversation.",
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
          visual={
            <ProductPreview product="ai-gateway" locale={locale}>
              <ProductVisual product={product} locale={locale} showCaption={false} />
            </ProductPreview>
          }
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
              {text("部署 Lyra 网关与控制台", "Launch your open-source LLM gateway today")}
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
              <Link href={localizeHref("/docs/lyra/deployment", locale)} className={site.secondaryLink}>
                {text("阅读部署指南", "Read Deployment Guide")}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href={localizeHref("/ai-gateway/whitepaper", locale)} className={site.textLink}>
                {text("产品白皮书", "Product Whitepaper")}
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
  const { plans } = getPricingCopy(locale);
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
      title: text("为每个任务创建隔离沙箱", "Isolated K8s / E2B Sandbox"),
      desc: text(
        "每项任务在独立沙箱运行，企业版可通过 Vault 代理使用凭据。",
        "Run each task in isolation. Enterprise adds Vault for outbound credentials.",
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
      <main id="main-content" className={harness.page}>
        <HarnessHighlights locale={locale} />
        <HarnessWorkspace locale={locale} />

        <HarnessDetails id="architecture" title={text("技术架构", "Architecture")}>
          <div className={harness.overview}>
            <article>
              <h3>{text("工作入口", "Work interfaces")}</h3>
              <p>{text("从群聊、SkyBot 或 OpenAPI 发起任务。", "Start a task from chat, SkyBot or the API.")}</p>
              <ArrowRight size={19} aria-hidden="true" />
            </article>
            <article>
              <h3>{text("控制面", "Control plane")}</h3>
              <p>{text("校验身份和权限，锁定流程与技能版本。", "Check permissions and pin workflow and skill versions.")}</p>
              <ArrowRight size={19} aria-hidden="true" />
            </article>
            <article>
              <h3>{text("隔离执行", "Isolated execution")}</h3>
              <p>{text("在沙箱中按授权调用模型与工具，保留执行记录。", "Run approved models and tools in a sandbox with an execution record.")}</p>
            </article>
          </div>
          <div className={harness.resources}>
            <Link href={localizeHref("/docs/architecture", locale)}>
              {text("阅读架构文档", "Architecture guide")} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href={localizeHref("/whitepaper", locale)}>
              {text("产品白皮书", "Whitepaper")} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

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
                    "覆盖产研与业务八类场景。团队可以参考 Solir 中验证过的角色指令配置数字员工，通过 AI-Gateway 管理模型和费用。",
                    "Cover eight business and engineering workflows. Use instructions tested in Solir to configure team agents and manage model access and costs through AI-Gateway.",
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

        </HarnessDetails>

        <HarnessDetails id="editions" title={text("版本对比", "Compare editions")}>
          <div className={harness.editions}>
            {plans.map((plan) => (
              <article key={plan.id}>
                <h3>{plan.name}</h3>
                <p>{plan.id === "community" ? text(
                  "源码可用，许可范围内免费自用。团队自行部署和维护，支持一对一会话、定时任务与隔离执行。",
                  "Source available for self-hosting. Free for uses permitted by the license. Includes direct chats, scheduled tasks and isolated execution.",
                ) : text(
                  "商业授权，按项目报价。支持多智能体群组协作、细粒度权限与审计，提供私有化部署和定制开发。",
                  "Commercial license with project-based pricing. Adds multi-agent group collaboration, granular permissions, auditing, private deployment and customization.",
                )}</p>
                <Link href={localizeHref(plan.primaryHref, locale)}>
                  {plan.primaryCta} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <div className={harness.resources}>
            <Link href={localizeHref("/pricing#comparison", locale)}>
              {text("完整功能与定价", "Full comparison and pricing")} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href={localizeHref("/docs/licensing-and-support", locale)}>
              {text("授权与支持", "Licensing and support")} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </HarnessDetails>

        <section className={harness.closing}>
          <h2>{text("想把数字员工接入哪个 IM？", "Where would you put an agent to work?")}</h2>
          <p>{text(
            "选一个团队常用的 IM，带上具体任务，一起验证接入和交付效果。",
            "Bring a team chat app and a real task to see how Harness connects and delivers.",
          )}</p>
          <div>
            <Link href={localizeHref("/poc", locale)} className={site.primaryLink}>
              {text("预约产品演示", "Book a demo")} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href={localizeHref("/pricing", locale)} className={site.secondaryLink}>
              {text("查看版本与定价", "See pricing")}
            </Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
