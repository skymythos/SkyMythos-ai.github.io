import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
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
          <h2 id="security-timeline-heading">{zh ? "将 Harness 部署在自有云上" : "Run Harness in your own cloud"}</h2>
          <p>
            {zh
              ? "沿用企业现有的云基础设施。由你的团队决定谁能使用哪些模型，哪些任务需要隔离运行，哪些操作必须由人确认。"
              : "Deploy Harness in your cloud. Your team decides which models people can use, which tasks run in isolation and which actions need human approval."}
          </p>
        </div>
        <div className={styles.actions}>
          <Link href={localizeHref("/security", locale)}>{zh ? "了解安全合规" : "Explore security"} <ArrowRight size={16} /></Link>
          <Link href={localizeHref("/pricing", locale)}>{zh ? "部署与定价" : "Deployment and pricing"} <ArrowRight size={16} /></Link>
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
          <h2 id="resources-heading">{zh ? "和开发者一起做开源" : "Built with the open-source community"}</h2>
          <p>
            {zh
              ? "Solir 和 AI-Gateway 都已开源。你可以从白皮书了解设计思路，在自己的环境里运行代码，也可以在 GitHub 上和我们一起改进产品。"
              : "Solir and AI-Gateway are open source. Read about the design, run the code on your own infrastructure or help shape the next release."}
          </p>
          <div className={styles.links}>
            <Link href={localizeHref("/docs", locale)}>{zh ? "产品文档" : "Documentation"} <ArrowRight size={16} /></Link>
            <a href="https://github.com/SkyMythos-ai/skybot">Solir <ArrowUpRight size={16} /></a>
            <a href="https://github.com/apigo-labs/ai-gateway">AI-Gateway <ArrowUpRight size={16} /></a>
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
