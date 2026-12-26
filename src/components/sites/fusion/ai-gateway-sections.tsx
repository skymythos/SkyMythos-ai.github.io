"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { lyraRepositoryUrl } from "./products-data";
import flagship from "./flagship-product.module.css";
import site from "./site.module.css";
import styles from "./ai-gateway-sections.module.css";

type RouteMode = "cost" | "latency" | "quality" | "composition";
type ArchTabKey = "community" | "cloud";

export function AiGatewayConnectionSection({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const t = (z: string, e: string) => (zh ? z : e);
  const gradientId = useId();

  const paths = [
    "M110 100C110 240 230 170 310 260",
    "M300 60V260",
    "M530 135C530 230 385 210 310 260",
    "M70 290C170 290 195 245 310 260",
    "M530 310C415 310 435 255 310 260",
  ];

  return (
    <section
      id="gw-connect"
      className={`${styles.section} ${styles.sectionAlt}`}
      aria-labelledby="gw-connect-heading"
    >
      <div className={site.container}>
        <div className={styles.connectionLayout}>
          <div>
            <p className={styles.chapterLabel}>
              <span className={styles.chapterNum}>01</span>
              <span>{t("接入多供应商", "Multi-Provider Access")}</span>
            </p>
            <h2 id="gw-connect-heading" className={styles.chapterTitle}>
              {t("所有模型，一个入口。", "All models, one gateway.")}
            </h2>
            <p className={styles.chapterDesc}>
              {t(
                "一个入口兼容 OpenAI、Anthropic、Gemini 与私有模型，密钥与路由策略统一管控。",
                "One gateway for OpenAI, Anthropic, Gemini, and private models with centralized keys and routing.",
              )}
            </p>
            <Link
              href={localizeHref("/docs/lyra/model-catalog", locale)}
              className={styles.inlineLink}
            >
              <span>{t("查看模型目录与协议兼容", "Explore model catalog & protocols")}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div
            className={styles.connectionField}
            role="img"
            aria-label={t(
              "接入示意：OpenAI、Anthropic、Gemini、开源模型和私有模型汇聚到 AI-Gateway 与 Lyra，再服务应用、Solir 与 SkyMythos Harness",
              "Connection illustration: OpenAI, Anthropic, Gemini, open-source models, and private VPC models converge into AI-Gateway & Lyra to serve applications, Solir, and SkyMythos Harness",
            )}
          >
            <svg
              className={styles.connectionMap}
              viewBox="0 0 620 490"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id={gradientId}
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="0"
                  x2="620"
                  y2="490"
                >
                  <stop stopColor="#0052d9" />
                  <stop offset="0.55" stopColor="#6366f1" />
                  <stop offset="1" stopColor="#2ba471" />
                </linearGradient>
              </defs>
              <g className={styles.connectionTraces}>
                {paths.map((d) => (
                  <path key={d} d={d} />
                ))}
                <path d="M310 295V415" />
              </g>
              <g className={styles.connectionPackets} stroke={`url(#${gradientId})`}>
                {paths.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
              <circle className={styles.connectionOrbit} cx="310" cy="264" r="93" />
              <circle
                className={`${styles.connectionOrbit} ${styles.orbitOuter}`}
                cx="310"
                cy="264"
                r="119"
              />
            </svg>

            <div className={`${styles.providerNode} ${styles.providerOpenai}`}>
              <strong>OpenAI</strong>
              <small>{t("Chat & Responses", "Chat & Responses")}</small>
            </div>
            <div className={`${styles.providerNode} ${styles.providerAnthropic}`}>
              <strong>Anthropic</strong>
              <small>{t("Messages 协议", "Messages API")}</small>
            </div>
            <div className={`${styles.providerNode} ${styles.providerGemini}`}>
              <strong>Gemini</strong>
              <small>{t("原生兼容接口", "Native Compatible")}</small>
            </div>
            <div className={`${styles.providerNode} ${styles.providerOpen}`}>
              <strong>{t("开源模型", "Open Source")}</strong>
              <small>DeepSeek · Kimi · GLM</small>
            </div>
            <div className={`${styles.providerNode} ${styles.providerPrivate}`}>
              <strong>{t("私有模型", "Private VPC")}</strong>
              <small>{t("自托管推理集群", "Self-Hosted Endpoints")}</small>
            </div>

            <div className={styles.connectionCenter}>
              <strong>AI-Gateway · Lyra</strong>
              <span>{t("统一模型入口", "Unified Gateway")}</span>
            </div>

            <div className={styles.connectionDestination}>
              {t("应用 / Solir / SkyMythos Harness", "Apps / Solir / SkyMythos Harness")}
            </div>

            <span className={styles.fieldCaption}>{t("接入架构示意", "Architecture Illustration")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AiGatewayFinOpsSection({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const t = (z: string, e: string) => (zh ? z : e);

  const headers = {
    user: t("使用者 / 成员角色", "Member / Role"),
    team: t("所属团队", "Team"),
    scenario: t("使用场景", "Workload"),
    control: t("成本管理", "Cost Control"),
  };

  const rows = [
    {
      user: t("研发工程师", "R&D Engineer"),
      team: t("产品研发", "Product Engineering"),
      scenario: t("IDE、Solir 与代码审查", "IDE, Solir & Code Review"),
      control: t("个人 Key 日限额（$30/天）", "Personal Key Cap ($30/day)"),
    },
    {
      user: t("业务运营", "Operations Lead"),
      team: t("增长与运营", "Growth & Ops"),
      scenario: t("内容生成与多模型对比", "Content & Multi-Model Eval"),
      control: t("部门月度预算上限", "Dept Monthly USD Budget"),
    },
    {
      user: t("客户支持", "Support & Success"),
      team: t("客户服务", "Customer Success"),
      scenario: t("知识检索与工单问答", "Knowledge Search & Triage"),
      control: t("成本中心实时账单", "Cost Center Ledger"),
    },
    {
      user: t("自动化流水线", "Autonomous Agent"),
      team: t("平台 CI / Harness", "Platform CI / Harness"),
      scenario: t("7×24 Autopilot 与回归测试", "24/7 Autopilot & CI Gates"),
      control: t("项目 Key 配额与正余额门控", "Project Quota & Balance Gate"),
    },
  ];

  return (
    <section id="gw-finops" className={styles.section} aria-labelledby="gw-finops-heading">
      <div className={site.container}>
        <div className={styles.chapterHeadingRow}>
          <div>
            <p className={styles.chapterLabel}>
              <span className={styles.chapterNum}>02</span>
              <span>{t("企业级员工 Token FinOps", "Enterprise Token FinOps")}</span>
            </p>
            <h2 id="gw-finops-heading" className={styles.chapterTitle}>
              {t("每一个 Token，都有清楚的归属。", "Every token accounted for.")}
            </h2>
          </div>

          <div className={styles.chapterSide}>
            <p>
              {t(
                "为成员和 API Key 设置消费上限，在控制台核对每次调用的用量与费用。",
                "Set spending limits for members and API keys, then review usage and costs in the console.",
              )}
            </p>
            <Link
              href={localizeHref("/docs/lyra/console-and-billing", locale)}
              className={styles.inlineLink}
            >
              <span>{t("了解预算与同步结算机制", "Explore budgets & sync settlement")}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={styles.finopsLedger}>
          <div className={styles.ledgerCaption}>
            <span>{t("成员 Key、预算上限与用量归属", "Member Keys, USD Caps & Cost Attribution")}</span>
          </div>
          <div
            className={styles.ledgerTableWrap}
            tabIndex={0}
            role="region"
            aria-labelledby="gw-finops-heading"
          >
            <table className={styles.ledgerTable}>
              <caption className={styles.srOnly}>
                {t(
                  "员工与项目 Token 用量归属示意，展示预算控制方式，不包含真实生产账单数据",
                  "Illustrative member and project token cost attribution table showing budget guardrails; does not represent live billing telemetry.",
                )}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{headers.user}</th>
                  <th scope="col">{headers.team}</th>
                  <th scope="col">{headers.scenario}</th>
                  <th scope="col">{headers.control}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.user}>
                    <th scope="row">
                      <span className={styles.personCell}>
                        <span className={styles.personDot} aria-hidden="true" />
                        <span>{row.user}</span>
                      </span>
                    </th>
                    <td data-label={headers.team}>{row.team}</td>
                    <td data-label={headers.scenario}>{row.scenario}</td>
                    <td data-label={headers.control}>
                      <span className={styles.ledgerTarget}>{row.control}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AiGatewayRoutingSection({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const t = (z: string, e: string) => (zh ? z : e);
  const [mode, setMode] = useState<RouteMode>("cost");

  const modes: { id: RouteMode; num: string; label: string; explanation: string }[] = [
    {
      id: "cost",
      num: "01",
      label: t("成本优先", "Cost Priority"),
      explanation: t(
        "Auto 优先选择单位成本最低且余额充足的候选模型。",
        "Auto picks the lowest-cost active model with positive balance.",
      ),
    },
    {
      id: "latency",
      num: "02",
      label: t("低延迟优先", "Low Latency"),
      explanation: t(
        "面向实时对话与 IDE 补全，优先调度至低首字延迟节点。",
        "Routes interactive chat and IDE traffic to lowest-TTFT endpoints.",
      ),
    },
    {
      id: "quality",
      num: "03",
      label: t("质量优先", "Quality Priority"),
      explanation: t(
        "面向复杂推理与长上下文，优先路由至旗舰模型并自动回退。",
        "Sends complex reasoning to flagship models with automatic fallback.",
      ),
    },
    {
      id: "composition",
      num: "04",
      label: t("多模型合成 (Composition)", "Multi-Model Composition"),
      explanation: t(
        "并行调用最多 4 个模型并由 Synthesizer 汇总，底层零重复计费。",
        "Fans out up to 4 models into a Synthesizer with zero double-billing.",
      ),
    },
  ];

  const activeMode = modes.find((m) => m.id === mode) ?? modes[0];

  const candidates: {
    id: RouteMode;
    title: string;
    detail: string;
    widePath: string;
    mobilePath: string;
  }[] = [
    {
      id: "cost",
      title: t("成本适配", "Cost-Optimized"),
      detail: t("高性价比模型 · 经济批处理", "High-efficiency tier · Batch & triage"),
      widePath: "M580 170C740 170 740 44 880 44",
      mobilePath: "M38 165C54 165 56 44 70 44",
    },
    {
      id: "latency",
      title: t("速度适配", "Latency-Optimized"),
      detail: t("低延迟节点 · 实时交互响应", "Fast edge tier · Interactive UX"),
      widePath: "M580 170C740 170 740 128 880 128",
      mobilePath: "M38 165C54 165 56 125 70 125",
    },
    {
      id: "quality",
      title: t("质量适配", "Quality-Optimized"),
      detail: t("旗舰推理模型 · 复杂分析任务", "Frontier reasoning · Complex tasks"),
      widePath: "M580 170C740 170 740 212 880 212",
      mobilePath: "M38 165C54 165 56 205 70 205",
    },
    {
      id: "composition",
      title: t("Synthesizer 合成", "Synthesizer Merge"),
      detail: t("并行聚合候选结论 · 零重复计费", "Parallel candidate synthesis · No double bill"),
      widePath: "M580 170C740 170 740 296 880 296",
      mobilePath: "M38 165C54 165 56 286 70 286",
    },
  ];

  const isPathActive = (candidateId: RouteMode) => {
    if (mode === "composition") return true;
    return mode === candidateId;
  };

  return (
    <section
      id="gw-routing"
      className={`${styles.section} ${styles.sectionAlt}`}
      aria-labelledby="gw-routing-heading"
    >
      <div className={site.container}>
        <div className={styles.chapterHeadingRow}>
          <div>
            <p className={styles.chapterLabel}>
              <span className={styles.chapterNum}>03</span>
              <span>{t("Lyra 智能路由与多模型编排", "Lyra Orchestration & Smart Routing")}</span>
            </p>
            <h2 id="gw-routing-heading" className={styles.chapterTitle}>
              {t("目标由你定义，模型交给策略。", "Define your goal. Let policy choose the model.")}
            </h2>
          </div>

          <div className={styles.chapterSide}>
            <p>
              {t(
                "用 lyra/<slug> 自动选路，或让多个模型并行作答后合成。打开调用日志，通过依赖图查看合成路径，切到时间线核对各次调用的耗时。",
                "Use lyra/<slug> for Auto routing or combine parallel answers with Composition. In Call Logs, follow the DAG to see which answers fed into synthesis. Switch to the timeline to compare durations.",
              )}
            </p>
            <Link
              href={localizeHref("/docs/lyra/lyra-models", locale)}
              className={styles.inlineLink}
            >
              <span>{t("阅读 Lyra 编排引擎文档", "Read Lyra Orchestration Docs")}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={styles.routingCard}>
          <div
            className={styles.routeControls}
            role="group"
            aria-label={t("Lyra 路由与编排策略切换", "Lyra routing and composition policy modes")}
          >
            {modes.map((item) => (
              <button
                key={item.id}
                type="button"
                className={styles.routeButton}
                aria-pressed={mode === item.id}
                onClick={() => setMode(item.id)}
              >
                <span className={styles.routeButtonNum}>{item.num}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className={styles.routingStage}>
            <svg
              className={styles.routingMapWide}
              viewBox="0 0 1120 340"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path className={styles.routingInputLine} d="M165 170H460" />
              {candidates.map((c) => {
                const active = isPathActive(c.id);
                const synth = mode === "composition" && c.id === "composition";
                return (
                  <g key={c.id}>
                    <path
                      d={c.widePath}
                      className={
                        active
                          ? synth
                            ? styles.routingPathActiveSynth
                            : styles.routingPathActive
                          : styles.routingPathBase
                      }
                    />
                    {active && (
                      <path
                        d={c.widePath}
                        className={synth ? styles.routingPacketSynth : styles.routingPacket}
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            <svg
              className={styles.routingMapMobile}
              viewBox="0 0 100 320"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path className={styles.routingInputLine} d="M12 42V140" />
              {candidates.map((c) => {
                const active = isPathActive(c.id);
                const synth = mode === "composition" && c.id === "composition";
                return (
                  <g key={c.id}>
                    <path
                      d={c.mobilePath}
                      className={
                        active
                          ? synth
                            ? styles.routingPathActiveSynth
                            : styles.routingPathActive
                          : styles.routingPathBase
                      }
                    />
                    {active && (
                      <path
                        d={c.mobilePath}
                        className={synth ? styles.routingPacketSynth : styles.routingPacket}
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            <div className={styles.routingRequest}>
              <strong>{t("业务请求", "API Request")}</strong>
              <small>model: lyra/&lt;slug&gt;</small>
            </div>

            <div className={styles.routingEngine}>
              <strong>lyra-engine</strong>
              <span>{mode === "composition" ? t("多路合成", "Composition") : t("智能路由", "Auto Routing")}</span>
            </div>

            <div className={styles.routingDestinations}>
              {candidates.map((c) => {
                const active = isPathActive(c.id);
                const synth = mode === "composition" && c.id === "composition";
                return (
                  <div
                    key={c.id}
                    className={styles.routingCandidate}
                    data-selected={active && !synth}
                    data-synth={synth}
                  >
                    <span className={styles.candidateDot} aria-hidden="true" />
                    <div>
                      <strong>{c.title}</strong>
                      <small>{c.detail}</small>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className={styles.routeExplanation} aria-live="polite">
            {activeMode.explanation}
          </p>
        </div>
      </div>
    </section>
  );
}

export function AiGatewayArchitectureTabs({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const t = (z: string, e: string) => (zh ? z : e);
  const [selected, setSelected] = useState<ArchTabKey>("community");
  const tabRefs = useRef<Record<ArchTabKey, HTMLButtonElement | null>>({
    community: null,
    cloud: null,
  });
  const baseId = useId();

  const configs: Record<
    ArchTabKey,
    {
      title: string;
      subtitle: string;
      description: string;
      environment: string;
      chip: string;
      controlPlaneRole: string;
      dataPlaneRole: string;
      note: string;
      ctaLabel: string;
      ctaHref: string;
      external?: boolean;
    }
  > = {
    community: {
      title: t("开源自托管", "Open Source"),
      subtitle: t("Docker Compose / Helm", "Self-Hosted"),
      description: t(
        "在自有服务器或 K8s 运行完整 Rust 网关、Lyra 引擎与 Go 控制面，完全掌控密钥、账本与升级。",
        "Run the full Rust gateway, Lyra engine, and Go control plane on your own infrastructure with BYOK keys.",
      ),
      environment: t("你的基础设施（Docker Compose / K8s）", "Your Infrastructure (Docker Compose / K8s)"),
      chip: "AGPL-3.0-only",
      controlPlaneRole: t("成员 Key · 供应商账本 · Lyra 发布 · PG", "Member Keys · Supplier Ledger · Lyra Console · PG"),
      dataPlaneRole: t("协议转译 · 权重选路 · Lyra 编排 · 同步回报", "Protocol Proxy · Weighted Routing · Lyra · Sync Settlement"),
      note: t(
        "Go 控制面读写 PostgreSQL · Rust 数据面通过 Redis 与内部端口 18889 协同",
        "Go Control Plane owns PostgreSQL · Rust proxies read Redis & settle via port 18889",
      ),
      ctaLabel: t("查看部署与架构文档", "Read Deployment Docs"),
      ctaHref: localizeHref("/docs/lyra/deployment", locale),
    },
    cloud: {
      title: "APIGO Cloud",
      subtitle: t("托管 MaaS 服务", "Managed MaaS"),
      description: t(
        "通过 apigo.ai 即刻接入全球主流大模型，免去供应商采购、网关运维与扩容投入。",
        "Connect directly through apigo.ai for turnkey multi-model access with zero vendor procurement or ops.",
      ),
      environment: t("APIGO Cloud 托管集群（apigo.ai）", "APIGO Cloud Managed Service (apigo.ai)"),
      chip: t("即刻可用", "Turnkey Cloud"),
      controlPlaneRole: t("云端 Workspace · 用量账单 · 模型目录", "Cloud Workspace · Consolidated Billing · Model Catalog"),
      dataPlaneRole: t("全球多模型路由 · 流式兼容 · 弹性高可用", "Global Multi-Model Routing · Streaming · Managed HA"),
      note: t(
        "统一 API 接入 · 集中采购与账单 · 可用模型以 apigo.ai 目录为准",
        "Unified API endpoint · Consolidated billing · Live catalog at apigo.ai",
      ),
      ctaLabel: t("前往 apigo.ai 云平台", "Open APIGO Cloud"),
      ctaHref: "https://apigo.ai",
      external: true,
    },
  };

  const tabOrder: ArchTabKey[] = ["community", "cloud"];
  const active = configs[selected];

  const selectTab = (key: ArchTabKey, shouldFocus = false) => {
    setSelected(key);
    const node = tabRefs.current[key];
    if (node) {
      node.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (shouldFocus) node.focus();
    }
  };

  return (
    <section
      id="gw-arch-explorer"
      className={styles.section}
      aria-labelledby="gw-arch-explorer-heading"
    >
      <div className={site.container}>
        <div className={styles.archTabsLayout}>
          <div>
            <p className={styles.chapterLabel}>
              <span className={styles.chapterNum}>04</span>
              <span>{t("清晰的控制与数据边界", "Clear Control & Data Separation")}</span>
            </p>
            <h2 id="gw-arch-explorer-heading" className={styles.chapterTitle}>
              {t("一套架构，两种运行方式。", "One architecture. Two ways to run.")}
            </h2>
            <p className={styles.chapterDesc}>
              {t(
                "Go 控制面与 Rust 数据面职责分离，开源自托管与托管云服务无缝切换。",
                "Go control plane and Rust data plane cleanly separated across self-hosted and managed cloud.",
              )}
            </p>

            <div
              role="tablist"
              aria-label={t("部署架构模式", "Deployment architecture modes")}
              className={styles.archTabList}
            >
              {tabOrder.map((key, idx) => {
                const cfg = configs[key];
                const isSelected = selected === key;
                return (
                  <button
                    key={key}
                    ref={(el) => {
                      tabRefs.current[key] = el;
                    }}
                    id={`${baseId}-tab-${key}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    className={styles.archTab}
                    onClick={() => selectTab(key)}
                    onKeyDown={(event) => {
                      let nextIdx: number | null = null;
                      if (event.key === "ArrowRight") nextIdx = (idx + 1) % tabOrder.length;
                      else if (event.key === "ArrowLeft")
                        nextIdx = (idx - 1 + tabOrder.length) % tabOrder.length;
                      else if (event.key === "Home") nextIdx = 0;
                      else if (event.key === "End") nextIdx = tabOrder.length - 1;
                      if (nextIdx !== null) {
                        event.preventDefault();
                        selectTab(tabOrder[nextIdx], true);
                      }
                    }}
                  >
                    <strong>{cfg.title}</strong>
                    <span>{cfg.subtitle}</span>
                  </button>
                );
              })}
            </div>

            <p className={styles.archTabCopy}>{active.description}</p>

            {active.external ? (
              <a
                href={active.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.inlineLink}
              >
                <span>{active.ctaLabel}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <Link href={active.ctaHref} className={styles.inlineLink}>
                <span>{active.ctaLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            )}
          </div>

          <div
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${selected}`}
            tabIndex={0}
            className={styles.archDiagramCard}
          >
            <div className={styles.diagramHeader}>
              <span className={styles.diagramEnv}>{active.environment}</span>
              <span className={styles.diagramChip}>{active.chip}</span>
            </div>

            <div className={styles.diagramStack}>
              <div className={styles.diagramLayerBox}>
                {t("业务应用 / Solir 本地工作台 / SkyMythos Harness", "Your Apps / Solir ADE / SkyMythos Harness")}
              </div>

              <div className={styles.diagramConnector}>
                <span>{t("↓ OpenAI · Anthropic · Gemini · Decision API ↓", "↓ OpenAI · Anthropic · Gemini · Decision API ↓")}</span>
              </div>

              <div className={styles.diagramCore}>
                <div className={styles.diagramPlane}>
                  <span className={styles.miniLabel}>{t("控制面", "Control Plane")}</span>
                  <strong>Go + Embedded React Console</strong>
                  <small>{active.controlPlaneRole}</small>
                </div>

                <div className={styles.diagramBridge}>
                  <span>{t("Redis 快照 ↓", "Redis ↓")}</span>
                  <span>{t("同步回报 ↑", "Sync ↑")}</span>
                </div>

                <div className={styles.diagramPlane}>
                  <span className={styles.miniLabel}>{t("数据面与编排", "Data Plane & Engine")}</span>
                  <strong>Rust tclaw-gateway + lyra-engine</strong>
                  <small>{active.dataPlaneRole}</small>
                </div>
              </div>

              <div className={styles.diagramConnector}>
                <span>{t("↓ 供应商正余额门控与权重选路 ↓", "↓ Positive Balance Gate & Weighted Dispatch ↓")}</span>
              </div>

              <div className={styles.diagramProviders}>
                <span>{t("云端商业模型", "Cloud Models")}</span>
                <span>{t("开源生态模型", "Open-Source Models")}</span>
                <span>{t("企业私有模型", "Private VPC Models")}</span>
              </div>
            </div>

            <p className={styles.diagramNote}>{active.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AiGatewayEditionsSection({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const t = (z: string, e: string) => (zh ? z : e);

  const cards = [
    {
      eyebrow: t("自主构建 · 开源版", "Self-Hosted · Open Source"),
      badge: "AGPL-3.0",
      badgeKind: "oss" as const,
      title: "AI-Gateway (Open Source)",
      summary: t(
        "在自有环境中部署 Rust 推理网关、Lyra 编排引擎和 Go 控制面。",
        "Full open-source Rust gateway, Lyra engine, and Go console deployed on your own infra.",
      ),
      bullets: [
        t("OpenAI / Anthropic / Gemini / Decision 统一代理", "Unified OpenAI, Anthropic, Gemini & Decisions proxy"),
        t("Lyra Composition 合成与 Auto 自动路由", "Lyra Composition synthesis & Auto routing"),
        t("成员 Key、美元上限与 Docker Compose 部署", "Member keys, USD caps & Docker Compose stack"),
      ],
      ctaLabel: t("前往 GitHub 仓库", "View on GitHub"),
      ctaHref: lyraRepositoryUrl,
      featured: false,
    },
    {
      eyebrow: t("托管云服务 · MaaS", "Managed Cloud · MaaS"),
      badge: "apigo.ai",
      badgeKind: "cloud" as const,
      title: "APIGO Cloud",
      summary: t(
        "免运维即刻接入全球主流大模型，提供托管高可用集群与集中账单。",
        "Turnkey managed cloud for instant multi-model access and centralized billing.",
      ),
      bullets: [
        t("统一 API 接入主流旗舰与开源模型", "Single API across frontier and open-source models"),
        t("云端 Workspace 与实时用量明细管理", "Cloud workspaces with live usage & billing"),
        t("免除多供应商开票与上游配额运维", "Zero multi-vendor procurement or quota ops"),
      ],
      ctaLabel: t("进入 apigo.ai 云平台", "Visit apigo.ai"),
      ctaHref: "https://apigo.ai",
      featured: true,
    },
  ];

  const comparisonRows = [
    {
      dim: t("运行环境", "Runtime Environment"),
      oss: t("自有服务器 / Docker / Kubernetes", "Self-hosted Docker / Kubernetes"),
      cloud: t("APIGO 托管云集群", "Managed by APIGO Cloud"),
    },
    {
      dim: t("模型接入方式", "Model Access"),
      oss: t("自带模型 Key（BYOK）与私有端点", "Bring Your Own Keys (BYOK) & private URLs"),
      cloud: t("apigo.ai 托管全球模型目录", "Managed multi-model catalog at apigo.ai"),
    },
    {
      dim: t("网关与 Lyra 编排", "Gateway & Lyra Engine"),
      oss: t("全量开源（AGPL-3.0-only）", "Full open-source stack (AGPL-3.0-only)"),
      cloud: t("云端托管运行", "Cloud-managed execution"),
    },
    {
      dim: t("身份与成本治理", "Identity & FinOps"),
      oss: t("成员 Key、USD 限额、OIDC PKCE S256", "Member keys, USD caps & OIDC PKCE S256"),
      cloud: t("云端 Workspace 与集中账单", "Cloud workspace & centralized billing"),
    },
    {
      dim: t("运维与服务保障", "Operations & Support"),
      oss: t("团队自行运维，GitHub 社区协作", "Self-operated + GitHub community"),
      cloud: t("APIGO 平台团队运营维护", "Operated by APIGO Cloud team"),
    },
  ];

  return (
    <section
      id="gw-editions"
      className={`${styles.section} ${styles.sectionAlt}`}
      aria-labelledby="gw-editions-heading"
    >
      <div className={site.container}>
        <header className={flagship.sectionHeader}>
          <p className={styles.chapterLabel}>
            <span className={styles.chapterNum}>05</span>
            <span>{t("部署路径与版本边界", "Deployment Paths & Edition Boundaries")}</span>
          </p>
          <h2 id="gw-editions-heading">
            {t("选择适合你团队的落地方式", "Choose how you deploy and scale")}
          </h2>
          <p>
            {t(
              "开源自托管或云端托管，按团队需求选择。",
              "Self-host under AGPL-3.0 or launch immediately on APIGO Cloud.",
            )}
          </p>
        </header>

        <div className={styles.editionsGrid}>
          {cards.map((card) => (
            <article
              key={card.title}
              className={`${styles.editionCard} ${card.featured ? styles.editionCardFeatured : ""}`}
            >
              <div>
                <div className={styles.editionEyebrow}>
                  <span>{card.eyebrow}</span>
                  <span
                    className={
                      card.badgeKind === "oss" ? styles.editionTagOss : styles.editionTagCloud
                    }
                  >
                    {card.badge}
                  </span>
                </div>
                <h3>{card.title}</h3>
                <p className={styles.editionSummary}>{card.summary}</p>
                <ul className={styles.editionCheckList}>
                  {card.bullets.map((bullet) => (
                    <li key={bullet}>
                      <Check size={15} aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.editionFooter}>
                <a
                  href={card.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={card.featured ? site.primaryLink : site.secondaryLink}
                >
                  <span>{card.ctaLabel}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <details className={styles.boundaryDetails}>
          <summary>
            <ChevronRight size={16} className={styles.detailsChevron} aria-hidden="true" />
            <span>{t("展开查看完整部署边界对比表", "Full Deployment & Boundary Comparison")}</span>
          </summary>
          <div
            className={styles.boundaryTableWrap}
            tabIndex={0}
            role="region"
            aria-label={t("AI-Gateway 部署版本对比表", "AI-Gateway deployment edition comparison")}
          >
            <table className={styles.boundaryTable}>
              <caption className={styles.srOnly}>
                {t(
                  "AI-Gateway 开源版与 APIGO Cloud 部署边界对比",
                  "Comparison of AI-Gateway Open Source and APIGO Cloud deployment boundaries",
                )}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{t("对比维度", "Dimension")}</th>
                  <th scope="col">{t("开源自托管 (AGPL-3.0)", "Open Source (AGPL-3.0)")}</th>
                  <th scope="col">APIGO Cloud (apigo.ai)</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.dim}>
                    <th scope="row">{row.dim}</th>
                    <td>{row.oss}</td>
                    <td>{row.cloud}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}

export function AiGatewayFaqSection({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const t = (z: string, e: string) => (zh ? z : e);

  const faqs = [
    {
      q: t(
        "开源 AI-Gateway 与托管云服务 apigo.ai 是什么关系？",
        "How does open-source AI-Gateway relate to apigo.ai?",
      ),
      a: t(
        "AI-Gateway（AGPL-3.0-only）适合在自有环境完全掌控路由与账本；apigo.ai 提供免运维的托管 MaaS 服务。两者接口兼容，可随时切换。",
        "AI-Gateway (AGPL-3.0-only) lets you self-host routing and ledgers on your own infra, while apigo.ai provides turnkey managed MaaS with compatible APIs.",
      ),
    },
    {
      q: t(
        "Lyra 多模型合成（Composition）与 Auto 自动路由是否已包含在开源仓库中？",
        "Are Lyra Composition and Auto routing included in the open-source repository?",
      ),
      a: t(
        "是的，crates/lyra-engine/ 与控制台编排界面均完整开源。你可在控制台发布 lyra/<slug> 虚拟模型，底层调用仅按实际消耗结算一次。",
        "Yes—both crates/lyra-engine/ and the console UI are open source. Publish virtual lyra/<slug> models with zero double-charging on underlying calls.",
      ),
    },
    {
      q: t(
        "“同步幂等用量结算”如何避免漏账或超额消耗？",
        "How does synchronous idempotent settlement prevent missed records or overspending?",
      ),
      a: t(
        "网关先检查供应商余额和消费上限，再预留额度并同步上报用量。相同记录重试不会重复扣费。若上游用量证据不完整，费用可能仍待核对。",
        "The gateway checks provider balances and spending limits, reserves capacity and reports usage synchronously. Retrying the same report does not charge twice. Incomplete usage evidence can leave charges pending review.",
      ),
    },
  ];

  return (
    <section
      id="gw-faq"
      className={styles.section}
      aria-labelledby="gw-faq-heading"
    >
      <div className={site.container}>
        <div className={styles.faqLayout}>
          <div className={styles.faqIntro}>
            <p className={styles.chapterLabel}>
              <span className={styles.chapterNum}>06</span>
              <span>{t("常见问题", "FAQ")}</span>
            </p>
            <h2 id="gw-faq-heading" className={styles.chapterTitle}>
              {t("开始之前。", "Before you start.")}
            </h2>
            <p>
              {t(
                "开源许可、Lyra 编排与同步结算常见解答。",
                "Key answers on licensing, Lyra routing, and USD settlement.",
              )}
            </p>
            <div className={styles.faqLinks}>
              <Link href={localizeHref("/docs/lyra", locale)} className={styles.inlineLink}>
                <span>{t("阅读完整技术文档", "Read Full Technical Docs")}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href={localizeHref("/ai-gateway/whitepaper", locale)} className={styles.inlineLink}>
                <span>{t("查看产品白皮书", "Open Product Whitepaper")}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className={styles.faqList}>
            {faqs.map((item) => (
              <details key={item.q} className={styles.faqItem}>
                <summary>
                  <ChevronRight size={16} className={styles.detailsChevron} aria-hidden="true" />
                  <span>{item.q}</span>
                </summary>
                <div className={styles.faqAnswer}>
                  <p>{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
