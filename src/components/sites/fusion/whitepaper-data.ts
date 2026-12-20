import type { Locale } from "@/lib/i18n";

export type WhitepaperFeatureId =
  | "skybot"
  | "employees"
  | "flows"
  | "autopilot"
  | "knowledge"
  | "vault";

export type WhitepaperChapterId =
  | "overview"
  | "challenges"
  | "interactive-capabilities"
  | "architecture"
  | "governance"
  | "adoption";

export interface WhitepaperNavItem {
  id: WhitepaperChapterId;
  code: string;
  label: string;
}

export interface WhitepaperMetaFact {
  label: string;
  value: string;
}

export interface WhitepaperChallenge {
  id: string;
  index: string;
  title: string;
  pain: string;
  solutionTitle: string;
  solutionDetail: string;
  targetFeatureId: WhitepaperFeatureId;
  actionLabel: string;
}

export interface WhitepaperPhase {
  id: string;
  step: string;
  label: string;
  caption: string;
  durationMs: number;
}

export interface WhitepaperTakeaway {
  label: string;
  detail: string;
}

export interface WhitepaperFeatureModule {
  id: WhitepaperFeatureId;
  index: string;
  name: string;
  shortTag: string;
  headline: string;
  summary: string;
  phases: WhitepaperPhase[];
  takeaways: WhitepaperTakeaway[];
  productHref: string;
  productLabel: string;
  docsHref: string;
  docsLabel: string;
}

export interface WhitepaperStackLayer {
  id: "solir" | "ai-gateway" | "harness";
  step: string;
  name: string;
  badge: string;
  editionType: "oss" | "enterprise";
  role: string;
  summary: string;
  stackItems: string[];
  handoffLabel: string;
  handoffDetail: string;
  productHref: string;
  productLabel: string;
  docsHref: string;
  docsLabel: string;
}

export interface WhitepaperComparisonRow {
  dimension: string;
  traditional: string;
  harness: string;
}

export interface WhitepaperBoundaryCard {
  id: string;
  title: string;
  detail: string;
  badge: string;
}

