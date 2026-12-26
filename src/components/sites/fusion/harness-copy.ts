import type { Locale } from "@/lib/i18n";

export function channelsFor(locale: Locale) {
  const t = (c: string, e: string) => (locale === "zh" ? c : e);
  return [
    {
      id: "dingtalk",
      label: t("钉钉", "DingTalk"),
      tech: "Stream",
      title: t("在钉钉群里 @ 值守助手", "Mention your on-call agent in DingTalk"),
      detail: t(
        "为企业内部应用启用机器人，用 Stream 模式接收私聊和群里的 @ 消息。值班同事可以直接询问告警影响，继续追问排查进度。",
        "Enable a bot in an internal DingTalk app. Stream mode delivers direct messages and group mentions so the team can ask about an alert and follow up on the investigation.",
      ),
      fields: "App Key · App Secret · Robot Code",
    },
    {
      id: "feishu",
      label: t("飞书", "Feishu"),
      tech: "WebSocket",
      title: t("在飞书里核对一份文档", "Review a document in Feishu"),
      detail: t(
        "绑定飞书自建应用，通过长连接接收消息。成员完成账号绑定和个人授权后，智能体可以按该成员的权限读取指定文档。",
        "Connect a custom Feishu app over WebSocket. After a member links their account and grants access, the agent can read the selected document with that member’s permissions.",
      ),
      fields: "App ID · App Secret",
    },
    {
      id: "lark",
      label: "Lark",
      tech: "WebSocket",
      title: t("让海外团队用 Lark 协作", "Work with global teams in Lark"),
      detail: t(
        "使用 Lark 国际版的独立应用和凭据，接收私聊与群内 @ 消息。飞书和 Lark 分别配置，团队可以沿用各自的工作账号。",
        "Use a dedicated Lark app to receive direct messages and group mentions. Lark and Feishu use separate app credentials so each team can keep its existing accounts.",
      ),
      fields: "App ID · App Secret",
    },
    {
      id: "wecom",
      label: t("企业微信", "WeCom"),
      tech: "WebSocket",
      title: t("在企业微信里跟进工单", "Follow up on tickets in WeCom"),
      detail: t(
        "使用企业微信智能机器人 API 模式绑定通道。同事可以私聊机器人，或在群里明确 @ 它，查看处理进展和回复。",
        "Connect a WeCom smart bot in API mode. Teammates can message it directly or mention it in a group to request a ticket update.",
      ),
      fields: "Bot ID · Secret",
    },
    {
      id: "slack",
      label: "Slack",
      tech: "HTTP Events API",
      title: t("在同一条 Slack 讨论串里追问", "Keep the discussion in one Slack thread"),
      detail: t(
        "将 Slack App 的机器人绑定到托管智能体，配置事件回调。团队可以在频道里提问，在原讨论串中继续对话、跟进结果。",
        "Bind a Slack app bot to the managed agent and configure the events callback. Ask a question in a channel and follow up in the original thread.",
      ),
      fields: "App ID · Bot Token · Signing Secret",
    },
  ] as const;
}

export function slidesFor(locale: Locale) {
  const t = (c: string, e: string) => (locale === "zh" ? c : e);
  return [
    {
      title: t("让数字员工", "Bring AI employees"),
      focus: t("和团队一起工作", "into your team"),
      tag: t("团队协作", "Teamwork"),
      body: t(
        "在工作群里 @ 告警分诊助手，它会梳理告警，把待核查的订单交给排障助手。团队在原群里就能跟进结果。",
        "Mention your on-call agent in chat. It reviews the alert and assigns open orders to an investigator. Your team can follow up in the same group.",
      ),
      action: t("查看协作案例", "See the workflow"),
      to: "#collaboration",
      kind: "teamwork",
    },
    {
      title: t("让数字员工", "Bring AI employees"),
      focus: t("在企业 IM 里上岗", "into team chats"),
      tag: t("企业 IM", "Chat apps"),
      body: t(
        "一个托管智能体，连接五大企业 IM。团队在熟悉的对话里交办任务、查看进度、接收结果。",
        "Connect one managed agent to five chat platforms. Assign work, ask for updates and get results in the apps your team uses.",
      ),
      action: t("查看接入方式", "Explore integrations"),
      to: "#integrations",
      kind: "channels",
    },
    {
      title: t("按岗位职责", "Give each role"),
      focus: t("打造数字员工", "its own AI employee"),
      tag: t("数字员工", "AI employees"),
      body: t(
        "为客户反馈归因专员写清工作指令，选好模型与技能。用一份反馈试做，核对分析结果和引用。",
        "Give a feedback analyst a clear brief, choose a model and add skills. Review how it classifies a sample request and cites the source.",
      ),
      action: t("浏览工作台", "See workspace"),
      to: "#scenes",
      kind: "screenshot",
      name: "employee",
      screen: t("数字员工 · 客户反馈归因专员", "AI Employees · Customer Feedback Analyst"),
    },
    {
      title: t("一个托管智能体", "Manage one agent"),
      focus: t("连接多个平台", "across chat apps"),
      tag: t("托管智能体", "Managed agents"),
      body: t(
        "从数字员工导入职责和技能，为每个 IM 绑定独立机器人。发布后，在控制台统一查看通道状态和生效版本。",
        "Import a role and its skills. Bind a bot for each platform, publish the agent and check channel status and version settings in one place.",
      ),
      action: t("查看通道配置", "Explore channels"),
      to: "#integrations",
      kind: "screenshot",
      name: "channels",
      screen: t("Managed Agents · 接入通道", "Managed Agents · Channels"),
    },
    {
      title: t("关键操作", "Keep people"),
      focus: t("留给人来确认", "in control"),
      tag: t("会话审批", "Approvals"),
      body: t(
        "在飞书里请求将 PAY-4821 标为已解决。负责人在会话中核对工具和参数，再决定是否放行。",
        "A teammate asks in Feishu to resolve PAY-4821. Review the tool and its arguments in the session, then allow or deny the call.",
      ),
      action: t("了解企业管理", "See governance"),
      to: "#governance",
      kind: "screenshot",
      name: "autopilot-mcp-approval",
      screen: t("Sessions · 工具调用审批", "Sessions · Tool approval"),
    },
  ] as const;
}
