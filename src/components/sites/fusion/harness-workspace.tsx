"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpenText,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  ClipboardList,
  Expand,
  FolderLock,
  GitPullRequest,
  KeyRound,
  MessageCircleMore,
  RotateCcw,
  Server,
  ShieldCheck,
  SquareTerminal,
} from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { HarnessLightbox } from "./harness-lightbox";
import { harnessDemoImage } from "./harness-media";
import { productScreen } from "./product-screens";
import styles from "./harness-workspace.module.css";

type ImageName =
  | "employee"
  | "usage"
  | "automations"
  | "skybot-project-workspace"
  | "tasks-execution-dag"
  | "knowledge-lightrag-citation"
  | "employees-skill-upgrade"
  | "autopilot-mcp-approval"
  | "roles-matrix";

type View = { name: ImageName; title: string };

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function InfoLink({ href, label, locale }: { href: string; label: string; locale: Locale }) {
  return (
    <Link className={styles.textLink} href={localizeHref(href, locale)}>
      {label}
      <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}

function ProductShot({
  locale,
  view,
  onOpen,
  src,
}: {
  locale: Locale;
  view: View;
  onOpen: () => void;
  src?: string;
}) {
  const dimensions =
    view.name === "employee" || view.name === "usage"
      ? { width: 2160, height: 1312 }
      : view.name === "roles-matrix"
        ? { width: 2430, height: 1440 }
        : { width: 2880, height: 1800 };

  return (
    <button
      type="button"
      className={styles.productShot}
      onClick={onOpen}
      aria-label={`${locale === "zh" ? "放大查看" : "Open screen"} · ${view.title}`}
    >
      <Image src={src ?? harnessDemoImage(locale, view.name)} alt={view.title} {...dimensions} unoptimized />
      <span>
        <Expand size={15} aria-hidden="true" />
        {view.title}
      </span>
    </button>
  );
}

function Scenes({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const text = (cn: string, en: string) => (zh ? cn : en);
  const [index, setIndex] = useState(0);
  const [view, setView] = useState<View | null>(null);
  const dark = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.dataset.theme === "dark",
    () => false,
  );
  const imageFor = (name: ImageName) =>
    name === "skybot-project-workspace" && dark
      ? productScreen("harness", locale).dark
      : harnessDemoImage(locale, name);
  const tabs = useRef<HTMLDivElement>(null);
  const choices: {
    label: string;
    title: string;
    body: string;
    href: string;
    image: ImageName;
    caption: string;
    icon: typeof MessageCircleMore;
  }[] = [
    {
      label: text("数字员工", "Employees"),
      title: text("为反馈归因专员明确职责", "Set up a customer feedback analyst"),
      body: text(
        "在数字员工里写下分类规则、证据要求和处理边界，选择模型与技能。先在 SkyBot 里试做，再决定是否创建托管智能体。",
        "Describe how to classify feedback, what to cite and when to ask for help. Select a model and skills, then try the role in SkyBot before creating a managed agent.",
      ),
      href: "/docs/employees",
      image: "employee",
      caption: text("数字员工 · 客户反馈归因专员", "AI Employees · Customer feedback analyst"),
      icon: MessageCircleMore,
    },
    {
      label: text("项目协作", "Projects"),
      title: text("从项目资料中整理上线清单", "Build a rollout checklist in SkyBot"),
      body: text(
        "把交付规范放在项目工作区，让 SkyBot 按条款整理核对项、验收依据和出处。生成的清单和原始资料可以在同一个项目里查看。",
        "Ask SkyBot to turn a rollout policy into a checklist with acceptance criteria and section references. Keep the source and the generated file in one project.",
      ),
      href: "/docs/projects",
      image: "skybot-project-workspace",
      caption: text("SkyBot · 项目工作区", "SkyBot · Project workspace"),
      icon: ClipboardList,
    },
    {
      label: text("研发交付", "Engineering"),
      title: text("把修复建议交给同事评审", "Get a fix ready for code review"),
      body: text(
        "在授权的仓库里，从复现问题、修改代码到运行测试，逐步查看执行记录。团队收到变更和验证结果后，再决定是否合并。",
        "Reproduce the issue, update the code and run tests in an authorized repository. Review the changes and test results before deciding whether to merge.",
      ),
      href: "/docs/practice-git-delivery",
      image: "tasks-execution-dag",
      caption: text("任务 · 研发交付流程", "Tasks · Engineering workflow"),
      icon: GitPullRequest,
    },
    {
      label: text("知识协作", "Knowledge"),
      title: text("问到一个答案，也找到出处", "Get an answer you can verify"),
      body: text(
        "在 SkyBot 中查询团队知识库。答案附上文档名和引用段落，遇到关键决策，可以回到原文逐条核对。",
        "Ask SkyBot to search the team knowledge base. It cites the documents and passages so you can check the details before making a decision.",
      ),
      href: "/docs/knowledge",
      image: "knowledge-lightrag-citation",
      caption: text("知识库 · 检索与引用", "Knowledge · Search and citations"),
      icon: BookOpenText,
    },
    {
      label: text("自动化", "Automation"),
      title: text("周一开会前，周报已经备好", "Start Monday with a feedback brief"),
      body: text(
        "使用已授权的工作区资源，每周一早上 9 点自动汇总客户反馈，按影响范围整理问题和出处，列出需要产品团队确认的事项。",
        "Use authorized workspace resources to prepare a customer feedback brief every Monday at 9 a.m. Group issues by impact, cite the sources and flag questions for product review.",
      ),
      href: "/docs/practice-daily-briefing",
      image: "automations",
      caption: text("自动化 · 定时任务", "Automations · Scheduled runs"),
      icon: CalendarDays,
    },
  ];
  const selected = choices[index];

  function move(event: KeyboardEvent<HTMLButtonElement>) {
    const next: Record<string, number> = {
      ArrowLeft: (index + choices.length - 1) % choices.length,
      ArrowRight: (index + 1) % choices.length,
      Home: 0,
      End: choices.length - 1,
    };
    const target = next[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setIndex(target);
    tabs.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[target]?.focus();
  }

  return (
    <section id="scenes" className={`${styles.scenes} ${styles.wrap}`} data-locale={locale}>
      <h2 className={styles.sectionTitle}>{text("走进 Harness 工作台", "Explore the Harness workspace")}</h2>
      <div className={styles.sceneTabs} ref={tabs} role="tablist" aria-label={text("工作场景", "Use cases")}>
        {choices.map((choice, i) => {
          const Icon = choice.icon;
          return (
            <button
              type="button"
              key={choice.image}
              id={`harness-case-${i}`}
              role="tab"
              aria-controls="harness-example"
              aria-selected={i === index}
              tabIndex={i === index ? 0 : -1}
              onKeyDown={move}
              onClick={() => setIndex(i)}
            >
              <Icon size={18} aria-hidden="true" />
              {choice.label}
            </button>
          );
        })}
      </div>
      <div
        id="harness-example"
        role="tabpanel"
        aria-labelledby={`harness-case-${index}`}
        tabIndex={0}
        className={styles.sceneBody}
      >
        <div className={styles.sceneDescription} key={`text-${selected.image}`}>
          <h3>
            {zh && selected.title.includes("，") ? (
              <>
                {selected.title.split("，")[0]}，<span>{selected.title.split("，")[1]}</span>
              </>
            ) : (
              selected.title
            )}
          </h3>
          <p>{selected.body}</p>
          <InfoLink href={selected.href} label={text("阅读实践指南", "Read the guide")} locale={locale} />
        </div>
        <div className={styles.sceneVisual} key={`screen-${selected.image}`}>
          <ProductShot
            locale={locale}
            view={{ name: selected.image, title: selected.caption }}
            src={imageFor(selected.image)}
            onOpen={() => setView({ name: selected.image, title: selected.caption })}
          />
        </div>
      </div>
      {view && (
        <HarnessLightbox
          locale={locale}
          src={imageFor(view.name)}
          title={view.title}
          onClose={() => setView(null)}
        />
      )}
    </section>
  );
}

function Learning({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const text = (cn: string, en: string) => (zh ? cn : en);
  const [applied, setApplied] = useState(false);
  const [open, setOpen] = useState(false);
  const view: View = {
    name: "employees-skill-upgrade",
    title: text("数字员工 · 训练与改进", "AI Employees · Training"),
  };

  return (
    <section id="learning" className={styles.train}>
      <div className={`${styles.wrap} ${styles.trainLayout}`}>
        <div className={styles.trainText}>
          <h2 className={styles.sectionTitle}>
            {text("让数字员工学会团队的做法", "Teach the role how your team works")}
          </h2>
          <p>
            {text(
              "选取一份验收过的工作记录，审阅建议后再更新员工指令。已发布的托管智能体需要重新导入变更并发布。",
              "Review a suggestion from verified work before you update the employee’s instructions. To change a live managed agent, import the update and publish a new version.",
            )}
          </p>
          <div className={styles.changeExample}>
            <small>{text("训练示例 · 客户反馈归因专员", "Example · Customer feedback analyst")}</small>
            <b aria-live="polite">
              {applied
                ? text("已确认示例更新", "Example update confirmed")
                : text("建议补充一条引用规则", "Suggested citation rule")}
            </b>
            <p>
              {text(
                "引用产品规范时，标明来源和版本。缺少依据的结论需要人工确认。",
                "When citing product specifications, include the source and version. Findings without supporting evidence require human review.",
              )}
            </p>
            <button type="button" className={styles.textLink} onClick={() => setApplied(!applied)}>
              {applied ? <RotateCcw size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />}
              {applied ? text("重置示例", "Reset example") : text("确认采用建议", "Accept suggestion")}
            </button>
          </div>
        </div>
        <ProductShot locale={locale} view={view} onOpen={() => setOpen(true)} />
      </div>
      {open && (
        <HarnessLightbox
          locale={locale}
          src={harnessDemoImage(locale, view.name)}
          title={view.title}
          onClose={() => setOpen(false)}
        />
      )}
    </section>
  );
}

function Governance({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const text = (cn: string, en: string) => (zh ? cn : en);
  const [index, setIndex] = useState(0);
  const [view, setView] = useState<View | null>(null);
  const details: {
    label: string;
    body: string;
    image?: ImageName;
    caption: string;
    href: string;
    icon: typeof ShieldCheck;
  }[] = [
    {
      label: text("关键操作，由人确认", "Human approval for sensitive actions"),
      body: text(
        "需要审批的工具调用会先停下来。负责人可以查看工具、参数和会话，再决定允许或拒绝。",
        "Tool calls that require approval pause while a reviewer checks the tool, parameters and session before allowing or denying the request.",
      ),
      image: "autopilot-mcp-approval",
      caption: text("工具调用审批", "Tool call approval"),
      href: "/docs/autopilot",
      icon: ShieldCheck,
    },
    {
      label: text("按角色分配权限", "Access by role"),
      body: text(
        "共享数字员工时，成员各自的授权保持独立。IM 中以个人身份委托工具调用仅支持飞书和 Lark，需完成绑定授权；无人值守的定时和委派执行不支持个人委托。",
        "Sharing an AI employee keeps member permissions separate. In chat, delegated tool calls on a member’s behalf require a linked and authorized Feishu or Lark account. Unattended scheduled and delegated runs do not support personal delegation.",
      ),
      image: "roles-matrix",
      caption: text("角色与权限矩阵", "Roles and permissions"),
      href: "/docs/roles-permissions",
      icon: KeyRound,
    },
    {
      label: text("追踪执行过程与费用", "Trace activity and costs"),
      body: text(
        "按会话查看运行记录，核对模型用量和费用估算，定位时间和预算花在了哪里。",
        "Inspect session records, model usage and cost estimates to see where your team spends time and budget.",
      ),
      image: "usage",
      caption: text("用量与费用估算", "Usage and estimated costs"),
      href: "/docs/observability",
      icon: ChartNoAxesCombined,
    },
    {
      label: text("在自己的环境中部署", "Deploy in your environment"),
      body: text(
        "在企业环境部署 Harness，按需配置隔离沙箱、模型服务和网络访问范围。",
        "Deploy Harness on your infrastructure and configure sandbox isolation, model providers and network access.",
      ),
      caption: text("部署架构", "Deployment architecture"),
      href: "/docs/private-deployment",
      icon: Server,
    },
  ];
  const selected = details[index];

  return (
    <section id="governance" className={`${styles.gov} ${styles.wrap}`}>
      <div className={styles.govText}>
        <h2 className={styles.sectionTitle}>
          {text("交给 AI 做，", "Delegate work. ")}
          <span>{text("决定权留给团队", "Keep control.")}</span>
        </h2>
        <div className={styles.governList}>
          {details.map((detail, i) => {
            const Icon = detail.icon;
            return (
              <div key={detail.href} className={styles.governItem}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={i === index}
                    aria-disabled={i === index}
                    aria-controls={`harness-policy-${i}`}
                    onClick={() => setIndex(i)}
                  >
                    <Icon size={19} aria-hidden="true" />
                    {detail.label}
                    <ChevronDown size={17} aria-hidden="true" />
                  </button>
                </h3>
                <div id={`harness-policy-${i}`} hidden={i !== index}>
                  <p>{detail.body}</p>
                  <InfoLink href={detail.href} label={text("查看文档", "Read the docs")} locale={locale} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className={styles.govArt} key={index}>
        {selected.image ? (
          <button
            type="button"
            className={styles.govScreen}
            onClick={() => {
              if (selected.image) setView({ name: selected.image, title: selected.caption });
            }}
            aria-label={`${text("放大查看", "Open screen")} · ${selected.caption}`}
          >
            <Image
              src={harnessDemoImage(locale, selected.image)}
              alt={selected.caption}
              width={selected.image === "roles-matrix" ? 2430 : selected.image === "usage" ? 2160 : 2880}
              height={selected.image === "roles-matrix" ? 1440 : selected.image === "usage" ? 1312 : 1800}
              unoptimized
            />
            <span>
              <Expand size={16} aria-hidden="true" />
              {selected.caption}
            </span>
          </button>
        ) : (
          <div className={styles.deploy}>
            <Server size={32} aria-hidden="true" />
            <h3>{text("企业环境", "Your environment")}</h3>
            <div>
              <ShieldCheck size={19} aria-hidden="true" />
              {text("控制面 · 身份与策略", "Control plane · Identity and policy")}
            </div>
            <ArrowDown size={20} aria-hidden="true" />
            <div>
              <SquareTerminal size={19} aria-hidden="true" />
              {text("执行面 · 隔离沙箱", "Execution plane · Isolated sandbox")}
            </div>
            <ArrowDown size={20} aria-hidden="true" />
            <div>
              <FolderLock size={19} aria-hidden="true" />
              {text("授权资源 · 模型、工具与数据", "Approved resources · Models, tools and data")}
            </div>
          </div>
        )}
      </div>
      {view && (
        <HarnessLightbox
          locale={locale}
          src={harnessDemoImage(locale, view.name)}
          title={view.title}
          onClose={() => setView(null)}
        />
      )}
    </section>
  );
}

export function HarnessWorkspace({ locale }: { locale: Locale }) {
  return (
    <>
      <Scenes locale={locale} />
      <Learning locale={locale} />
      <Governance locale={locale} />
    </>
  );
}
