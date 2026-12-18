import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { CapabilityExplorer } from "./capability-explorer";
import site from "./site.module.css";
import styles from "./product-portfolio.module.css";

export function ProductPortfolioSection({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const products = [
    {
      name: "SkyMythos Harness",
      path: "/harness",
      mark: site.harnessMark,
      detail: zh ? "把团队知识和工作流程交给企业智能体" : "Give agents your team’s knowledge and workflows",
    },
    {
      name: "AI-Gateway",
      path: "/ai-gateway",
      mark: site.gatewayMark,
      detail: zh ? "通过一个接口调用多种模型，查看用量与费用" : "Connect models through one API and track spending",
    },
    {
      name: "Solir",
      path: "/solir",
      mark: site.solirMark,
      detail: zh ? "在本地分配编程任务，审查代码改动" : "Assign coding tasks and review changes locally",
    },
  ];

  return (
    <section id="about" className={styles.intro} aria-labelledby="products-heading">
      <div id="products" className={site.container + " " + styles.spread}>
        <div className={styles.story}>
          <p className={styles.byline}>{zh ? "关于 SkyMythos.ai" : "About SkyMythos.ai"}</p>
          <h2 id="products-heading">
            {zh ? "项目会结束，" : "Projects end."}<br />
            {zh ? "经验可以留下。" : "Expertise stays."}
          </h2>
          <p>
            {zh
              ? "我们为开发者和企业打造 AI 工具。团队可以把项目中的决策、规范和工作方法保留下来，交给下一位同事和智能体继续用。"
              : "We build AI tools for developers and businesses. Teams can keep the decisions, standards and techniques behind a project and share them with the next person or agent."}
          </p>
          <div className={styles.links}>
            <a href="#platform">{zh ? "查看产品架构" : "Explore the architecture"} <ArrowUpRight size={17} aria-hidden="true" /></a>
            <CapabilityExplorer locale={locale} />
          </div>
        </div>
        <nav className={styles.directory} aria-label={zh ? "全部产品" : "All products"}>
          {products.map(({ name, path, mark, detail }) => (
            <Link key={path} href={localizeHref(path, locale)}>
              <span aria-hidden="true" className={mark} />
              <span><strong>{name}</strong>{detail}</span>
              <ArrowRight strokeWidth={1.65} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
