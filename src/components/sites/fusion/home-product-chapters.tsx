import { ChartNoAxesCombined, Clock3, FolderOpen, GitPullRequest, Link2, ListFilter, MessagesSquare, PanelsTopLeft, UsersRound, Workflow } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { FlagshipSlug } from "./products-data";
import { gatewayViews } from "./gateway-preview";
import { harnessImPhase, harnessWorkspacePhase } from "./home-harness-demo";
import { solirViews } from "./solir-preview";
import styles from "./home-product-chapters.module.css";

const lyra = {
  overview: {
    Icon: ChartNoAxesCombined, zh: "用量总览", en: "Usage",
    description: {
      zh: "在 Lyra 查看请求量趋势，比较各模型的费用占比。",
      en: "See request trends and compare each model’s share of spend in Lyra.",
    },
  },
  logs: {
    Icon: ListFilter, zh: "调用日志", en: "Call logs",
    description: {
      zh: "找到一次代码评审请求，核对模型调用、用量和费用。",
      en: "Find a code review request and check its model calls, token usage and cost.",
    },
  },
  detail: {
    Icon: Workflow, zh: "模型协作", en: "Model DAG",
    description: {
      zh: "沿依赖图查看两个模型的评审意见如何汇总成一份答复。",
      en: "Follow two model responses through the DAG to the final review.",
    },
  },
  timeline: {
    Icon: Clock3, zh: "耗时分析", en: "Timeline",
    description: {
      zh: "展开时间线，比较并行评审与最终合成各花了多久。",
      en: "Compare the time spent on parallel reviews and the final synthesis.",
    },
  },
};

const solir = {
  project: {
    Icon: FolderOpen, zh: "项目工作区", en: "Project",
    description: {
      zh: "打开 Orbit，选择 Codex 或 Claude Code，先确认分支和权限。",
      en: "Open Orbit, choose Codex or Claude Code, and check the branch and permissions.",
    },
  },
  session: {
    Icon: MessagesSquare, zh: "主会话", en: "Chat",
    description: {
      zh: "在主会话里跟进重试修复，确认哪些测试还在运行。",
      en: "Check the retry fix in chat and see which tests are still running.",
    },
  },
  tasks: {
    Icon: PanelsTopLeft, zh: "任务总览", en: "Tasks",
    description: {
      zh: "在任务总览里找到等待审批的重试修复。",
      en: "Scan threads by status to find the retry fix waiting for push approval.",
    },
  },
  thread: {
    Icon: GitPullRequest, zh: "推送审批", en: "Approval",
    description: {
      zh: "核对 fix/retry 分支和变更文件数，再决定是否放行。",
      en: "Review the two changed files on fix/retry before approving the push.",
    },
  },
};

const chapters = {
  harness: [
    {
      phase: harnessWorkspacePhase, Icon: FolderOpen, zh: "项目工作区", en: "Workspace",
      description: {
        zh: "让 SkyBot 对照项目规范整理交付清单，逐项标出原文出处。",
        en: "SkyBot turns project standards into a delivery checklist with sources your team can review.",
      },
    },
    {
      phase: harnessImPhase, Icon: Link2, zh: "IM 绑定", en: "IM setup",
      description: {
        zh: "为 Managed Agent 绑定飞书、钉钉、Lark、企业微信或 Slack。",
        en: "Bind your on-call agent to Feishu, DingTalk, Lark, WeCom or Slack in Managed Agents.",
      },
    },
    {
      phase: 6, Icon: UsersRound, zh: "驻群智能体", en: "Group agents",
      description: {
        zh: "企业版支持多个智能体驻群。值守助手接收告警，排障助手核查订单。",
        en: "In Enterprise, one agent can triage alerts and delegate checks to a second agent in the group.",
      },
    },
    {
      phase: 7, Icon: MessagesSquare, zh: "群内协作", en: "Group chat",
      description: {
        zh: "企业版群组协作中，值守助手将两笔超时支付委派给排障助手核查。",
        en: "In Enterprise, the triage agent asks a second agent to investigate two payments in the Feishu group.",
      },
    },
  ],
  "ai-gateway": gatewayViews.map((view, phase) => ({ ...lyra[view], phase })),
  solir: solirViews.map((view, phase) => ({ ...solir[view], phase })),
};

const names = { harness: "Harness", "ai-gateway": "Lyra", solir: "Solir" };

export function currentChapter(product: FlagshipSlug, phase: number) {
  const entries = chapters[product];
  return entries.findLast(item => item.phase <= phase) ?? entries[0];
}

type ProductChaptersProps = {
  locale: Locale;
  product: FlagshipSlug;
  phase: number;
  onSelect: (phase: number) => void;
};

export function ProductChapters({ locale, product, phase, onSelect }: ProductChaptersProps) {
  const entries = chapters[product];
  const active = currentChapter(product, phase);
  const label = names[product] + (locale === "zh" ? " 演示场景" : " demo scenes");
  return (
    <div className={styles.chapters} data-sequence={product} role="group" aria-label={label}>
      {entries.map((item, index) => (
        <button
          key={item.phase}
          type="button"
          data-scene={index}
          aria-pressed={active === item}
          onClick={() => onSelect(item.phase)}
          onKeyDown={event => {
            if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            let next: number;
            switch (event.key) {
              case "Home": next = 0; break;
              case "End": next = entries.length - 1; break;
              case "ArrowLeft": next = (index + entries.length - 1) % entries.length; break;
              case "ArrowRight": next = (index + 1) % entries.length; break;
              default: return;
            }
            event.preventDefault();
            event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
            onSelect(entries[next].phase);
          }}
        >
          <item.Icon size={16} aria-hidden="true" />{item[locale]}
        </button>
      ))}
    </div>
  );
}
