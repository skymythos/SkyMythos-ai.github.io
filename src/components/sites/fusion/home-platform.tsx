import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import site from "./site.module.css";
import styles from "./home-platform.module.css";

export function HomePlatform({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const text = (z: string, e: string) => (zh ? z : e);

  return (
    <section id="platform" tabIndex={-1} className={styles.section} aria-labelledby="foundation-heading">
      <div className={site.container}>
        <a className={styles.collapse} href="#products">
          {text("收起架构图", "Close architecture")} <X size={16} aria-hidden="true" />
        </a>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{text("平台架构", "Platform architecture")}</p>
            <h2 id="foundation-heading">
              {text("从本地开发到企业协作", "From local tools to team workflows")}
            </h2>
          </div>
          <p className={styles.intro}>
            {text(
              "在 Solir 里验证助手指令，经团队审核后在 Harness 中复用。模型请求可通过 AI-Gateway 统一路由。",
              "Test agent instructions in Solir and review them with your team before reusing them in Harness. Route model requests through AI-Gateway.",
            )}
          </p>
        </header>

        <div className={styles.architecture}>
          <div className={styles.productGraph}>
            <article className={styles.product}>
              <div className={styles.productHeading}>
                <div>
                  <Link href={localizeHref("/solir", locale)} className={styles.productLink}>
                    Solir <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  <p>{text("本地 Agent 工作台", "Local agent workbench")}</p>
                </div>
              </div>
              <div className={styles.window}>
                <div className={styles.windowBar}>
                  <span className={styles.windowDots} aria-hidden="true"><i /><i /><i /></span>
                  <span>Solir / workspace</span>
                </div>
                <div className={styles.solirBody}>
                  <div className={styles.windowLabel}>AGENT CLI</div>
                  <div className={styles.cliRows}>
                    <div><span>›</span> Claude Code</div>
                    <div><span>›</span> Codex</div>
                    <div><span>›</span> Gemini CLI</div>
                  </div>
                  <div className={styles.exportRow}>
                    <span>{text("导出助手配置", "Export profile")}</span>
                    <code>slr agent export</code>
                  </div>
                </div>
              </div>
            </article>

            <div className={styles.connector}>
              <span className={styles.connectorLabel}>
                {text("助手指令", "Instructions")}
              </span>
              <span className={styles.wire} aria-hidden="true"><i /></span>
              <span className={styles.connectorDetail}>{text("团队审核", "Team review")}</span>
            </div>

            <article className={styles.product}>
              <div className={styles.productHeading}>
                <div>
                  <Link href={localizeHref("/harness", locale)} className={styles.productLink}>
                    SkyMythos Harness <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  <p>{text("企业 Agent 平台", "Enterprise agent platform")}</p>
                </div>
              </div>
              <div className={`${styles.window} ${styles.harnessWindow}`}>
                <div className={styles.harnessBar}>
                  <span className={styles.brandMark}>
                    <Image src="/sites/fusion/brand/logo-mark-dark.svg" alt="" width={13} height={16} unoptimized />
                  </span>
                  <strong>SkyBot</strong>
                  <span>{text("任务", "Tasks")}</span>
                  <span>{text("知识库", "Knowledge")}</span>
                </div>
                <div className={styles.harnessBody}>
                  <div className={styles.workspaceLine}>
                    <span>{text("工作空间", "WORKSPACE")}</span>
                    <span>AI Employees</span>
                  </div>
                  <div className={styles.runtimeRow}>
                    <div className={styles.runtimeMark} aria-hidden="true"><span /><span /><span /></div>
                    <div>
                      <strong>{text("隔离沙箱", "Isolated sandboxes")}</strong>
                      <span>Flows · Autopilot</span>
                    </div>
                  </div>
                  <div className={styles.governanceRow}>
                    <span>{text("企业知识", "Knowledge")}</span>
                    <span>{text("人工审批", "Approvals")}</span>
                    <span>Vault</span>
                  </div>
                </div>
              </div>
            </article>

            <div className={`${styles.connector} ${styles.bidirectional}`}>
              <span className={styles.connectorLabel}>
                {text("模型请求与响应", "Model calls")}
              </span>
              <span className={styles.wire} aria-hidden="true"><i /></span>
              <span className={styles.connectorDetail}>{text("按需接入", "Optional")}</span>
            </div>

            <article className={styles.product}>
              <div className={styles.productHeading}>
                <div>
                  <Link href={localizeHref("/ai-gateway", locale)} className={styles.productLink}>
                    AI-Gateway <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  <p>{text("模型路由与用量", "Model routing & usage")}</p>
                </div>
              </div>
              <div className={styles.window}>
                <div className={styles.windowBar}>
                  <span className={styles.gatewayGlyph} aria-hidden="true">⌘</span>
                  <span>AI-Gateway / Console</span>
                </div>
                <div className={styles.gatewayBody}>
                  <div className={styles.gatewayLabel}>
                    <span>Lyra</span>
                    <span>{text("模型路由", "MODEL ROUTING")}</span>
                  </div>
                  <div className={styles.modelRows}>
                    <div><span className={styles.modelDot} />OpenAI <span>↗</span></div>
                    <div><span className={styles.modelDot} />Anthropic <span>↗</span></div>
                    <div><span className={styles.modelDot} />Gemini <span>↗</span></div>
                  </div>
                  <div className={styles.usageRow}>{text("额度 · 用量 · 结算", "Limits · Usage · Settlement")}</div>
                </div>
              </div>
            </article>
          </div>

          <div className={styles.ecosystem}>
            <div className={styles.ecosystemTitle}>{text("Harness 连接企业工作", "Harness connects enterprise work")}</div>
            <div className={styles.integration}>
              <strong>{text("协作工具", "Collaboration")}</strong>
              <span>{text("飞书 / Slack / 代码仓库 / 企业文档", "Lark / Slack / Git repositories / Documents")}</span>
            </div>
            <div className={styles.integration}>
              <strong>{text("内部业务", "Internal systems")}</strong>
              <span>{text("工单 / 审批 / ERP / CRM", "Tickets / Approvals / ERP / CRM")}</span>
            </div>
          </div>
          <p className={styles.caption}>{text("产品架构与界面示意", "Product architecture and interface illustration")}</p>
        </div>
      </div>
    </section>
  );
}