export interface WhitepaperRoadmapStep {
  step: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface WhitepaperData {
  masthead: {
    editionBadge: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    printLabel: string;
    metaFacts: WhitepaperMetaFact[];
  };
  navItems: WhitepaperNavItem[];
  challengesSection: {
    eyebrow: string;
    title: string;
    lead: string;
    items: WhitepaperChallenge[];
  };
  theatreSection: {
    eyebrow: string;
    title: string;
    lead: string;
    tablistLabel: string;
    demoTag: string;
    pauseLabel: string;
    playLabel: string;
    replayLabel: string;
    takeawaysHeading: string;
    phaseIndicatorPrefix: string;
    features: WhitepaperFeatureModule[];
  };
  architectureSection: {
    eyebrow: string;
    title: string;
    lead: string;
    tablistLabel: string;
    layers: WhitepaperStackLayer[];
  };
  governanceSection: {
    eyebrow: string;
    title: string;
    lead: string;
    boundariesTitle: string;
    boundaries: WhitepaperBoundaryCard[];
    comparisonTitle: string;
    comparisonHeaders: {
      dimension: string;
      traditional: string;
      harness: string;
    };
    comparisonRows: WhitepaperComparisonRow[];
  };
  adoptionSection: {
    eyebrow: string;
    title: string;
    lead: string;
    steps: WhitepaperRoadmapStep[];
    ctaTitle: string;
    ctaLead: string;
    primaryCta: string;
    secondaryCta: string;
    tertiaryCta: string;
  };
}

const zhWhitepaperData: WhitepaperData = {
  masthead: {
    editionBadge: "2026 企业级白皮书 · 交互式机制推演版",
    title: "让 AI 完成工作，让能力留在企业",
    lead: "当组织从“个人试用大模型”迈向“团队日常生产”，真正缺失的不是更聪明的模型，而是将目标、知识、工具权限、隔离沙箱与人工验收串联起来的工程治理底座——SkyMythos AI-Native Harness。",
    primaryCta: "进入功能动画交互演示",
    secondaryCta: "预约架构与 POC 沟通",
    printLabel: "打印 / 导出 PDF",
    metaFacts: [
      { label: "面向读者", value: "企业技术负责人、架构师、研发与运营管理者" },
      { label: "三层全栈体系", value: "Solir (开源 ADE) · AI-Gateway · SkyMythos Harness" },
      { label: "核心命题", value: "目标可冻结 · 过程可观测 · 成果可检查 · 经验可复利" },
      { label: "阅读方式", value: "点击下方任一核心板块，即可自动播放阶段式机理演示" },
    ],
  },
  navItems: [
    { id: "overview", code: "00", label: "核心命题" },
    { id: "challenges", code: "01", label: "六大工程瓶颈" },
    { id: "interactive-capabilities", code: "02", label: "核心能力交互演示" },
    { id: "architecture", code: "03", label: "三层全栈架构" },
    { id: "governance", code: "04", label: "生态边界与对比" },
    { id: "adoption", code: "05", label: "企业落地路径" },
  ],
  challengesSection: {
    eyebrow: "CHAPTER 01 · STRUCTURAL CHALLENGES",
    title: "企业引入 AI 协作的六个结构性瓶颈",
    lead: "缺乏统一 Harness 治理时，团队往往停留在一次性聊天窗口中，难以复现过程、控制权限或沉淀组织能力。点击任意卡片，直接跳转到对应的交互动画演示。",
    items: [
      {
        id: "reproducibility",
        index: "01",
        title: "过程不可复现",
        pain: "Prompt、模型版本、参考资料与工具配置随临时会话不断漂移，同一项工作换人或换天发起便无法稳定重放。",
        solutionTitle: "TaskSpec 冻结与版本锁定",
        solutionDetail: "任务启动前显式绑定目标、参考知识版本、仓库基线与 CapabilityLock。",
        targetFeatureId: "skybot",
        actionLabel: "演示 SkyBot 工作台",
      },
      {
        id: "long-chat",
        index: "02",
        title: "长对话协作失控",
        pain: "问题理解、方案规划、编码实现、评审与交付挤在同一个上下文膨胀的对话里，上下游依赖与失败边界模糊不清。",
        solutionTitle: "Flow / WorkNode 分阶段编排",
        solutionDetail: "按阶段拆解有向无环图，通过 Artifacts 契约交接与 Unit Gate 验证。",
        targetFeatureId: "flows",
        actionLabel: "演示研发 Tasks & Flows",
      },
      {
        id: "delivery-gap",
        index: "03",
        title: "生成文本不等于可交付物",
        pain: "AI 输出一段文字或代码片段，并不等于经过确定性检查、附带原文依据、可供负责人直接审阅签收的交付结果。",
        solutionTitle: "来源溯源与独立验收状态",
        solutionDetail: "知识报告逐句回到同源文档版本，执行完成、检查通过与人工采纳严格分离。",
        targetFeatureId: "knowledge",
        actionLabel: "演示 LightRAG 溯源",
      },
      {
        id: "knowledge-loss",
        index: "04",
        title: "组织经验随个人会话散失",
        pain: "有效排查思路、行业规范与架构判断沉淀在个人聊天记录中，新人或跨团队仍需重复试错与人工对齐。",
        solutionTitle: "数字员工与待确认技能提案",
        solutionDetail: "从真实任务轨迹提炼改进方案，经人工审核后发布为可复用角色与可迁移资产包。",
        targetFeatureId: "employees",
        actionLabel: "演示数字员工沉淀",
      },
      {
        id: "prompt-security",
        index: "05",
        title: "安全治理依赖“提示词自律”",
        pain: "若凭据、代码库与外部写入权缺少平台级边界控制，一旦上下文被污染或工具误调用，风险将直接落地。",
        solutionTitle: "零明文 Vault 与无状态沙箱",
        solutionDetail: "上游密钥不出 Vault Gateway，allowedHosts 白名单与 gVisor/E2B 沙箱硬隔离。",
        targetFeatureId: "vault",
        actionLabel: "演示零明文 Vault 治理",
      },
      {
        id: "black-box",
        index: "06",
        title: "执行过程与成本黑盒",
        pain: "团队难以观测 Agent 正在调用哪些外部工具、卡在哪个审批环节、为何失败以及各部门 Token 消耗。",
        solutionTitle: "Autopilot 会话与全链路 Trace",
        solutionDetail: "每个调用方独立有状态会话，MCP Ask 挂起放行配合 OTel Trace 与费用看板。",
        targetFeatureId: "autopilot",
        actionLabel: "演示 Autopilot 托管会话",
      },
    ],
  },
  theatreSection: {
    eyebrow: "CHAPTER 02 · INTERACTIVE CAPABILITY THEATRE",
    title: "六大核心功能板块 · 点击触发自动机理推演",
    lead: "选择左侧任意能力板块，右侧演播台将自动按 4 个运行阶段推演真实对象流转、沙箱隔离与人工把关边界；你也可以随时暂停、单步查看或重播。",
    tablistLabel: "企业白皮书核心功能板块",
    demoTag: "产品机制自动推演 · 示例数据",
    pauseLabel: "暂停演示",
    playLabel: "继续播放",
    replayLabel: "重新播放",
    takeawaysHeading: "核心工程机制与边界",
    phaseIndicatorPrefix: "当前推演阶段",
    features: [
      {
        id: "skybot",
        index: "01",
        name: "SkyBot 项目工作台",
        shortTag: "目标冻结 · 上下文工作面",
        headline: "把一次性会话，升级为目标可冻结、产物可验收的项目协作面",
        summary:
          "SkyBot 将分散的聊天、项目资料、授权工具与产出物收敛到同一工作空间。在执行启动前冻结目标约束与知识范围，过程轨迹与产物留存同处，便于团队接力与负责人把关。",
        phases: [
          {
            id: "goal",
            step: "01",
            label: "目标与约束冻结",
            caption: "建立项目线程，显式锁定目标说明、输出契约与人工验收准则，避免长对话目标漂移。",
            durationMs: 2600,
          },
          {
            id: "context",
            step: "02",
            label: "挂载授权知识与工具",
            caption: "按当前操作者身份召回已发布知识库与受控连接器，不借用他人私人密钥。",
            durationMs: 2600,
          },
          {
            id: "execute",
            step: "03",
            label: "工具协同与过程留痕",
            caption: "逐项执行检索、结构化比对与产物起草，实时记录工具调用参数与来源锚点。",
            durationMs: 2800,
          },
          {
            id: "signoff",
            step: "04",
            label: "交付物与人工签收",
            caption: "输出附带原文引用的结构化交付物，状态停留在“等待负责人确认”，不自动外发。",
            durationMs: 3600,
          },
        ],
        takeaways: [
          { label: "区分探索与交付", detail: "自由提问与结构化项目产出分离，上下文不再无限膨胀。" },
          { label: "权限随人走", detail: "复用项目模板或数字员工时，工具与资料始终受限于当前操作者身份。" },
          { label: "执行 ≠ 验收", detail: "工作台清晰标注已执行工具、引用出处与待确认项，由业务负责人拍板。" },
        ],
        productHref: "/product/skybot",
        productLabel: "查看 SkyBot 产品页",
        docsHref: "/docs/projects",
        docsLabel: "阅读项目与对话文档",
      },
      {
        id: "employees",
        index: "02",
        name: "AI Employee 数字员工",
        shortTag: "角色封装 · 经验复利",
        headline: "让有效的工作方法沉淀为受控资产，而不是散落在聊天记录里",
        summary:
          "数字员工将岗位的职责说明、技能清单、挂载知识与工具权限结构化封装。任务完成后提炼的改进建议先生成“待审核提案”，经人工确认后再升级版本，绝不擅自修改模型参数。",
        phases: [
          {
            id: "mount",
            step: "01",
            label: "配置角色与技能基线",
            caption: "装载岗位职责定义、核准 SOP 技能包与只读/受控工具列表（当前版本 v1.2）。",
            durationMs: 2600,
          },
          {
            id: "distill",
            step: "02",
            label: "从真实任务提炼经验",
            caption: "识别本次运行中经验证有效的排查路径与口径约束，保留原始任务 Trace 作为依据。",
            durationMs: 2600,
          },
          {
            id: "proposal",
            step: "03",
            label: "生成待审阅改进提案",
            caption: "产出“技能/口径变更提案（不修改底层模型权重）”，标明适用边界等待管理员审阅。",
            durationMs: 2800,
          },
          {
            id: "release",
            step: "04",
            label: "人工核准与跨端导出",
            caption: "确认后发布为 v1.3 团队版本，并支持通过 skybot.bundle/v1 无密迁移到 Harness。",
            durationMs: 3600,
          },
        ],
        takeaways: [
          { label: "不改写模型参数", detail: "“员工训练”指技能、规范与知识版本演进，与模型微调严格区分。" },
          { label: "提案与采纳分离", detail: "原始聊天流水账不会自动写入共享资产，必须经过人工审阅确认。" },
          { label: "Solir 平滑迁移", detail: "开发者在开源 Solir 打磨的员工可通过 skybot.bundle/v1 导入企业版。" },
        ],
        productHref: "/product/employees",
        productLabel: "查看数字员工产品页",
        docsHref: "/docs/employees",
        docsLabel: "阅读数字员工文档",
      },
      {
        id: "flows",
        index: "03",
        name: "研发 Tasks & Flows",
        shortTag: "DAG 编排 · Unit Gate",
        headline: "把需求与代码仓库组织成可重放、可门禁校验的确定性研发流",
        summary:
          "针对复杂软件研发，SkyMythos 在启动时冻结 TaskSpec 与代码基线，在隔离沙箱内按 Understand → Code → Review → Deliver 阶段流转，并以 artifacts.json 与 Unit Gate 证据交接。",
        phases: [
          {
            id: "freeze",
            step: "01",
            label: "冻结 TaskSpec 与代码基线",
            caption: "锁定目标仓库分支 Commit、模型策略与 CapabilityLock，构建可复现任务契约。",
            durationMs: 2600,
          },
          {
            id: "dag",
            step: "02",
            label: "隔离沙箱执行阶段 DAG",
            caption: "在独立沙箱内依次推进需求理解、代码实现与自动交叉评审，按 Artifact 契约交接。",
            durationMs: 2800,
          },
          {
            id: "gate",
            step: "03",
            label: "确定性 Unit Gate 校验",
            caption: "沙箱内自动运行 lint、typecheck 与单元测试门禁；不通过则沿节点定向返工。",
            durationMs: 2800,
          },
          {
            id: "deliver",
            step: "04",
            label: "输出 Diff 与人工合并把关",
            caption: "生成代码 Diff、artifacts.json 与检查证据；明确标记“检查通过 ≠ 已合并或部署”。",
            durationMs: 3600,
          },
        ],
        takeaways: [
          { label: "契约化阶段交接", detail: "WorkNode 之间通过明确产物结构传递上下文，避免长会话幻觉累积。" },
          { label: "定位精准返工", detail: "门禁失败时可在指定节点范围内重跑，不推翻前期已验证成果。" },
          { label: "保留团队 Git 主权", detail: "不替代 GitHub/GitLab PR 评审与 Jenkins/Actions 全量发布流水线。" },
        ],
        productHref: "/product/flows",
        productLabel: "查看研发任务产品页",
        docsHref: "/docs/flows-worknodes",
        docsLabel: "阅读 Flows 与节点文档",
      },
      {
        id: "autopilot",
        index: "04",
        name: "Autopilot 托管智能体",
        shortTag: "有状态会话 · MCP 门禁",
        headline: "7×24 云端值守的多轮有状态会话，高危写动作持久挂起待放行",
        summary:
          "Autopilot 统一承载 Managed Agents、按调用方隔离的 DomainSession 与事件驱动自动化。支持冷热休眠唤醒、MCP Allow/Ask/Deny 策略门禁及统一 Token/Trace 观测。",
        phases: [
          {
            id: "intake",
            step: "01",
            label: "多通道接入与会话路由",
            caption: "来自飞书、Lark、Slack、钉钉或 OpenAPI 的请求按 callerId 映射独立 DomainSession。",
            durationMs: 2600,
          },
          {
            id: "resume",
            step: "02",
            label: "热 / 冷休眠快照唤醒",
            caption: "空闲会话进入 idle_warm/idle_cold 释放算力，新事件抵达时从快照无缝恢复上下文。",
            durationMs: 2600,
          },
          {
            id: "gate",
            step: "03",
            label: "MCP 工具 Allow / Ask 门禁",
            caption: "只读检索工具自动 Allow；涉及外部系统写入或变更时触发 MCP Ask 持久挂起等待审批。",
            durationMs: 2800,
          },
          {
            id: "trace",
            step: "04",
            label: "审批放行与 OTel 归因",
            caption: "负责人审批放行后继续 RunJournal v2 执行，并同步输出 Trace 瀑布图与 Token 费用明细。",
            durationMs: 3600,
          },
        ],
        takeaways: [
          { label: "个人历史默认隔离", detail: "keepPerUserHistory 隔离不同调用方的会话上下文，防串话泄密。" },
          { label: "版本锁定发布", detail: "支持 pinned 固定版本与 follow_latest 策略，线上响应行为可预期。" },
          { label: "非乐观审批恢复", detail: "未获服务端签章确认前，挂起节点绝不继续执行外部写入。" },
        ],
        productHref: "/product/automations",
        productLabel: "查看 Autopilot 产品页",
        docsHref: "/docs/autopilot",
        docsLabel: "阅读托管智能体文档",
      },
      {
        id: "knowledge",
        index: "05",
        name: "企业知识库 LightRAG",
        shortTag: "发布集锁定 · 原文溯源",
        headline: "每次检索召回都有不可变版本支撑，点击引用直达同一来源原文",
        summary:
          "将企业制度、架构文档、飞书/Lark 文档与工程规范纳入三层权限隔离的知识库。采用图谱与向量双路检索，并要求每条回答锚定到具体的 Release Set 与源文档段落。",
        phases: [
          {
            id: "ingest",
            step: "01",
            label: "受控同步与发布集固化",
            caption: "按工作空间权限拉取外部 Docx 或仓库文档，切分索引并生成不可变 Release Set。",
            durationMs: 2600,
          },
          {
            id: "dual",
            step: "02",
            label: "图谱 + 向量双模召回",
            caption: "LightRAG 同时沿知识图谱实体关系与语义切片检索，精准覆盖跨章节关联规则。",
            durationMs: 2800,
          },
          {
            id: "cite",
            step: "03",
            label: "生成带编号引用的结论",
            caption: "综合多篇文档片段生成结构化回答，每项关键断言自动附加 [1] [2] 溯源标记。",
            durationMs: 2600,
          },
          {
            id: "verify",
            step: "04",
            label: "并排核对同一来源原文",
            caption: "审阅者点击角标即可展开源文档对应段落与版本号，确保事实核验无需翻找原库。",
            durationMs: 3600,
          },
        ],
        takeaways: [
          { label: "三层访问边界", detail: "区分组织、项目与个人资料域，未授权文档绝不进入召回上下文。" },
          { label: "不把闲聊当权威", detail: "只有经维护者发布的版本才纳入知识库，避免过期对话污染答案。" },
          { label: "可核验的合规依据", detail: "支持招投标应答、法务条款比对与客服手册核查等强溯源场景。" },
        ],
        productHref: "/product/knowledge",
        productLabel: "查看企业知识产品页",
        docsHref: "/docs/knowledge",
        docsLabel: "阅读企业知识文档",
      },
      {
        id: "vault",
        index: "06",
        name: "零明文 Vault 与隔离治理",
        shortTag: "沙箱零密钥 · 出站白名单",
        headline: "上游密钥永不进入沙箱内存，每条出站请求经过白名单与代理注入",
        summary:
          "SkyMythos 不以“模型乖巧遵守提示词”作为安全防线，而是通过 K8s / gVisor / E2B 无状态沙箱、出口 Vault Gateway、allowedHosts 白名单与统一 OpenAPI Keys 在基础设施层划定硬边界。",
        phases: [
          {
            id: "sandbox",
            step: "01",
            label: "启动零密钥隔离沙箱",
            caption: "为当前任务拉起独立 gVisor / E2B 沙箱实例，环境变量与磁盘内注入 0 条明文密钥。",
            durationMs: 2600,
          },
          {
            id: "egress",
            step: "02",
            label: "allowedHosts 出口防火墙拦截",
            caption: "沙箱内所有外联请求经过出口策略校验：未授权域名直接 BLOCKED，仅核准地址放行。",
            durationMs: 2800,
          },
          {
            id: "vault",
            step: "03",
            label: "Vault Gateway 代理鉴权注入",
            caption: "受准请求抵达 Vault Gateway 时由控制面代为注入上游凭证，沙箱全程无法读取原始 Token。",
            durationMs: 2800,
          },
          {
            id: "audit",
            step: "04",
            label: "全链路审计与边界核验",
            caption: "每次代理请求与被拦截尝试均关联调用人、Workspace 与 OTel TraceID 写入审计记录。",
            durationMs: 3600,
          },
        ],
        takeaways: [
          { label: "防上下文污染逃逸", detail: "即使沙箱内代码或提示词被诱导，也无法打印或外传未入网的真实密钥。" },
          { label: "工作空间级 OpenAPI Keys", detail: "对外开放接口遵循最小授权范围，支持随时轮换与吊销。" },
          { label: "诚实核算外部流向", detail: "私有部署保留内网控制权，但外部模型网关与连接器出站清单需逐项核定。" },
        ],
        productHref: "/security",
        productLabel: "查看安全合规专页",
        docsHref: "/docs/security-sandbox",
        docsLabel: "阅读权限与沙箱文档",
      },
    ],
  },
  architectureSection: {
    eyebrow: "CHAPTER 03 · FULL-STACK ARCHITECTURE",
    title: "三层全栈协同：从个人开发者终端到企业私有云底座",
    lead: "SkyMythos 将个人极速研发（Solir）、高性能模型底座（AI-Gateway）与企业级治理控制面（SkyMythos Harness）构建在同一套领域心智之上，支持从个人工具链平滑升级至全组织协同。",
    tablistLabel: "三层架构切换",
    layers: [
      {
        id: "solir",
        step: "LAYER 01",
        name: "Solir · 开源多 Agent CLI ADE",
        badge: "开源 · Apache-2.0",
        editionType: "oss",
        role: "开发者本机优先的多端协同工作台",
        summary:
          "将 Claude Code、OpenAI Codex、Gemini CLI 与 Grok 纳入同一工作台；采用 INV-12 零侵入配置隔离（绝不污染 ~/.claude 等个人配置），并通过 Iroh 1.x QUIC 与抗量子加密实现无官方云 P2P 多端协同。",
        stackItems: [
          "Go 1.26+ 控制面 (solird / slr)：零 SQLite / 零 CGO 分片事件日志",
          "Rust 共享内核：iroh 1.x P2P + X25519 / ML-KEM-1024 混合端到端加密",
          "@solir/stave TS 内核驱动 macOS (Swift 6.2)、Tauri 2、iOS、Android 与 Web",
          "INV-09 非乐观 Layer 2 服务端签章审批门禁与飞书/钉钉/Slack 签名回调",
        ],
        handoffLabel: "向企业版平滑演进",
        handoffDetail:
          "开发者在本地验证成熟的数字员工与技能规范，可通过 `skybot employee export` 导出不含个人凭据的 `skybot.bundle/v1` 资产包，直接导入团队 SkyMythos Harness 复用。",
        productHref: "/solir",
        productLabel: "了解 Solir",
        docsHref: "/docs/solir",
        docsLabel: "Solir 快速开始",
      },
      {
        id: "ai-gateway",
        step: "LAYER 02",
        name: "AI-Gateway · 开源推理网关与结算面",
        badge: "开源 · AGPL-3.0",
        editionType: "oss",
        role: "企业统一模型路由、额度管控与同步账目引擎",
        summary:
          "将高并发 Rust 推理网关、Lyra 多模型编排引擎（Composition / Auto）与 Go 控制面整合于同一仓库。兼容 OpenAI、Anthropic、Gemini 与 Decision 协议，并同步上报每次调用的用量。",
        stackItems: [
          "Rust 数据面 (tclaw-gateway)：读取 Redis 快照投影，毫秒级多协议流式转换",
          "Lyra 编排引擎：支持合成器 + 多候选模型组合（lyra/<slug>）且不重复计费",
          "Go 控制面 + 内嵌 React 控制台：管理 API 密钥、美元限额与供应商采购余额",
          "支持 10+ 上游供应商预置模板、余额门控选路与 OTel / Prometheus 指标暴露",
        ],
        handoffLabel: "支撑 Harness 推理与成本归因",
        handoffDetail:
          "SkyMythos Harness 将所有数字员工、研发任务与 Autopilot 会话的模型调用经由统一 AI-Gateway 路由，实现部门配额隔离、异常断路与精确到任务的 Token 成本统计。",
        productHref: "/ai-gateway",
        productLabel: "了解 AI-Gateway",
        docsHref: "/docs/lyra",
        docsLabel: "AI-Gateway 部署文档",
      },
      {
        id: "harness",
        step: "LAYER 03",
        name: "SkyMythos Harness · 企业级控制面",
        badge: "企业商业版 · 私有化部署与定制",
        editionType: "enterprise",
        role: "面向组织级生产的 Agent 工程治理与隔离执行平台",
        summary:
          "整合企业 OIDC/SSO 身份体系、SkyBot 项目协同、8 大岗位数字员工、研发 Tasks/Flows、7×24 Autopilot 托管智能体、LightRAG 溯源知识库与零明文 Vault 沙箱体系。",
        stackItems: [
          "控制面 (Go + Connect/Protobuf)：冻结 TaskSpec、CapabilityLock 与多空间 RBAC",
          "运行时 (K8s Agent Sandbox + gVisor/E2B)：持久化云电脑与无状态任务沙箱协同",
          "Vault & Governance：零明文出站代理、allowedHosts 白名单与工作空间 OpenAPI Keys",
          "Autopilot & Knowledge：RunJournal v2 断点恢复、LightRAG 不可变发布集与 OTel 链路追踪",
        ],
        handoffLabel: "企业落地交付方式",
        handoffDetail:
          "企业版在自有云或本地集群私有化部署，并按需定制业务集成。",
        productHref: "/harness",
        productLabel: "了解 Harness 企业版",
        docsHref: "/docs/architecture",
        docsLabel: "系统架构与安全边界",
      },
    ],
  },
  governanceSection: {
    eyebrow: "CHAPTER 04 · GOVERNANCE & BOUNDARIES",
    title: "系统对比与外部生态协作边界",
    lead: "SkyMythos 专注于“从目标与资料输入到可审查成果交付”的工作推进环节，设计与企业既有基础设施协同工作，而不强行替代成熟平台。",
    boundariesTitle: "四项明确的外部协作边界（不越界替代）",
    boundaries: [
      {
        id: "git",
        badge: "代码主权",
        title: "不替代代码托管与评审平台",
        detail: "与 GitHub、GitLab 等既有代码仓库协同；Task 产出代码 Diff 与 PR/MR 摘要建议，最终合入仍走团队既有评审与分支保护规则。",
      },
      {
        id: "cicd",
        badge: "发布主权",
        title: "不替代通用 CI/CD 与生产发布流水线",
        detail: "沙箱内执行的是任务级确定性门禁（Unit Gate）与构建校验，不取代 Jenkins、GitHub Actions 或 Argo CD 等全量集成与生产发布体系。",
      },
      {
        id: "im",
        badge: "入口自由",
        title: "不将单一企业 IM 强行绑定为唯一入口",
        detail: "支持对接飞书、Lark、Slack、企业微信与钉钉实现身份同步与会话接入，同时保留功能完整的独立 Web Console 工作台。",
      },
      {
        id: "egress",
        badge: "数据边界",
        title: "不将“私有部署”等同于零数据出境",
        detail: "私有部署将控制面与存储留存在企业内网，但是否访问外部模型网关、代码托管或三方连接器，仍须由管理员按清单逐项核定。",
      },
    ],
    comparisonTitle: "与传统对话式 AI 助手的工程代差",
    comparisonHeaders: {
      dimension: "对比维度",
      traditional: "传统对话式 AI 助手",
      harness: "SkyMythos（AI-Native Harness）",
    },
    comparisonRows: [
      {
        dimension: "工作入口",
        traditional: "单一聊天窗口，探索提问与正式交付混杂在会话流中",
        harness: "按场景区分 SkyBot 项目、研发 Task 与 Autopilot 托管/自动化三大工作面",
      },
      {
        dimension: "上下文管理",
        traditional: "每次手动复制粘贴文档和背景说明，版本容易错位",
        harness: "按空间权限召回已发布知识，任务启动时冻结能力版本与输入规格",
      },
      {
        dimension: "执行环境",
        traditional: "本机桌面或无状态容器，缺少网络与凭据硬隔离",
        harness: "持久化云电脑 + 任务级隔离 gVisor/E2B 沙箱 + 零明文 Vault 代理",
      },
      {
        dimension: "协同与编排",
        traditional: "单个长会话从头做到尾，中间出错只能重写",
        harness: "支持 Flow/WorkNode 多阶段 DAG、Artifacts 契约交接与定向返工",
      },
      {
        dimension: "经验与知识沉淀",
        traditional: "散落在个人历史聊天里，难以跨团队复用",
        harness: "形成待人工审阅的技能改进提案与带原文溯源的企业知识发布集",
      },
      {
        dimension: "可观测与成本",
        traditional: "黑盒生成，难以追溯工具调用耗时与真实花费",
        harness: "全链路关联业务对象与 OpenTelemetry Trace、Token 用量与估算成本",
      },
    ],
  },
  adoptionSection: {
    eyebrow: "CHAPTER 05 · ENTERPRISE ADOPTION",
    title: "三步推进可控的企业级试点与落地",
    lead: "不主张“一键全量替换现有工具”，建议围绕 1–2 个可验收的真实业务或研发场景启动 scoped POC，逐步完成边界核验与能力扩展。",
    steps: [
      {
        step: "STEP 01",
        title: "边界梳理与场景试点（POC）",
        summary: "选定 1–2 个高价值且验收标准清晰的场景（如研发 PR 交付或招投标/制度检索问答），核对部署环境、模型网关与网络白名单。",
        deliverables: [
          "明确私有集群 / 专有云资源与 SSO 接入方式",
          "梳理允许外联的 allowedHosts 与数据流清单",
          "建立首套带人工审批关口的场景基线",
        ],
      },
      {
        step: "STEP 02",
        title: "跨岗位数字员工与知识发布",
        summary: "将验证有效的提示规范与排障路径整理为受控数字员工版本，同步飞书/Lark 或 Git 仓库资料并固化知识库 Release Set。",
        deliverables: [
          "覆盖研发、HR、财务、法务、销售等核心岗位方案",
          "建立“提案审核 → 发布新版本”的能力复利机制",
          "启用统一 OpenAPI Keys 与 AI-Gateway 配额控制",
        ],
      },
      {
        step: "STEP 03",
        title: "7×24 Autopilot 与全链路治理",
        summary: "将高频响应与周期性核查接入 Autopilot Managed Agents 与事件流，结合 OTel Trace 与 MCP 审批门禁实现常态化审计运行。",
        deliverables: [
          "打通企业 IM 值守入口与隔离 DomainSession",
          "配置高危工具 Ask 审批人组与不可变发布版本",
          "通过用量与耗时看板持续评估各部门运行成本",
        ],
      },
    ],
    ctaTitle: "希望围绕贵司实际架构评估企业级接入方案？",
    ctaLead: "欢迎预约架构与 POC 沟通，我们的工程团队将结合贵司安全合规要求、模型网关配置与试点目标制定详细验证方案。",
    primaryCta: "预约企业 POC 沟通",
    secondaryCta: "查看安全合规专页",
    tertiaryCta: "阅读完整技术文档",
  },
};

const enWhitepaperData: WhitepaperData = {
  masthead: {
    editionBadge: "2026 Enterprise Whitepaper · Interactive Mechanism Edition",
    title: "Let AI Complete the Work. Keep the Capability in the Enterprise.",
    lead: "When organizations move from individual LLM experiments to team-wide production, the missing layer is rarely raw model intelligence. It is an engineering governance foundation connecting goals, knowledge, permissions, isolated sandboxes, and human acceptance—SkyMythos AI-Native Harness.",
    primaryCta: "Start Interactive Walkthrough",
    secondaryCta: "Book Architecture & POC Review",
    printLabel: "Print / Save PDF",
    metaFacts: [
      { label: "Audience", value: "Engineering leaders, architects, security & operations teams" },
      { label: "3-Layer Stack", value: "Solir (OSS ADE) · AI-Gateway · SkyMythos Harness" },
      { label: "Core Thesis", value: "Frozen Inputs · Observable Runs · Inspectable Artifacts · Compounded Skills" },
      { label: "Interactive Guide", value: "Click any feature module below to trigger its animated mechanism walkthrough" },
    ],
  },
  navItems: [
    { id: "overview", code: "00", label: "Thesis" },
    { id: "challenges", code: "01", label: "6 Bottlenecks" },
    { id: "interactive-capabilities", code: "02", label: "Interactive Demos" },
    { id: "architecture", code: "03", label: "3-Layer Stack" },
    { id: "governance", code: "04", label: "Boundaries & Matrix" },
    { id: "adoption", code: "05", label: "Adoption Path" },
  ],
  challengesSection: {
    eyebrow: "CHAPTER 01 · STRUCTURAL CHALLENGES",
    title: "Six Structural Barriers in Enterprise AI Adoption",
    lead: "Without a unified Harness layer, teams remain trapped in ad-hoc chat windows where execution drifts, permissions rely on trust, and proven methods vanish. Click any card to jump directly to its animated demo.",
    items: [
      {
        id: "reproducibility",
        index: "01",
        title: "Unreproducible Execution",
        pain: "Prompts, model versions, reference docs, and tool setups drift across temporary chats, making work impossible to replay reliably.",
        solutionTitle: "Frozen TaskSpec & Version Locks",
        solutionDetail: "Bind goals, knowledge release sets, repo baselines, and CapabilityLock before execution begins.",
        targetFeatureId: "skybot",
        actionLabel: "Animate SkyBot Workspace",
      },
      {
        id: "long-chat",
        index: "02",
        title: "Unbounded Long Conversations",
        pain: "Understanding, planning, coding, review, and delivery pile into one growing thread where dependencies and failure boundaries blur.",
        solutionTitle: "Flow / WorkNode Stage DAGs",
        solutionDetail: "Separate phases into typed stages connected by artifact contracts and deterministic Unit Gates.",
        targetFeatureId: "flows",
        actionLabel: "Animate Tasks & Flows",
      },
      {
        id: "delivery-gap",
        index: "03",
        title: "Text Output ≠ Verified Deliverable",
        pain: "A plausible snippet is not an inspectable deliverable backed by verifiable checks, source citations, and explicit owner sign-off.",
        solutionTitle: "Source Citations & Explicit Gates",
        solutionDetail: "Link every claim to its immutable source passage and keep execution distinct from human acceptance.",
        targetFeatureId: "knowledge",
        actionLabel: "Animate LightRAG Provenance",
      },
      {
        id: "knowledge-loss",
        index: "04",
        title: "Institutional Experience Loss",
        pain: "Effective troubleshooting patterns and domain rules stay trapped in personal chat logs, forcing teams to re-explain context repeatedly.",
        solutionTitle: "AI Employees & Curated Proposals",
        solutionDetail: "Distill task traces into human-reviewed skill proposals and exportable capability bundles.",
        targetFeatureId: "employees",
        actionLabel: "Animate AI Employees",
      },
      {
        id: "prompt-security",
        index: "05",
        title: "Prompt-Only Security Discipline",
        pain: "When secrets, repositories, and write scopes lack platform enforcement, prompt injection or tool missteps create direct risk.",
        solutionTitle: "Zero-Plaintext Vault & Sandboxes",
        solutionDetail: "Keep raw secrets behind the egress Vault Gateway, enforced by allowedHosts and gVisor/E2B isolation.",
        targetFeatureId: "vault",
        actionLabel: "Animate Vault & Sandbox",
      },
      {
        id: "black-box",
        index: "06",
        title: "Opaque Runs & Cost Attribution",
        pain: "Teams lack real-time visibility into which tools an agent invoked, where approvals stalled, or where token spend accumulated.",
        solutionTitle: "Autopilot Sessions & OTel Traces",
        solutionDetail: "Isolate per-caller stateful sessions with MCP Ask pause gates, Trace waterfalls, and spend ledgers.",
        targetFeatureId: "autopilot",
        actionLabel: "Animate Autopilot Sessions",
      },
    ],
  },
  theatreSection: {
    eyebrow: "CHAPTER 02 · INTERACTIVE CAPABILITY THEATRE",
    title: "Core Platform Modules · Click to Watch Animated Execution",
    lead: "Select any capability module on the left to trigger its 4-stage animated architecture walkthrough on the stage—covering frozen inputs, isolated runtimes, tool traces, and human sign-off gates.",
    tablistLabel: "Enterprise Whitepaper Interactive Capabilities",
    demoTag: "Interactive Mechanism Walkthrough · Sample Data",
    pauseLabel: "Pause Demo",
    playLabel: "Resume Demo",
    replayLabel: "Replay",
    takeawaysHeading: "Key Architectural Invariants",
    phaseIndicatorPrefix: "Active Stage",
    features: [
      {
        id: "skybot",
        index: "01",
        name: "SkyBot Workspace",
        shortTag: "Frozen Goals · Scoped Context",
        headline: "Turn ad-hoc chat threads into goal-frozen, reviewable project workspaces",
        summary:
          "SkyBot gathers project objectives, authorized knowledge releases, scoped tools, and structured deliverables into one persistent space—keeping process logs and sign-off items side by side.",
        phases: [
          {
            id: "goal",
            step: "01",
            label: "Freeze Goal & Criteria",
            caption: "Initialize a project thread with explicit objective constraints, output format, and human acceptance criteria.",
            durationMs: 2600,
          },
          {
            id: "context",
            step: "02",
            label: "Attach Authorized Scope",
            caption: "Recall published knowledge sets and tools strictly under the caller's own permissions—never borrowing private keys.",
            durationMs: 2600,
          },
          {
            id: "execute",
            step: "03",
            label: "Traced Tool Execution",
            caption: "Run scoped reads, cross-checks, and deliverable drafting while capturing every tool call and source anchor.",
            durationMs: 2800,
          },
          {
            id: "signoff",
            step: "04",
            label: "Deliverable & Owner Gate",
            caption: "Present a source-cited output parked at 'Awaiting owner confirmation'—no automatic external publish.",
            durationMs: 3600,
          },
        ],
        takeaways: [
          { label: "Exploration vs. Delivery", detail: "Separates quick discovery from frozen project deliverables so context stays crisp." },
          { label: "Caller-Scoped Identity", detail: "Sharing a workspace or AI employee never leaks the author's personal credentials." },
          { label: "Execution ≠ Acceptance", detail: "Tool completion, source citations, and human approval are tracked as distinct states." },
        ],
        productHref: "/product/skybot",
        productLabel: "Explore SkyBot Product",
        docsHref: "/docs/projects",
        docsLabel: "Read Projects Docs",
      },
      {
        id: "employees",
        index: "02",
        name: "AI Employees",
        shortTag: "Role Encapsulation · Proposals",
        headline: "Compound proven methods into reviewed role assets—without mutating model weights",
        summary:
          "AI Employees package role charters, approved skills, knowledge mounts, and tool policies. Improvements extracted from real runs become human-reviewed proposals before promoting a new team version.",
        phases: [
          {
            id: "mount",
            step: "01",
            label: "Mount Role & Baseline v1.2",
            caption: "Load role instructions, vetted SOP skill modules, and read/gated tool bindings for the active workspace.",
            durationMs: 2600,
          },
          {
            id: "distill",
            step: "02",
            label: "Distill Real Task Traces",
            caption: "Identify effective diagnostic paths and edge-case rules verified during execution, linked to their source trace.",
            durationMs: 2600,
          },
          {
            id: "proposal",
            step: "03",
            label: "Draft Improvement Proposal",
            caption: "Generate a diff proposal for skill/policy review (explicitly no base LLM weight training) awaiting maintainer sign-off.",
            durationMs: 2800,
          },
          {
            id: "release",
            step: "04",
            label: "Approve v1.3 & Bundle Export",
            caption: "Publish v1.3 for team reuse or import portable skybot.bundle/v1 definitions straight from local Solir.",
            durationMs: 3600,
          },
        ],
        takeaways: [
          { label: "No Model Weight Training", detail: "Skill and SOP refinement stays inspectable in text/config—never opaque weight tuning." },
          { label: "Curated Promotion", detail: "Raw chat transcripts never auto-promote into shared enterprise instructions." },
          { label: "Solir-to-Harness Path", detail: "Export credential-free employee bundles via skybot employee export into Harness." },
        ],
        productHref: "/product/employees",
        productLabel: "Explore AI Employees",
        docsHref: "/docs/employees",
        docsLabel: "Read Employees Docs",
      },
      {
        id: "flows",
        index: "03",
        name: "Tasks & Flows",
        shortTag: "Stage DAG · Unit Gates",
        headline: "Drive software engineering through deterministic stages, sandboxes, and Unit Gates",
        summary:
          "Freeze the TaskSpec, repository baseline, and CapabilityLock upfront. Execute Understand → Code → Review → Deliver stages inside isolated sandboxes with typed artifacts.json handoffs.",
        phases: [
          {
            id: "freeze",
            step: "01",
            label: "Freeze TaskSpec & Commit",
            caption: "Lock target repository commit SHA, model profile, and CapabilityLock into an immutable TaskSpec.",
            durationMs: 2600,
          },
          {
            id: "dag",
            step: "02",
            label: "Run Isolated Stage DAG",
            caption: "Execute Understand, Code, and Review WorkNodes sequentially inside an isolated sandbox via Artifact contracts.",
            durationMs: 2800,
          },
          {
            id: "gate",
            step: "03",
            label: "Enforce Unit Gates",
            caption: "Run deterministic lint, typecheck, and unit checks inside the sandbox; route failures to targeted stage rework.",
            durationMs: 2800,
          },
          {
            id: "deliver",
            step: "04",
            label: "Deliver Diff & Review Gate",
            caption: "Emit patch diff, artifacts.json, and Unit Gate proof—explicitly marking 'Checks passed ≠ merged or deployed'.",
            durationMs: 3600,
          },
        ],
        takeaways: [
          { label: "Typed Stage Handoffs", detail: "WorkNodes exchange structured artifacts instead of dragging noisy chat histories forward." },
          { label: "Targeted Rework", detail: "Re-run a single failed node within its stage boundary without discarding earlier verified work." },
          { label: "Preserves Git Sovereignty", detail: "Complements GitHub/GitLab PR review and CI/CD rather than bypassing branch protection." },
        ],
        productHref: "/product/flows",
        productLabel: "Explore Tasks & Flows",
        docsHref: "/docs/flows-worknodes",
        docsLabel: "Read Flows Docs",
      },
      {
        id: "autopilot",
        index: "04",
        name: "Autopilot & Managed Agents",
        shortTag: "Stateful Sessions · MCP Ask",
        headline: "7×24 hosted Managed Agents with warm/cold resume and durable MCP approval gates",
        summary:
          "Autopilot unifies multi-channel IM/OpenAPI intake, per-caller isolated DomainSessions, warm/cold snapshot hibernation, per-tool Allow/Ask/Deny gates, and unified OTel Trace & cost visibility.",
        phases: [
          {
            id: "intake",
            step: "01",
            label: "Multi-Channel Session Intake",
            caption: "Route Feishu, Lark, Slack, DingTalk, or OpenAPI requests into isolated per-caller DomainSessions.",
            durationMs: 2600,
          },
          {
            id: "resume",
            step: "02",
            label: "Warm / Cold Snapshot Resume",
            caption: "Idle sessions hibernate (idle_warm / idle_cold) to reclaim compute and resume seamlessly on the next turn.",
            durationMs: 2600,
          },
          {
            id: "gate",
            step: "03",
            label: "MCP Allow / Ask Pause Gate",
            caption: "Read-only diagnostics auto-Allow; external write actions durably pause at MCP Ask until a human approves.",
            durationMs: 2800,
          },
          {
            id: "trace",
            step: "04",
            label: "Approve Resume & OTel Trace",
            caption: "Owner approval resumes RunJournal v2 execution while recording OTel Trace waterfalls and token spend.",
            durationMs: 3600,
          },
        ],
        takeaways: [
          { label: "Per-Caller Isolation", detail: "keepPerUserHistory prevents cross-caller leakage on shared IM bots." },
          { label: "Pinned Agent Releases", detail: "Publish immutable versions (pinned or follow_latest) for predictable production runs." },
          { label: "Non-Optimistic Pause", detail: "External mutations stay blocked until a signed server approval is recorded." },
        ],
        productHref: "/product/automations",
        productLabel: "Explore Autopilot",
        docsHref: "/docs/autopilot",
        docsLabel: "Read Managed Agents Docs",
      },
      {
        id: "knowledge",
        index: "05",
        name: "Enterprise Knowledge (LightRAG)",
        shortTag: "Immutable Releases · Citations",
        headline: "Every generated claim traces back to its exact immutable source document and version",
        summary:
          "Organize policies, specs, and Feishu/Lark docs under workspace/project permissions. Dual-mode Knowledge Graph + vector retrieval pairs every citation badge with the underlying source passage.",
        phases: [
          {
            id: "ingest",
            step: "01",
            label: "Controlled Sync & Release Set",
            caption: "Ingest authorized Docx or repo files into a versioned, immutable Release Set bound to workspace ACLs.",
            durationMs: 2600,
          },
          {
            id: "dual",
            step: "02",
            label: "Graph + Vector Dual Retrieval",
            caption: "LightRAG traverses entity relationships alongside vector chunk similarity across cross-document policies.",
            durationMs: 2800,
          },
          {
            id: "cite",
            step: "03",
            label: "Synthesize Cited Answer",
            caption: "Generate structured findings where every factual claim carries inline [1] [2] provenance markers.",
            durationMs: 2600,
          },
          {
            id: "verify",
            step: "04",
            label: "Side-by-Side Source Verification",
            caption: "Reviewers inspect the exact source paragraph, file version, and release hash alongside the answer.",
            durationMs: 3600,
          },
        ],
        takeaways: [
          { label: "3-Tier Access Control", detail: "Enforces organization, project, and personal boundaries before retrieval occurs." },
          { label: "Curated Release Sets", detail: "Unverified chat logs never enter authoritative knowledge releases." },
          { label: "Audit-Ready Provenance", detail: "Built for RFP responses, compliance checks, and SOP lookups requiring exact sources." },
        ],
        productHref: "/product/knowledge",
        productLabel: "Explore Knowledge",
        docsHref: "/docs/knowledge",
        docsLabel: "Read Knowledge Docs",
      },
      {
        id: "vault",
        index: "06",
        name: "Zero-Plaintext Vault & Sandbox",
        shortTag: "0 Raw Secrets · allowedHosts",
        headline: "Raw credentials never touch sandbox memory; every egress call passes Vault inspection",
        summary:
          "Instead of trusting prompt self-discipline, SkyMythos isolates runs in Kubernetes / gVisor / E2B sandboxes with zero plaintext secrets, enforcing allowedHosts firewalls and proxied Vault auth injection.",
        phases: [
          {
            id: "sandbox",
            step: "01",
            label: "Boot Zero-Secret Sandbox",
            caption: "Provision an isolated gVisor / E2B container with 0 plaintext API tokens in environment variables or disk.",
            durationMs: 2600,
          },
          {
            id: "egress",
            step: "02",
            label: "allowedHosts Egress Firewall",
            caption: "Intercept outbound calls: unauthorized hosts are immediately BLOCKED; only allowlisted domains reach egress.",
            durationMs: 2800,
          },
          {
            id: "vault",
            step: "03",
            label: "Vault Proxied Auth Injection",
            caption: "Vault Gateway attaches upstream credentials on the egress hop—raw tokens stay invisible to sandbox code.",
            durationMs: 2800,
          },
          {
            id: "audit",
            step: "04",
            label: "Immutable Audit & Trace Log",
            caption: "Log every allowed and blocked egress attempt against caller identity, workspace OpenAPI Key, and OTel TraceID.",
            durationMs: 3600,
          },
        ],
        takeaways: [
          { label: "Prompt-Injection Resilient", detail: "Even compromised code inside a sandbox cannot dump or exfiltrate raw upstream tokens." },
          { label: "Workspace OpenAPI Keys", detail: "Scope, rotate, and revoke programmatic access centrally per workspace." },
          { label: "Explicit Egress Accounting", detail: "Private deployment keeps control-plane residency local while each external gateway path stays auditable." },
        ],
        productHref: "/security",
        productLabel: "Explore Security Page",
        docsHref: "/docs/security-sandbox",
        docsLabel: "Read Sandbox Security Docs",
      },
    ],
  },
  architectureSection: {
    eyebrow: "CHAPTER 03 · FULL-STACK ARCHITECTURE",
    title: "Three-Layer Stack: From Local Developer CLI to Governed Enterprise Cloud",
    lead: "SkyMythos unifies local developer ergonomics (Solir), deterministic model routing & settlement (AI-Gateway), and enterprise agent governance (SkyMythos Harness) under one coherent model.",
    tablistLabel: "Three-layer stack selector",
    layers: [
      {
        id: "solir",
        step: "LAYER 01",
        name: "Solir · Open-Source Multi-CLI ADE",
        badge: "Open Source · Apache-2.0",
        editionType: "oss",
        role: "Local-first multi-client Agent Development Environment",
        summary:
          "Orchestrate Claude Code, OpenAI Codex, Gemini CLI, and Grok side by side with INV-12 ephemeral config isolation (never mutating ~/.claude or ~/.codex) and zero-cloud Iroh P2P sync encrypted with ML-KEM-1024.",
        stackItems: [
          "Go 1.26+ Control Plane (solird / slr): zero-SQLite, zero-CGO sharded JSONL event logs",
          "Rust Shared Core: iroh 1.x QUIC P2P + X25519 / NIST FIPS 203 ML-KEM-1024 hybrid E2EE",
          "@solir/stave TS Kernel across macOS (Swift 6.2), Windows/Linux (Tauri 2), iOS, Android & Web",
          "INV-09 non-optimistic Layer 2 approval gates + signed Feishu, DingTalk, WeCom & Slack webhooks",
        ],
        handoffLabel: "Seamless Enterprise Upgrade",
        handoffDetail:
          "Export locally proven AI employees and skills into a credential-free `skybot.bundle/v1` archive via `skybot employee export` and import directly into SkyMythos Harness.",
        productHref: "/solir",
        productLabel: "Explore Solir",
        docsHref: "/docs/solir",
        docsLabel: "Solir Quickstart",
      },
      {
        id: "ai-gateway",
        step: "LAYER 02",
        name: "AI-Gateway · Rust Inference Proxy & FinOps Plane",
        badge: "Open Source · AGPL-3.0",
        editionType: "oss",
        role: "High-concurrency LLM gateway, Lyra routing & synchronous settlement",
        summary:
          "Combines a Rust traffic proxy, the Lyra multi-model engine (Composition / Auto), and a Go control plane with embedded React console. Serves OpenAI, Anthropic, and Gemini protocols with idempotent usage settlement.",
        stackItems: [
          "Rust Data Plane (tclaw-gateway): Redis snapshot projection & cross-protocol SSE conversion",
          "Lyra Engine: Composition (synthesizer + up to 4 candidates) & Auto models via lyra/<slug>",
          "Go Control Plane + Embedded React UI: API keys, USD spend caps & procurement balances",
          "10+ provider presets, balance-gated routing, OTel traces & isolated Prometheus metrics",
        ],
        handoffLabel: "Powering Harness Inference & FinOps",
        handoffDetail:
          "Every SkyBot workspace, engineering task, and Autopilot session routes through AI-Gateway for department-level quota checks, fallback routing, and accurate per-task token accounting.",
        productHref: "/ai-gateway",
        productLabel: "Explore AI-Gateway",
        docsHref: "/docs/lyra",
        docsLabel: "AI-Gateway Docs",
      },
      {
        id: "harness",
        step: "LAYER 03",
        name: "SkyMythos Harness · Enterprise Control Plane",
        badge: "Enterprise · Private deployment",
        editionType: "enterprise",
        role: "Governed enterprise agent orchestration & sandbox runtime",
        summary:
          "Unifies corporate OIDC/SSO, SkyBot project workspaces, 8 role AI Employees, Engineering Tasks/Flows, 7×24 Autopilot Managed Agents, LightRAG source-cited knowledge, and Zero-Plaintext Vault sandboxes.",
        stackItems: [
          "Control Plane (Go + Connect/Protobuf): frozen TaskSpecs, CapabilityLock & multi-workspace RBAC",
          "Runtime (K8s Agent Sandbox + gVisor/E2B): persistent Cloud Computers & stateless task sandboxes",
          "Vault & Governance: Zero-Plaintext egress proxy, allowedHosts allowlists & OpenAPI Keys",
          "Autopilot & Knowledge: RunJournal v2 durable resume, LightRAG releases & OTel observability",
        ],
        handoffLabel: "Enterprise Delivery Model",
        handoffDetail:
          "Deploy Enterprise in your cloud or on premises with integrations tailored to your team.",
        productHref: "/harness",
        productLabel: "Explore Harness",
        docsHref: "/docs/architecture",
        docsLabel: "System Architecture",
      },
    ],
  },
  governanceSection: {
    eyebrow: "CHAPTER 04 · GOVERNANCE & BOUNDARIES",
    title: "Platform Comparison & Ecosystem Boundaries",
    lead: "SkyMythos focuses on driving work from goal and context to inspectable delivery alongside your existing enterprise infrastructure—never forcing unnecessary platform lock-in.",
    boundariesTitle: "Four Explicit Ecosystem Boundaries",
    boundaries: [
      {
        id: "git",
        badge: "Code Sovereignty",
        title: "Complements Git Hosting & Code Review",
        detail: "Integrates with GitHub and GitLab; Tasks generate diffs and PR summaries while teams retain full branch protection and merge authority.",
      },
      {
        id: "cicd",
        badge: "Release Sovereignty",
        title: "Complements CI/CD & Production Pipelines",
        detail: "Sandbox Unit Gates verify stage-level correctness during execution without replacing Jenkins, GitHub Actions, or Argo CD pipelines.",
      },
      {
        id: "im",
        badge: "Entry Flexibility",
        title: "No Single-IM Lock-In",
        detail: "Connects Feishu, Lark, Slack, WeCom, and DingTalk alongside a complete standalone Web Console for deep review workflows.",
      },
      {
        id: "egress",
        badge: "Data Flow Clarity",
        title: "Private Deployment ≠ Unaudited Zero Egress",
        detail: "Private deployment keeps control plane and storage inside your VPC, while external LLM gateways and connectors remain audited per egress path.",
      },
    ],
    comparisonTitle: "Traditional Chat AI vs. SkyMythos AI-Native Harness",
    comparisonHeaders: {
      dimension: "Dimension",
      traditional: "Traditional Chat Assistants",
      harness: "SkyMythos (AI-Native Harness)",
    },
    comparisonRows: [
      {
        dimension: "Work Entry Points",
        traditional: "Single chat thread mixing exploration and delivery",
        harness: "Purpose-built SkyBot Projects, Engineering Tasks & Autopilot",
      },
      {
        dimension: "Context Handling",
        traditional: "Manual copy-paste across sessions; stale context",
        harness: "Permission-checked Knowledge recall & frozen TaskSpec inputs",
      },
      {
        dimension: "Execution Runtime",
        traditional: "Unmanaged local desktops or ungoverned containers",
        harness: "Cloud Computers + per-task gVisor/E2B sandboxes + Zero-Plaintext Vault",
      },
      {
        dimension: "Collaboration & Flows",
        traditional: "One monolithic conversation from start to finish",
        harness: "Multi-stage Flow/WorkNode DAGs with Artifacts & targeted rework",
      },
      {
        dimension: "Capability Retention",
        traditional: "Buried in personal chat histories",
        harness: "Human-reviewed AI employee proposals & immutable Knowledge releases",
      },
      {
        dimension: "Observability & Cost",
        traditional: "Black-box generation with opaque tool/token traces",
        harness: "End-to-end links to OpenTelemetry Traces, token counts & spend",
      },
    ],
  },
  adoptionSection: {
    eyebrow: "CHAPTER 05 · ENTERPRISE ADOPTION",
    title: "Three Steps to Governed Enterprise Rollout",
    lead: "We recommend starting with 1–2 measurable workflows in a scoped POC to verify network boundaries, identity integration, and human acceptance criteria before expanding across teams.",
    steps: [
      {
        step: "STEP 01",
        title: "Scoped Architecture & Pilot (POC)",
        summary: "Select 1–2 concrete workflows (such as Git repo feature delivery or source-cited RFP/policy drafting) and align deployment topology.",
        deliverables: [
          "Confirm private Kubernetes / VPC & SSO identity integration",
          "Audit allowedHosts allowlists and LLM Gateway egress routes",
          "Validate human review checkpoints on real sample tasks",
        ],
      },
      {
        step: "STEP 02",
        title: "Role AI Employees & Knowledge Releases",
        summary: "Standardize vetted procedures into versioned AI Employees and publish controlled Knowledge Release Sets from Feishu/Lark or Git.",
        deliverables: [
          "Roll out tailored workflows across R&D, HR, Finance, Legal & Sales",
          "Operate the proposal-review-release loop for continuous compounding",
          "Enforce workspace OpenAPI Keys & AI-Gateway department quotas",
        ],
      },
      {
        step: "STEP 03",
        title: "7×24 Autopilot & Full Auditability",
        summary: "Connect recurring alerts and IM ops queues to stateful Autopilot Managed Agents backed by MCP Ask gates and OTel observability.",
        deliverables: [
          "Isolate per-caller DomainSessions across enterprise IM channels",
          "Pin immutable agent versions and assign approver groups",
          "Monitor latency, token spend & trace waterfalls across workspaces",
        ],
      },
    ],
    ctaTitle: "Ready to evaluate SkyMythos against your architecture requirements?",
    ctaLead: "Book a scoped POC and security review to walk through deployment isolation, model gateway routing, and acceptance gates with our engineering team.",
    primaryCta: "Book Enterprise POC",
    secondaryCta: "Review Security & Compliance",
    tertiaryCta: "Read Full Technical Docs",
  },
};

export function getWhitepaperData(locale: Locale = "en"): WhitepaperData {
  return locale === "zh" ? zhWhitepaperData : enWhitepaperData;
}
