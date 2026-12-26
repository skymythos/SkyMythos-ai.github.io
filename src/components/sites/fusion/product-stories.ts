import {
  Network,
  ListFilter,
  ChartNoAxesCombined,
  GanttChart,
  FolderGit2,
  MessageSquareText,
  PanelsTopLeft,
  GitPullRequest,
} from "lucide-react";

export type StoryProduct = "lyra" | "solir";

export function getProductStory(product: StoryProduct, zh: boolean) {
  const t = (c: string, e: string) => (zh ? c : e);
  const lyra = product === "lyra";
  const tour = lyra
    ? [
        [
          t("用量总览", "Overview"),
          t("从费用看模型用量", "Check spend across models"),
          t(
            "在控制台对照请求趋势和各模型的费用占比。要核对其中一次评审，可以打开调用日志。",
            "Compare request trends and spend by model. Open Call Logs to look up an individual review.",
          ),
        ],
        [
          t("调用日志", "Call logs"),
          t("找到这次代码评审", "Find a single review"),
          t(
            "按请求 ID 或模型名查找 lyra/review。打开执行详情，核对总费用和耗时。",
            "Look up lyra/review by request ID or model name. Open the execution details to check the total cost and duration.",
          ),
        ],
        [
          t("模型协作", "Model DAG"),
          t("看两份意见如何汇总", "Trace the two reviews"),
          t(
            "Claude 和 Gemini 两个示例模型各自评审同一份代码。等两份意见都返回后，合成模型再给出一份答复。",
            "Two example models review the same code independently. Once both responses arrive, the synthesizer combines their findings into one reply.",
          ),
        ],
        [
          t("时间线", "Timeline"),
          t("还原这 4 秒的执行过程", "Account for all four seconds"),
          t(
            "两个候选模型并行执行。合成模型在第 2.30 秒开始，用了 1.70 秒。对照时间线可以看出哪些调用互相等待。",
            "The candidates run in parallel. Synthesis starts at 2.30 s and takes another 1.70 s. The timeline shows where one call waits for another.",
          ),
        ],
      ]
    : [
        [
          t("打开项目", "Project"),
          t("确认工作目录和智能体", "Choose the project and agent"),
          t(
            "打开本地 Orbit 项目，核对 main 分支，选择已经连接的 Claude Code 或 Codex。先在只读主会话里排查重复请求。",
            "Open the local Orbit project, check the main branch and choose a connected CLI. Start by asking about duplicate requests in the read-only main chat.",
          ),
        ],
        [
          t("主会话", "Chat"),
          t("把修复和测试分开", "Split the fix from the tests"),
          t(
            "在主会话里了解问题，再新建可写线程。Codex 负责修复请求重试逻辑，Claude Code 在独立工作区补边界测试。",
            "Investigate in the main chat, then open writable threads. Codex fixes the retry logic while Claude Code adds tests in a separate working copy.",
          ),
        ],
        [
          t("任务总览", "Tasks"),
          t("找出需要你处理的任务", "Find what needs attention"),
          t(
            "任务总览里有 7 个活跃线程。边界测试仍在运行，在“需我处理”里查看等待批准的分支推送。",
            "Seven threads are active. Edge case tests are running. Open the retry fix under Needs Action to review the push request.",
          ),
        ],
        [
          t("推送审批", "Approval"),
          t("推送前核对分支与改动", "Check the branch before a push"),
          t(
            "fix/retry 改了 2 个文件，新增 21 行、删除 7 行。查看变更和测试状态后，再决定是否允许推送。",
            "The fix/retry branch changes two files, with 21 additions and 7 deletions. Review the changes and test status before deciding whether to allow the push.",
          ),
        ],
      ];
  const slides = lyra
    ? [
        {
          icon: Network,
          tab: t("统一接入", "Gateway"),
          a: t("一个网关", "One gateway,"),
          b: t("连接多种模型", "many models"),
          desc: t(
            "通过 Lyra 接入 OpenAI、Anthropic 和 Gemini。评审代码时，让两个模型独立检查，再把建议合成一份答复。",
            "Connect OpenAI, Anthropic and Gemini through Lyra. Have two models review code in parallel and a third combine their findings.",
          ),
          shot: 0,
          tag: "lyra/review",
          status: t("2 个候选 · 1 个合成", "2 candidates · 1 synthesizer"),
          value: "4.00 s",
        },
        {
          icon: ListFilter,
          tab: t("调用追踪", "Call logs"),
          a: t("一次请求", "One request,"),
          b: t("查清每笔费用", "every cost"),
          desc: t(
            "用请求 ID 找到一次代码评审，查看它调用了哪些模型，每次用了多少 Token、花了多少钱。",
            "Look up a review by request ID to see which models ran, how many tokens they used and what each call cost.",
          ),
          shot: 1,
          tag: "lyra/review",
          status: t("3 次模型调用 · 5,060 Token", "3 model calls · 5,060 tokens"),
          value: "$0.04182",
        },
        {
          icon: ChartNoAxesCombined,
          tab: t("模型协作", "Composition"),
          a: t("两个模型并行", "Two reviews,"),
          b: t("汇成一份评审", "one answer"),
          desc: t(
            "在组合模式下并行收集候选回答，再交给合成模型。打开依赖图，就能看到最终答复用了哪些结果。",
            "Run several candidates in parallel with Composition. The dependency graph shows which responses fed the final answer.",
          ),
          shot: 2,
          tag: t("合成回答", "Synthesis"),
          status: "gpt-example",
          value: "1.70 s",
        },
        {
          icon: GanttChart,
          tab: t("耗时分析", "Timeline"),
          a: t("慢在哪一步", "Where did the"),
          b: t("看时间线就知道", "time go?"),
          desc: t(
            "对照每次调用的起止时间，分清并行评审和后续合成各花了多久。",
            "Compare start and end times to see how much time went into parallel reviews and how much went into synthesis.",
          ),
          shot: 3,
          tag: t("评审耗时", "Review duration"),
          status: t("合成开始于 2.30 s", "Synthesis starts at 2.30 s"),
          value: "4.00 s",
        },
      ]
    : [
        {
          icon: PanelsTopLeft,
          tab: t("并行开发", "Parallel work"),
          a: t("让编程智能体", "Coding agents,"),
          b: t("分头开发和测试", "side by side"),
          desc: t(
            "在同一个本地项目里，用 Codex 修复代码，让 Claude Code 补测试。打开任务总览，随时查看进度和待审批的改动。",
            "Run Codex on a fix while Claude Code writes tests in the same local project. Track both threads and their approvals in one workspace.",
          ),
          shot: 2,
          tag: t("请求重试策略", "Retry policy"),
          status: "Codex  ·  fix/retry",
          value: t("待审批", "Pending"),
        },
        {
          icon: FolderGit2,
          tab: t("项目工作区", "Workspace"),
          a: t("选好项目", "Pick a project,"),
          b: t("再选编程助手", "then an agent"),
          desc: t(
            "打开本地仓库，确认工作目录和起始分支。选择已连接的编程助手，从只读分析开始。",
            "Open a local repository, confirm the directory and branch, then choose an installed agent to investigate in read-only mode.",
          ),
          shot: 0,
          tag: "Orbit",
          status: "~/Projects/orbit",
          value: "main",
        },
        {
          icon: MessageSquareText,
          tab: t("主会话", "Main chat"),
          a: t("回到主会话", "One chat for"),
          b: t("跟进各项进展", "every update"),
          desc: t(
            "在项目里追问修复进度，对照右侧摘要查看线程改动。助手给出的下一步建议，可以先改好再发送。",
            "Ask for a progress update. Compare the reply with thread changes in the summary, then edit the suggested follow-up before sending.",
          ),
          shot: 1,
          tag: t("下一步建议", "Suggested next step"),
          status: t("先看看接口文档的改动", "Review the API docs"),
          value: "Tab",
        },
        {
          icon: GitPullRequest,
          tab: t("推送审批", "Approvals"),
          a: t("分支推送前", "Review changes"),
          b: t("由你核对改动", "before a push"),
          desc: t(
            "打开待审批线程，核对分支、文件变更和执行工具，再决定是否让智能体推送。",
            "Open a pending thread to inspect its branch, file changes and agent before deciding whether to allow the push.",
          ),
          shot: 3,
          tag: "fix/retry",
          status: t("修改 2 个文件", "2 files changed"),
          value: "+21  −7",
        },
      ];
  const faq = lyra
    ? [
        [
          t("接入时要改哪些配置？", "What changes when I connect an app?"),
          t(
            "选用与应用匹配的兼容协议，把 API 地址指向网关，换成网关签发的密钥，指定已配置的模型。可以先用测试请求确认返回格式。",
            "Choose a compatible protocol, point the API base URL at your gateway, use a gateway key and specify a configured model. Send a test request to check the response format.",
          ),
          "quick-start",
        ],
        [
          t("组合调用会重复计费吗？", "Is a composed request billed twice?"),
          t(
            "按实际发生的候选和合成调用分别计算用量。日志中的父请求汇总这些费用，不会再按汇总金额收一次。网关会先预留额度，同一条用量记录重试上报不会重复扣费。记录不完整时仍需核对。",
            "Usage is calculated for each candidate and synthesizer call. The parent request summarizes those charges without billing the total again. The gateway reserves funds first. Retrying the same usage report does not charge twice. Incomplete records may require review.",
          ),
          "console-and-billing",
        ],
        [
          t("如何限制团队开销？", "How do I limit team spend?"),
          t(
            "可按成员和 API 密钥设置美元额度。追踪异常开销时，先对照成员用量和模型费用，再按请求查看明细。",
            "Set USD limits for members and API keys. Compare member and model spend, then inspect individual requests to investigate unexpected charges.",
          ),
          "console-and-billing",
        ],
        [
          t("能在自己的环境中部署吗？", "Can I run Lyra on my infrastructure?"),
          t(
            "可以。Lyra 采用 AGPL-3.0-only 许可。你可以自托管 Rust 网关和 Go 控制台，自行管理供应商、路由和用量，也可以选用 APIGO Cloud 托管服务。",
            "Yes. Self-host the AGPL-3.0-only Rust gateway and Go console to manage providers, routing and usage, or use the managed service from APIGO Cloud.",
          ),
          "deployment",
        ],
      ]
    : [
        [
          t("需要先安装编程助手吗？", "Do I need an installed coding agent?"),
          t(
            "需要。先在电脑上安装并登录受支持的 CLI，再在 Solir 中发现或手动连接它。可选的模型和推理级别由当前助手决定。",
            "Yes. Install and sign in to a supported CLI on your computer, then discover or connect it in Solir. The agent determines the available models and reasoning levels.",
          ),
          "quick-start",
        ],
        [
          t("多个线程如何避免互相覆盖？", "How do I keep edits separate?"),
          t(
            "用只读主会话讨论计划。开始编辑时新建可写线程，确认工作区起点和要带入的文件，使用独立的 Git Worktree 处理修改。",
            "Plan in the read-only main chat. For edits, open a writable thread, review its starting point and files, and work in a separate Git worktree.",
          ),
          "workspace-and-clis",
        ],
        [
          t("本地运行时，代码会发给模型商吗？", "Does code leave my computer?"),
          t(
            "会话历史保存在本机。连接的助手可能会把消息、文件或代码发送给模型提供商，具体取决于助手的配置和操作。",
            "History stays on your computer. Your connected agent may send messages, files or code to its model provider, depending on its configuration and actions.",
          ),
          "sandbox-and-approvals",
        ],
        [
          t("可以在手机上安装吗？", "Can I install Solir on my phone?"),
          t(
            "目前提供 macOS 安装包，支持 Apple Silicon 和 Intel 芯片。手机上可以查看产品演示和安装指南。",
            "Installers are currently available for Apple Silicon and Intel Macs. You can explore the demo and read the installation guide on your phone.",
          ),
          "quick-start",
        ],
      ];
  return { slides, tour, faq };
}
