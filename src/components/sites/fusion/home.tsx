import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { lyraRepositoryUrl } from "./products-data";
import { HomeHero } from "./hero-motion";
import { HomePlatform } from "./home-platform";
import { ProductPortfolioSection } from "./product-portfolio";
import { SiteMotionProvider } from "./site-motion";
import { SiteShell } from "./site-shell";
import { RoleSolutionsPreview } from "./solutions-preview";
import site from "./site.module.css";
import styles from "./home.module.css";

function HomeEnterprise({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <section className={styles.enterprise} id="governance" aria-labelledby="security-timeline-heading">
      <div className={site.container}>
        <div className={styles.copy} id="pricing-overview-title">
          <h2 id="security-timeline-heading">{zh ? "在自有环境中运行 Harness" : "Run Harness on your infrastructure"}</h2>
          <p>
            {zh
              ? "团队可以自行部署 Skyloom 社区版，运行研发流程与隔离任务。需要凭据治理、跨团队协作或业务系统集成时，可选择企业版私有化部署与定制。"
              : "Self-host Skyloom Community to run workflows in isolated sandboxes. Choose Skyloom Enterprise for a tailored private deployment with credential controls, group collaboration and custom integrations."}
          </p>
        </div>
        <div className={styles.actions}>
          <Link href={localizeHref("/security", locale)}>{zh ? "了解安全合规" : "Explore security"} <ArrowRight size={16} /></Link>
          <Link href={localizeHref("/pricing", locale)}>{zh ? "对比版本与定价" : "Compare editions and pricing"} <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

function HomeResources({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const books = [
    { href: "/whitepaper", name: "Harness", logo: "logo-lockup" },
    { href: "/ai-gateway/whitepaper", name: "Lyra Gateway", logo: "logo-lockup-dark" },
  ];
  return (
    <section className={styles.resources} id="developers" aria-labelledby="resources-heading">
      <div className={site.container}>
        <div>
          <h2 id="resources-heading">{zh ? "开发者资源" : "Developer resources"}</h2>
          <p>
            {zh
              ? "Skyloom 社区版提供源码，适用于许可范围内的自部署。Solir 和 Lyra 网关已开源，欢迎在 GitHub 上参与开发。"
              : "Skyloom Community is available for self-hosting under its source-available license. Solir and the Lyra gateway are open source. Join development on GitHub."}
          </p>
          <div className={styles.links}>
            <Link href={localizeHref("/docs/licensing-and-support#editions", locale)}>{zh ? "Skyloom 版本说明" : "Skyloom editions"} <ArrowRight size={16} /></Link>
            <a href="https://github.com/SkyMythos-ai/skybot">Solir <ArrowUpRight size={16} /></a>
            <a href={lyraRepositoryUrl}>AI-Gateway <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className={styles.books}>
          {books.map(({ href, name, logo }) => (
            <Link key={name} href={localizeHref(href, locale)}>
              <Image unoptimized src={"/sites/fusion/brand/" + logo + ".svg"} width={140} height={36} alt="" />
              <strong>{name}</strong>
              <span>{zh ? "产品白皮书" : "Product whitepaper"}</span>
              {href === "/whitepaper" ? (
                <Image unoptimized src="/sites/fusion/brand/logo-mark-dark.svg" width={256} height={306} alt="" />
              ) : (
                <span className={styles.lyraCover} aria-hidden="true" />
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeContact({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <section className={styles.contact} id="contact" aria-labelledby="contact-heading">
      <div className={site.container}>
        <div className={styles.copy}>
          <h2 id="contact-heading">{zh ? "从一项真实任务开始" : "Start with a real task"}</h2>
          <p>
            {zh
              ? "告诉我们团队现在怎么工作。演示时，我们会一起看哪些步骤可以交给 AI，哪些决策需要人来确认。"
              : "Bring a task your team handles today. We’ll explore where AI can help and where your team should make the call."}
          </p>
          <div className={styles.actions}>
            <Link href={localizeHref("/poc", locale)}>{zh ? "预约产品演示" : "Book a demo"} <ArrowRight size={16} /></Link>
            <a href="mailto:support@skymythos.ai">{zh ? "联系团队" : "Contact the team"} <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className={styles.signature} aria-hidden="true">
          <Image unoptimized loading="eager" src="/sites/fusion/brand/logo-mark-dark.svg" width={256} height={306} alt="" />
        </div>
      </div>
    </section>
  );
}

export function FusionHome({ locale = "en" }: { locale?: Locale }) {
  return (
    <SiteShell>
      <SiteMotionProvider>
        <main id="main-content" className={styles.home}>
          <HomeHero locale={locale} />
          <ProductPortfolioSection locale={locale} />
          <HomePlatform locale={locale} />
          <RoleSolutionsPreview locale={locale} />
          <HomeEnterprise locale={locale} />
          <HomeResources locale={locale} />
          <HomeContact locale={locale} />
        </main>
      </SiteMotionProvider>
    </SiteShell>
  );
}
