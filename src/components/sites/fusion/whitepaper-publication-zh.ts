import type { WhitepaperPublicationData } from "./whitepaper-publication-types";

export const zhWhitepaperData: WhitepaperPublicationData = {
  locale: "zh",
  cover: {
    brandLabel: "SkyMythos.ai",
    title: "SkyMythos 全栈企业级 AI 工程白皮书",
    subtitle: "让 AI 完成工作，让能力留在企业",
    tagline:
      "Solir（开源多 Agent ADE）· AI-Gateway / Lyra（开源 Rust 推理网关）· SkyMythos Harness（企业私有化平台）",
    publisherLabel: "出品方",
    publisherValue: "SkyMythos.ai 产品与系统架构团队",
    dateLabel: "版本 / 日期",
    dateValue: "v2.0 全栈版 · 2026 年 12 月",
    audienceLabel: "目标读者",
    audienceValue: "CTO、VP Engineering、企业架构师、安全合规与核心业务负责人",
    copyright: "© 2026 SkyMythos.ai · Enterprise AI Engineering Whitepaper",
    domainBadge: "skymythos.ai/zh/whitepaper · 24-Page Full-Stack Edition",
  },
  toc: {
    eyebrow: "CONTENTS",
    title: "目录",
    chapters: [
      {
        chapterNum: "01",
        title: "第一章 · 宏观趋势与企业 AI 工程化瓶颈",
        page: 3,
        items: [
          { label: "1.1 四代演进：从大模型试用走向全栈 AI 工程体系", page: 3 },
          { label: "1.2 核心生产力公式与投入产出机制拆解", page: 3 },
          { label: "1.3 企业落地 AI 的六大结构性瓶颈", page: 4 },
          { label: "1.4 为什么单点工具无法破局：终端 × 网关 × 治理底座", page: 4 },
        ],
      },
      {
        chapterNum: "02",
        title: "第二章 · 全栈产品体系、治理闭环与四层领域模型",
        page: 5,
        items: [
          { label: "2.1 三大核心产品全栈协同矩阵（Solir · AI-Gateway/Lyra · Harness）", page: 5 },
          { label: "2.2 五阶段工程治理闭环与五项不可妥协的原则", page: 5 },
          { label: "2.3 四层严格领域模型：Scope · Surface · Capability · Runtime", page: 6 },
          { label: "2.4 状态语义辨析：五类不可混淆的“完成”", page: 6 },
        ],
      },
      {
        chapterNum: "03",
        title: "第三章 · Solir：开源多 Agent 终端工作台（ADE）",
        page: 7,
        items: [
          { label: "3.1 Stave × Clef 双层架构与 1 核心 · 4 原生端分层拓扑", page: 7 },
          { label: "3.2 Clef 5 字节二进制线协议、零端口握手与零 SQLite 因果存储", page: 7 },
          { label: "3.3 OS 原生双边界沙箱（Seatbelt/bwrap）与 INV-09 非乐观双签审批", page: 8 },
          { label: "3.4 INV-01~INV-13 工程不变量、后量子加密与 TLA+ 形式化验证", page: 8 },
        ],
      },
      {
        chapterNum: "04",
        title: "第四章 · AI-Gateway 与 Lyra：开源推理网关与多模型编排",
        page: 9,
        items: [
          { label: "4.1 Rust 推理网关 × Go 控制面读写分离与 Redis 快照架构", page: 9 },
          { label: "4.2 多协议入口、跨协议流式转译与版本化目录（ai-gateway.v1）", page: 9 },
          { label: "4.3 Lyra 独立编排引擎：Composition 与 Auto 路由机制", page: 10 },
          { label: "4.4 64 MiB/SSE 尾部同步幂等结算、OIDC 与 Harness 接入", page: 10 },
        ],
      },
      {
        chapterNum: "05",
        title: "第五章 · SkyMythos Harness 六大核心产品工作面详解",
        page: 11,
        items: [
          { label: "5.1 SkyBot 项目工作台：共享目录、项目记忆与操作者透传", page: 11 },
          { label: "5.2 Tasks & Flows 工程研发编排：TaskSpec、CapabilityLock 与 Unit Gate", page: 12 },
          { label: "5.3 Autopilot 托管智能体：触发器、smart_approval 与 RunJournal v2", page: 13 },
          { label: "5.4 AI Employees 数字员工与基于证据的经验自进化机制", page: 14 },
          { label: "5.5 LightRAG 企业知识图谱与 Memory Candidate 分层治理", page: 15 },
          { label: "5.6 Vault 零明文出站凭据网关与 InBox 跨空间统一审批", page: 16 },
        ],
      },
      {
        chapterNum: "06",
        title: "第六章 · 云原生架构、企业 IM 协同与可观测治理",
        page: 17,
        items: [
          { label: "6.1 五层云原生架构与 OCI / gVisor / 无状态云 E2B 三条沙箱路线", page: 17 },
          { label: "6.2 平台四道安全防线（替代脆弱的提示词自律）", page: 17 },
          { label: "6.3 飞书 / Lark / Slack / 企微 / 钉钉五大 IM 协同矩阵与身份红线", page: 18 },
          { label: "6.4 OpenTelemetry 四视图链路透视、生态对比与三项诚实边界", page: 19 },
        ],
      },
      {
        chapterNum: "07",
        title: "第七章 · 八大企业岗位全景与六大深度实践案例",
        page: 20,
        items: [
          { label: "7.1 覆盖研发/产品/IT/HR/财务/法务/运营/销售的岗位矩阵", page: 20 },
          { label: "7.2 案例 01：产研多仓 Git 需求开发与确定性门禁交付", page: 20 },
          { label: "7.3 案例 02–03：IM 值班运维闭环与财务对账溯源", page: 21 },
          { label: "7.4 案例 04–06：法务 HR 合规、飞书简报与组织能力复利", page: 22 },
        ],
      },
      {
        chapterNum: "08",
        title: "第八章 · 企业私有化接入、POC 验收标准与结语",
        page: 23,
        items: [
          { label: "8.1 五类接入准备分工、真实出站核查与六步 POC 取证标准", page: 23 },
          { label: "8.2 结语、官方联系渠道与全栈文档导航", page: 24 },
        ],
      },
    ],
    readingGuideTitle: "按关注角色快速导读",
    readingPaths: [
      {
        role: "CTO / 系统架构师",
        focusPages: "建议精读 P03–P10, P17",
        summary: "重点关注三层全栈协同、Solir Stave×Clef、AI-Gateway/Lyra 读写分离及五层云原生架构。",
      },
      {
        role: "安全 / 合规 / 运维团队",
        focusPages: "建议精读 P08, P16–P19, P23",
        summary: "核对 OS 原生沙箱、Vault Gateway、企业 IM 身份隔离、OTel 追踪与全链路出站清单。",
      },
      {
        role: "产研与业务负责人",
        focusPages: "建议精读 P05–P06, P11–P15, P20–P22",
        summary: "掌握六大核心工作面交互机制、八大岗位落地边界以及六大跨行业深度实践方案。",
      },
    ],
  },
  chapter1: {
    headerLabel: "CHAPTER 01 · 宏观趋势与企业 AI 工程化瓶颈",
    sec1Title: "1.1 四代演进：从大模型试用走向全栈 AI 工程体系",
    sec1Intro:
      "2023 年至 2026 年，企业引入生成式 AI 的重点已经从“模型参数竞赛”彻底转向“确定性工程治理”。决定组织产出差异的不再是谁先买到最新大模型，而是是否建立了连接个人终端工作台、统一推理网关与私有化协作治理底座的全栈基础设施。",
    evolutionTable: {
      headers: ["演进阶段", "典型代表形态", "核心关注点", "主要适用场景", "企业规模化瓶颈"],
      rows: [
        [
          "第一代：对话问答窗口",
          "独立 Web Chat / 个人对话框",
          "Prompt 技巧、单轮文本与代码生成",
          "单兵润色、知识检索、片段脚本建议",
          "无法挂载企业仓库与私有知识，无权限隔离，过程不可复用",
        ],
        [
          "第二代：个人 Copilot",
          "IDE 补全插件 / 办公文档侧栏助手",
          "局部上下文补全与辅助编辑",
          "单人编码加速、邮件与表格起草",
          "能力停留在个人电脑，成员方法与避坑经验无法组织化沉淀",
        ],
        [
          "第三代：单点自动化流水线",
          "Dify / n8n 类静态 Workflow 画布",
          "固定 DAG 串联与 Prompt 节点编排",
          "固定输入输出的简单 Webhook 与客服脚本",
          "遇到跨仓排错或动态决策即失效，缺乏真实隔离沙箱与门禁",
        ],
        [
          "第四代：全栈 AI-Native Harness",
          "Solir × AI-Gateway/Lyra × SkyMythos Harness",
          "桌面主权、统一选路结算、隔离沙箱与组织复利",
          "端到端研发交付、托管智能体、跨部门合规协作与私有部署",
          "需以受控小范围 POC 严格核对出站数据边界与验收基线",
        ],
      ],
    },
    sec2Title: "1.2 核心生产力公式与投入产出机制拆解",
    sec2Paragraphs: [
      "在观察大量产研与运营团队导入 Agent 工具的实际损益后，我们发现一个普遍误区：只追求单次模型调用 Token 更少或生成速度更快，却忽略了上下文污染、凭据失控与人工返工带来的隐性损耗。",
      "SkyMythos 用如下工程生产力公式作为全栈产品设计的第一性原理校准尺：",
    ],
    formulaLabel: "CORE PRODUCTIVITY EQUATION · 企业 AI 工程生产力公式",
    formulaText:
      "企业 AI 有效产出 = (意图冻结 × 隔离执行 × 确定性门禁 × 组织沉淀) ÷ (权限漂移 + 人工返工成本)",
    formulaBreakdown: [
      {
        label: "意图冻结（Input Freeze）",
        desc: "正式任务启动前将需求约束、代码基线、知识库发布版本、Skill 版本与个人上下文锁定为不可变 TaskSpec，消除执行中途规则漂移。",
      },
      {
        label: "隔离执行（Sandboxed Execution）",
        desc: "在终端通过 OS 原生沙箱（Seatbelt/bubblewrap）、在云端通过 Kubernetes agent-sandbox / gVisor / E2B 池隔离推进，不污染宿主环境且零明文密钥落盘。",
      },
      {
        label: "确定性门禁（Deterministic Gate）",
        desc: "把模糊的“模型自评完成”替换为非零退出码阻断的 Unit Gate、高风险动作双重签名审批以及同步幂等用量结算。",
      },
      {
        label: "组织沉淀（Institutional Compounding）",
        desc: "把通过人工验收的排查路径与文档事实，经由审阅提案升级为 AI Employee 定义与已发布 LightRAG 知识版本。",
      },
    ],
    page3Footnotes: [
      "注 1：Solir 定位为开源多 Agent 桌面与移动端环境（Apache-2.0），AI-Gateway/Lyra 为开源推理网关（AGPL-3.0-only），SkyMythos Harness 为企业私有化协同与治理平台。",
      "注 2：公式中“权限漂移”包含他人凭据越权继承、草稿知识污染检索索引以及未知外联域名静默放行三类常见事故。",
    ],
    sec3Title: "1.3 企业落地 AI 的六大结构性瓶颈",
    sec3Intro:
      "脱离全栈治理体系时，无论单兵开发者多么擅长编写 Prompt，团队层面都会反复撞上以下六道结构性墙体：",
    bottlenecksTable: {
      headers: ["结构性瓶颈", "一线工程表现", "对组织的直接伤害", "SkyMythos 全栈工程解法"],
      rows: [
        [
          "01. 过程不可复现",
          "Prompt、模型版本、引用资料与 MCP 配置随对话窗口漂移，上周能跑通今天完全走样。",
          "成功经验依赖少数熟练员工手感，无法纳入标准研发与业务 SOP。",
          "TaskSpec 冻结规格 + CapabilityLock 内容摘要锁 + 因果事件日志（epoch, seq）全量记录。",
        ],
        [
          "02. 长对话协作失控",
          "需求理解、方案规划、编码改动、报错排查全挤在同一长对话里，Token 膨胀且遗忘边界。",
          "一旦某个工具出错就需重开线程，大量上下文推理费用被浪费。",
          "SkyBot 区分自由探索 Thread 与项目区，Flow / WorkNode 按节点隔离上下文与产物契约。",
        ],
        [
          "03. 生成文本 ≠ 可交付物",
          "大模型流畅地总结“已修改并通过”，但实际并未运行编译检查或引用了未发布草稿。",
          "技术与业务负责人仍要花双倍时间人工核实真伪，净提效大打折扣。",
          "强制 Unit Gate（lint/typecheck/unit test）退出码校验 + LightRAG 同版本原文弹窗溯源。",
        ],
        [
          "04. 组织能力持续流失",
          "大量排障技巧与制度解读锁在个人本地历史与散落文件夹中，新人入职仍从零摸索。",
          "人走经验失，团队只能以月租形式重复购买模型推理而非积累自有资产。",
          "Memory Candidate 异步提炼 + AI Employee 基于证据的训练提案 + 知识库发布流。",
        ],
        [
          "05. 安全防线停留在 Prompt 自律",
          "把 Git Token、数据库密码与云平台 Key 放在环境变量里，在提示词里写“禁止删库”。",
          "面对 Prompt Injection 或幻觉命令时控制面形同虚设，随时触发合规事故。",
          "Solir 双签 + ProtectedPaths；云端 Vault Gateway 域名白名单；永不混用三类凭据。",
        ],
        [
          "06. 过程与成本黑盒化",
          "不知 Agent 到底调了哪几轮模型、卡在哪个外部接口、为何花了高额账单。",
          "运维难以定位长尾失败，财务与 IT 无法按部门与成员核算真实 ROI。",
          "AI-Gateway 同步幂等结算（不落账不返回）+ Harness OTel Trace/Span 下钻视图。",
        ],
      ],
    },
    sec4Title: "1.4 为什么单点工具无法破局：终端 × 网关 × 治理底座",
    sec4Intro:
      "许多企业曾尝试拼凑三种单点方案，但很快在规模化协同中暴露出难以逾越的断点。只有“终端执行面 + 统一网关面 + 企业治理面”三层一体化协同，才能打通从个人桌面到企业生产集群的完整链路：",
    fullStackContrastBoxes: [
      {
        badge: "仅部署个人终端 CLI",
        title: "长于本地编码，弱于组织资产与跨端审批",
        detail: "本地 CLI 能直接操作文件系统，但缺少企业统一 SSO、跨团队知识图谱、后台定时托管与同步预算风控；且敏感凭据极易直接暴露在本地进程环境中。",
      },
      {
        badge: "仅部署单点 API 代理",
        title: "长于转发请求，弱于执行闭环与多模型编排",
        detail: "普通 LLM 代理只做密钥分发和异步记账，遇到并发模型合成、协议转译、沙箱内运行与业务验收闭环时完全无能为力。",
      },
      {
        badge: "仅搭建企业聊天机器人",
        title: "长于文本问答，弱于代码与复杂文件真实生产",
        detail: "纯聊天式知识助手没有持久化开发机、无法执行确定性测试门禁，更难以在不泄露个人密钥的前提下协同多仓库研发工作。",
      },
    ],
    sec4Takeaway:
      "结论：Solir 守住开发者本地终端与移动端主权体验，AI-Gateway / Lyra 统一承担多协议推理路由与精确结算，SkyMythos Harness 则把人、知识、数字员工、开发机与沙箱编织成企业长期护城河。",
    page4Footnotes: [
      "注 3：根据 AI-Gateway 架构约束，任何请求在控制面同步结算接口未确认入账前，不会向调用方返回最终成功响应，彻底杜绝异步队列丢数导致的预算穿仓。",
    ],
  },
  chapter2: {
    headerLabel: "CHAPTER 02 · 全栈产品体系、治理闭环与四层领域模型",
    sec1Title: "2.1 三大核心产品全栈协同矩阵",
    sec1Intro:
      "SkyMythos 产品家族采用“开源开放基础层 + 企业级私有化治理底座”的双轨协同设计，既支持开发者与基础架构团队独立采纳开源组件，也能零摩擦组合成完整的企业生产平台。",
    portfolioTable: {
      headers: ["产品名称与许可", "系统定位与运行面", "核心技术栈", "对外协议与关键机制", "跨产品联动方式"],
      rows: [
        [
          "Solir（开源 Apache-2.0）",
          "多 Agent 原生桌面（macOS/Win/Linux）与移动端（iOS/Android）ADE 工作台；零独立浏览器 Web 壳。",
          "Go 1.26+（solird，零 SQLite 零 CGO）+ Rust 5 Crate + 纯 TS @solir/stave + SwiftUI/Tauri 2/Compose。",
          "Clef 5 字节二进制线协议（16 MiB 上限）、零端口 stdin 握手、OS 原生沙箱、INV-09 双签、iroh P2P。",
          "可通过平台网关地址接入 AI-Gateway / Lyra，并与企业 IM（飞书/企微/钉钉/Slack）签名回调协同。",
        ],
        [
          "AI-Gateway & Lyra（开源 AGPL-3.0-only）",
          "高并发统一大模型推理网关与多模型编排引擎，另提供企业免运维托管 MaaS 服务 apigo.ai。",
          "Rust 1.94（tclaw-gateway & lyra-engine）+ Go 1.26 控制面 + 内嵌 React/Vite 控制台 + PG + Redis。",
          "Chat Completions / Responses / Messages / Gemini / Decisions 转译；Composition/Auto；同步结算。",
          "通过 OIDC PKCE S256 与幂等 /api/v1/integrations/* 直接接入 Harness，统一分发 sk-apg-... 密钥。",
        ],
        [
          "SkyMythos Harness（企业私有化平台）",
          "面向全企业研发与职能团队的 AI-Native Harness：SkyBot、Tasks/Flows、Autopilot、数字员工与 LightRAG。",
          "Next.js Web Console + 控制面调度 + agent-sandbox / gVisor / E2B 沙箱 + GreptimeDB/OTel + PG + Mem0。",
          "TaskSpec 不可变冻结、CapabilityLock、Vault Gateway 出站白名单、Managed Agent 飞书/Lark/Slack/企微/钉钉接入。",
          "底层统一消费 AI-Gateway / apigo.ai 模型目录与用量账单，将团队经验转化为跨角色生产闭环。",
        ],
      ],
    },
    sec2Title: "2.2 五阶段工程治理闭环与五项不可妥协的原则",
    sec2Intro:
      "在 SkyMythos 体系中，真正可控的任务从不以“模型吐字结束”为终点，而是严格沿“冻结输入 → 隔离执行 → 门禁证据 → 人工把关 → 能力沉淀”五阶段推进，由图 1 与以下五项架构原则共同兜底：",
    closedLoopCaption: "图 1 — SkyMythos AI-Native Harness 五阶段工程治理闭环（从目标冻结到人工把关与能力复利）",
    principles: [
      {
        num: "01",
        title: "先冻结目标，再启动执行",
        detail: "工作启动时同步锁定需求约束、参考资料发布版本、Tool/Skill 清单与个人授权边界，禁止在运行中热改规格导致黑盒漂移。",
      },
      {
        num: "02",
        title: "先通过硬门禁，再谈人工交付",
        detail: "所有代码与高风险产物的结构完整度、语法检查与 Unit Gate 必须经过非零退出码阻断校验，把人从低级核对中解放。",
      },
      {
        num: "03",
        title: "先隔离身份与凭据，再共享协作能力",
        detail: "企业资产可以跨团队复用，但个人密钥、Git Token 与 OIDC 会话永远严格绑定至当前真实操作者，绝不随共享扩散。",
      },
      {
        num: "04",
        title: "先人工核对审阅，再允许经验沉淀",
        detail: "经验分析（Memory Distillation）与员工训练生成的只是待审阅提案；未获人工显式确认的结论不污染正式配置或知识库。",
      },
      {
        num: "05",
        title: "Prompt、Skill 与模型自律不构成安全边界",
        detail: "安全底线必须由 OS 沙箱、容器网络策略、Vault 出站白名单、双签加密与同步用量门控在基础设施层硬性实施。",
      },
    ],
    sec3Title: "2.3 四层严格领域模型：Scope · Surface · Capability · Runtime",
    sec3Intro:
      "为了杜绝把一次性会话流水账、临时草稿、个人凭据与权威组织资产混为一谈，SkyMythos 在平台底层确立了四层严格领域边界（如图 2 所示）：",
    domainDiagramCaption: "图 2 — SkyMythos 四层企业领域模型与所有权访问边界全景",
    domainLayers: [
      {
        badge: "LAYER 01 · GOVERNANCE SCOPE",
        title: "组织、工作空间与显式身份绑定",
        detail: "一套部署对应唯一 Organization；成员共享 Public Workspace 并按需建私密/团队空间。Organization（Admin/Operations/Member）与 Workspace（Admin/Member/Viewer）双层鉴权；本地与企业身份通过显式 IdentityLink 绑定，严禁仅凭相同邮箱自动合并账号，平台管理员亦无权越权直读成员私有会话。",
      },
      {
        badge: "LAYER 02 · EXECUTION SURFACES",
        title: "四大互补工作与调度入口",
        detail: "SkyBot（持久化异步 Agent Turn 连续对话）、Project（带共享目录、AGENTS.md 与来源项目记忆的协作区；普通 Thread 不混入正式研发清单）、Task & TaskSpec（不可变冻结并在独立沙箱推进的确定性研发实例）、Automation（版本化 Definition 与独立 Run 审计彻底分离）。",
      },
      {
        badge: "LAYER 03 · REUSABLE CAPABILITIES",
        title: "可复用、有版本、不夹带密钥的能力资产",
        detail: "AI Employee 封装岗位角色与最小权限；企业 Knowledge 以“草稿 → 单篇发布 Release → 解析索引”防止未审草稿污染检索；Memory Candidate 仅供偏好与线索召回，严格区别于知识库；Flow Template（YAML）与 WorkNode/Inline WorkNode 配合 CapabilityLock 锁定版本快照。",
      },
      {
        badge: "LAYER 04 · RUNTIME & CREDENTIALS",
        title: "持久化开发机、单次沙箱与分层凭据",
        detail: "Personal Development Environment 全局按用户唯一分配并挂载 Kubernetes PVC 持久卷（/workspace 与 /home/fusion），停机与重建不丢文件；Task Sandbox 一任务一隔离；LLM Gateway 与 Embedding Gateway 分开登记健康状态；Platform 凭据与 User 凭据物理隔离。",
      },
    ],
    sec4Title: "2.4 状态语义辨析：五类不可混淆的“完成”",
    sec4Intro:
      "在真实企业评估与线上运营中，必须用严谨的工程语言拆开以下五种完全不同的客观状态（见表 4），严禁把前置阶段状态包装成业务成果交付：",
    fiveStatesTable: {
      headers: ["状态阶段", "真实工程含义", "绝对不可用来替代的结论"],
      rows: [
        [
          "1. 请求已受理 / 正在运行",
          "控制面完成输入校验，已在 PostgreSQL / 日志创建执行记录。",
          "不代表开发机或沙箱已就绪，更不代表业务目标已完成。",
        ],
        [
          "2. 运行环境 Ready / 健康",
          "Personal Dev Env PVC、Task Sandbox 或 LLM 网关探针健康。",
          "不代表模型调用未触发限额，也不代表当前任务已产出正确结果。",
        ],
        [
          "3. 执行结束 / Unit Gate 通过",
          "编码 Agent 正常退出且编译/单测/Lint 等确定性检查返回退出码 0。",
          "不代表需求语义与原文引用完全符合预期，仍需责任人现场审阅 Diff。",
        ],
        [
          "4. 人工业务验收通过",
          "业务或研发责任人已逐条核对产物、引文出处与边界并点击接受。",
          "在研发协作中仍不等同于代码已自动合入主干受保护分支。",
        ],
        [
          "5. 代码合并与生产发布",
          "研发团队通过既有 Code Review 与受控 CI/CD 完成主干合并与上线。",
          "SkyMythos 负责交付可审查变更与证据，上线终审权始终归属人类团队。",
        ],
      ],
    },
    page6Footnotes: [
      "注 4：在可观测性界面检索问题时，须先锁定原始业务对象类型（SkyBot Turn、Managed Agent Session、Task WorkNode Attempt 或 Automation Run），再下钻关联 OpenTelemetry Trace 与 Span。",
    ],
  },
  chapter3: {
    headerLabel: "CHAPTER 03 · Solir：开源多 Agent 终端工作台（ADE）",
    sec1Title: "3.1 Stave × Clef 双层架构与 1 核心 · 4 原生端分层拓扑",
    sec1Intro:
      "Solir（Agent Development Environment，Apache-2.0 开源）聚焦开发者本地与移动端的高频人机协同。为了在 macOS、Windows/Linux 与 iOS/Android 上同时获得零卡顿、低功耗与高安全保障，Solir 彻底放弃臃肿的 Electron 网页壳与本地 HTTP 控制端口，将架构严格划分为框架无关客户端内核 Stave（@solir/stave）与 Protobuf 二进制控制面 Clef（如图 3）：",
    archDiagramCaption: "图 3 — Solir Stave × Clef 1 核心 · 4 原生端全栈技术分层架构",
    topologyTable: {
      headers: ["架构层级", "技术栈与核心包路径", "不可跨越的职责与工程约束"],
      rows: [
        [
          "Go 控制面（solird / slr）",
          "Go 1.26+（零 SQLite、零 CGO），涵盖 internal/auth、bus、sessionlog、supervisor、sandbox、isolation、im、mcp。",
          "维护分片 JSONL 因果事件日志与 bbolt 倒排索引、7 天 Zstd 冷归档、Bearer+PQC 设备配对、异步审批挂起恢复及 Git 托管 .solir/tasks.json。",
        ],
        [
          "共享原生底座（crates/）",
          "Rust Workspace（5 个 Crate）：native-modules、pqc-updater、terminal-host、fs-watcher 等。",
          "提供 redb 二级存储、iroh 1.x 去中心化 P2P、X25519 + NIST FIPS 203 ML-KEM-1024 + AES-256-GCM 加密、TUF+ML-DSA-87 更新、4 MiB 零丢包 PTY。",
        ],
        [
          "客户端内核（packages/stave）",
          "纯 TypeScript @solir/stave + React 19（packages/ui-react）。",
          "框架无关 IntentDispatcher、多实例 StaveObjectGraph（zustand/vanilla）、原子级 useBlock(id) 订阅、@hey-api/openapi-ts 契约与 NativeComponentRegistry。",
        ],
        [
          "四端原生外壳（apps/）",
          "SwiftUI（macOS Tier 1 / iOS）、Tauri 2（Win/Linux）、Jetpack Compose（Android）。",
          "严格仅实现 18 个零业务设备原语（INV-03），零业务状态副本；提供 Liquid Glass、Vibrancy/Mica 与系统生物识别硬件审批界面。",
        ],
      ],
    },
    sec2Title: "3.2 Clef 二进制线协议、零端口握手与零 SQLite 因果存储",
    sec2Intro:
      "Solir 的控制面与存储体系彻底围绕“确定性重放”“低攻击面”与“毫秒级秒开”设计，在本地完全消除 SQLite 锁竞争与明文监听端口隐患：",
    clefSpecCards: [
      {
        badge: "5-BYTE WIRE PROTOCOL",
        title: "Clef 全双工二进制帧（单帧上限 16 MiB）",
        detail: "统一采用 [u8 kind][u32 big-endian len][payload] 大端序帧头，彻底替代碎片化 HTTP/SSE：0x05 HEARTBEAT 保活；0x10/0x11 RPC_REQ/RES 双向 RPC（含控制面反向推送 APPROVAL_REQUEST）；0x20–0x22 SYNC_HELLO/DELTA/SNAPSHOT 因果增量水合；0x30 BLOB_CHUNK 与 0x31 PTY_CHUNK 零 JSON 裸二进制流。",
      },
      {
        badge: "ZERO-PORT & LIFECYCLE",
        title: "标准输入 stdin 秘密握手与 ExitWithParent",
        detail: "solird 不监听任何本地 HTTP/WS 端口（启动参数 --socket <path> --handshake-stdin）。宿主通过 stdin 写入 { bootSecret, devicePubKey, hostName }，socket 强制设为 0600 权限；一旦宿主正常退出或 kill -9 崩溃，stdin 触发 EOF，控制面自动回收全部子 Agent 进程组并清理 Socket。",
      },
      {
        badge: "CAUSAL EVENT LOG",
        title: "~/.solir/ 零 SQLite 分片日志与冷归档",
        detail: "每个会话目录包含 summary.json（毫秒级侧栏加载）、events.0001.jsonl（严格单调 {epoch, seq} 且幂等键防重）、snapshot.json 周期检查点；index/sessions.bbolt 索引损坏可由日志全量重建；超过 7 天冷会话自动启用纯 Go Zstd 压缩归档。",
      },
      {
        badge: "ZERO-COPY OFFLOAD",
        title: "64 KiB 大对象卸载（solir://）与防污染隔离",
        detail: "大于 64 KiB 的附件与长输出按内容寻址卸载至 attachments/<sha256> 并生成 solir:// 句柄，桌面端走 Raw Binary ArrayBuffer IPC（INV-08）；每次运行独立使用 runs/<run-id>/ephemeral/ 临时配置目录，退出即毁，绝不污染宿主机配置文件。",
      },
    ],
    sec3Title: "3.3 OS 原生双边界沙箱与 INV-09 非乐观双签审批",
    sec3Intro:
      "针对本地编码 Agent 常见的“误删用户目录”“偷读 ~/.ssh 私钥”与“私连未知外网”三大风险，Solir 在操作系统与控制面构建双边界硬防线，并经由形式化规约严格验证（如图 4）：",
    sandboxDiagramCaption: "图 4 — Solir INV-12 可迁移 OS 沙箱、NetworkProxy 与 INV-09 双签审批联动模型",
    sandboxPillars: [
      {
        badge: "SANDBOX ROOT",
        title: "可迁移三层 <SandboxRoot> 与原生 OS 驱动",
        detail: "托管 CLI（bin/）、虚拟隔离 HOME（profiles/<name>/home/）与会话目录支持随时通过 CLEF_OP_SANDBOX_MOVE_ROOT 迁移外置磁盘；底层分别调用 macOS Seatbelt、Linux bubblewrap 与 Windows Restricted Token。",
      },
      {
        badge: "PROTECTED PATHS",
        title: "不可变敏感路径红线与 Opt-In 工具发现",
        detail: "项目仓库按 R/W 授权，参考库按 R/O 挂载；~/.ssh、~/.aws、~/.kube、~/.gnupg、Keychains、~/Desktop/Documents、.env、*.pem 及宿主原生 ~/.claude/~/.codex 强制屏蔽；未获 DiscoveryAccess 授权前禁止静默扫描宿主环境。",
      },
      {
        badge: "NETWORK PROXY & INV-09",
        title: "未知外联原地挂起 + 硬件钥匙串非乐观双签",
        detail: "沙箱禁发裸 Socket；内嵌 NetworkProxy 对未知域名在 CONNECT 协程原地挂起（不杀进程），通过 Clef 推送 ONCE / PROJECT / DENY 审批。高风险动作须在原生 Layer 2 面板由设备钥匙串 Ed25519 私钥签名与 Nonce，复核后控制面签发 ServerApprovedStamp 才生效。",
      },
    ],
    sec4Title: "3.4 INV-01~INV-13 工程不变量、后量子加密与形式化验证",
    sec4Intro:
      "跨 TS、Go、Rust 与 Swift/Kotlin 四大语言栈协作，如果仅靠人工 Code Review 极易发生架构腐化。Solir 将 13 条工程承诺转化为自动化门禁与 TLA+ 形式化模型（见表 6）：",
    invariantsTable: {
      headers: ["工程规范域", "核心不变量与阈值", "自动化校验与密码学保障工具"],
      rows: [
        [
          "UI 与状态确定性（INV-01/02/06/07）",
          "业务 React 组件禁止 useEffect、定时器与 switch；零全局单例；每个流式 Block 仅重绘自身，历史消息 0 重渲染；oxlint 零 any 且单函数复杂度 <= 10。",
          ".dependency-cruiser.cjs、自定义 oxlint 插件（stave/no-switch）、React.Profiler 断言单测与 Go AST 复杂度门禁（<= 12 / <= 95 行）。",
        ],
        [
          "原语边界与零开发残留（INV-03/04/10）",
          "全部交互收敛至强类型 AppIntent；四端原生外壳严格对等实现 18 个零业务原语；生产 Canvas 包体积含 0 KB 开发态模拟码且非宿主环境下 Fail-Closed。",
          "scripts/check-native-spec.mjs、scripts/check-prod-no-dev-glass.mjs 与全套 pnpm check:stave 流水线。",
        ],
        [
          "后量子安全与去中心化 P2P（INV-11/13）",
          "支持局域网 mDNS 与 iroh 1.x P2P 无云账号直连及自部署 BYO Relay；跨设备通道与软件升级防回滚、防冻结、防混搭。",
          "X25519 + NIST FIPS 203 ML-KEM-1024 + AES-256-GCM 传输加密；TUF 四角色 + Ed25519 + ML-DSA-87 双签校验（cargo test -p pqc-updater）。",
        ],
        [
          "TLA+ 形式化协议验证",
          "验证 CausalMonotonicity（因果序不回退）、NoUnsignedApproval（无双签不执行）、ProtectedPathsBlocked 与 EventualSync 断线收敛四项核心性质。",
          "formal/clef/ClefSync.tla 由 TLC 模型检验器在核心协议变更时运行校验，配合 go test ./... 与 cargo test --workspace 执行全栈回归。",
        ],
      ],
    },
    page8Footnotes: [
      "注 5：Solir 在 macOS、Windows/Linux 与移动端保持本地文件与交互主权；当企业需要跨部门共享 Knowledge Release、统一开发机 PVC 与企业 OIDC 账单治理时，可无缝接入 AI-Gateway 与 SkyMythos Harness。",
    ],
  },
  chapter4: {
    headerLabel: "CHAPTER 04 · AI-Gateway 与 Lyra：开源推理网关与多模型编排",
    sec1Title: "4.1 Rust 推理网关 × Go 控制面读写分离架构",
    sec1Intro:
      "AI-Gateway（AGPL-3.0-only 开源，仓库 apigo-labs/ai-gateway；另提供免运维商业托管 MaaS apigo.ai）将高性能 Rust 数据面、独立 Lyra 编排引擎与 Go 控制面整合为可私有化一键交付的统一模型枢纽。系统在设计上严格遵守读写职责分离（如图 5）：PostgreSQL 主库仅由 Go 控制面独占读写，Rust 数据面从 Redis 读取毫秒级路由与 Key 权限快照，并通过鉴权内网接口完成用量预留与同步结算。",
    gatewayDiagramCaption: "图 5 — AI-Gateway & Lyra 读写分离架构（Rust 数据面 × Lyra Engine × Go 控制面）",
    componentsTable: {
      headers: ["核心组件路径", "运行技术栈", "精确职责与隔离边界"],
      rows: [
        [
          "gateway/（tclaw-gateway）",
          "Rust 1.94",
          "数据面热路径核心：承接 OpenAI Chat Completions / Responses、Anthropic Messages、Gemini 与 Decisions 流量，执行权重选路、纯文本 SSE 跨协议转译及同步幂等用量回报。",
        ],
        [
          "crates/lyra-engine/",
          "Rust Workspace（独立进程）",
          "与 tclaw-gateway 共享镜像但作为独立进程运行（不开放 combined 模式），专门负责 Composition 合成与 Auto 自动路由决策，并将执行报告写入持久卷 lyra-data Outbox。",
        ],
        [
          "control-plane/（端口 18889 / 18888）",
          "Go 1.26 + 内嵌 React Console",
          "统筹成员账号、固定个人 Key（sk-apg-...）、供应商采购账本、逻辑模型与分时/缓存报价、Lyra 版本发布、usage_records 权威账表、OIDC SSO 及后台集成 API。",
        ],
        [
          "deploy/（Compose / Helm Chart）",
          "5 服务 Compose + deploy/helm/ai-gateway",
          "提供含 Caddy 自动 HTTPS 的五服务 Compose、数据库 003–012 增量迁移脚本、mock-llm-provider 测试上游与不可变镜像 Helm Chart。",
        ],
      ],
    },
    sec2Title: "4.2 多协议统一入口、跨协议转译与企业托管 MaaS 衔接",
    sec2Intro:
      "企业内部同时运行着 IDE 插件、Python 数据脚本、Rust CLI 与前端应用，不同框架依赖的协议完全不同。AI-Gateway 用统一内部密钥与契约消弭碎片化：",
    protocolCards: [
      {
        badge: "UNIFIED MULTI-PROTOCOL",
        title: "一把 sk-apg-... 密钥贯通四大主流模型协议",
        detail: "支持 OpenAI Chat Completions、OpenAI Responses、Anthropic Messages、Gemini 与 Decisions 请求路由；支持三条纯文本流式跨协议转译及分时/缓存写入差异化计价。",
      },
      {
        badge: "VERSIONED DISCOVERY",
        title: "版本化模型发现契约（ai-gateway.v1）",
        detail: "通过标准 GET /v1/models 契约稳定暴露逻辑模型目录、上下文窗口与可用协议能力；支持按供应商可用性与配置权重动态路由。",
      },
      {
        badge: "ENTERPRISE MAAS",
        title: "自建开源网关与托管 MaaS（apigo.ai）平滑选择",
        detail: "对合规要求全流量闭环的企业可自部署 Compose / Kubernetes 栈；对希望免除上游供应商采购与运维对接的团队，可直接选用企业版托管 MaaS apigo.ai，接口完全兼容。",
      },
      {
        badge: "ADMIN VS MEMBER ISOLATION",
        title: "严守工具边界，不混杂消费级计费功能",
        detail: "供应商采购额度仅作为管理员控制上游运行时资金余额的内部账本，系统清晰聚焦企业权限与审计，不包含公开自助注册、钱包充值或发票系统。",
      },
    ],
    sec3Title: "4.3 Lyra 多模型编排引擎：Composition 与 Auto 路由",
    sec3Intro:
      "面对关键代码评审、复杂政策研判等单一模型容易漏检的高价值任务，管理员无需改造上游应用一行代码，即可在控制台 Lyra models 页面编排发布虚拟模型 lyra/<slug>（如图 6），每次保存自动发布不可变定义版本用于审计回放：",
    lyraDiagramCaption: "图 6 — Lyra 多模型编排工作流（Composition 组合合成 & Auto 智能路由）",
    lyraModes: [
      {
        badge: "COMPOSITION MODE",
        title: "1 个综合模型 + 最多 4 个并发候选模型融合",
        detail: "按协议为 /v1/chat/completions、/v1/responses 或 /v1/messages 分别指定 1 个 Synthesizer（综合模型）与最多 4 个 Candidate 模型。Engine 并发拉取候选输出后交由综合模型交叉校验与融合，生成显著更稳健的最终答复（Responses 组合模式按规范拒绝函数工具调用）。",
      },
      {
        badge: "AUTO ROUTING MODE",
        title: "1 个路由模型按成本与能力动态择优直连",
        detail: "保存时自动捕获当时可用供应商报价集合形成候选池，运行时经 Router 快速研判请求难度与上下文类型并择优路由，遇到某上游暂时不可用时自动跳过不可用候选，保持调用方单点稳定性。",
      },
    ],
    sec4Title: "4.4 同步幂等结算保障、账单 API 与 Harness 原生对接",
    sec4Intro:
      "生产网关最严重的故障莫过于“下游服务已响应成功，但后台结算丢失或额度超支”，以及“企业 SSO 与密钥分配相互耦合”。AI-Gateway 通过四项硬工程机制彻底规避这两类事故：",
    settlementTable: {
      headers: ["治理维度", "实现机制与核心参数", "对企业稳定性与合规的价值"],
      rows: [
        [
          "同步幂等结算（无异步丢数）",
          "非流式请求在内存缓冲（上限 64 MiB）直至内网结算成功才返回 HTTP 200；SSE 流式请求在末帧暂留尾部，10 秒预算内最多 3 次有限退避重试入账后才释放结束帧。",
          "不落账绝不放行结束响应，杜绝进程崩溃导致的黑账；前置校验供应商正采购余额与成员/Key 美元硬上限，阻止超支。",
        ],
        [
          "Lyra 零二次扣费与 Outbox",
          "底层每次真实候选尝试单独通过网关结算；Engine 报告先落盘 LYRA_REPORT_OUTBOX_DIR（持久卷 lyra-data）并重放。拒绝携带 lyra.hard_cost_cap_usd 字段的越权覆盖。",
          "保证复合编排绝不出现二次重复计费；重放队列专责执行报告，维护期间保留 lyra-data 即可完整找回审计轨迹。",
        ],
        [
          "标准账单接口与严格隔离",
          "GET /api/v1/billing/records 支持 period=day/month 与 IANA 时区聚合，返回 requests、输入/输出 token 与精确 USD 十进制金额。",
          "管理员读取全平台汇总；普通成员调用严格限制仅返回本人消费记录，无法横向窥探同事用量。",
        ],
        [
          "OIDC SSO 与 Harness 集成",
          "采用 PKCE S256 + RS256 OIDC（/api/v1/auth/oidc/callback）按 (issuer, subject) 严格绑定（不凭同邮箱合号）；幂等 /api/v1/integrations/* 支持 Harness 自动开户与专属项目 Key（Cache-Control: no-store）。",
          "三类凭据（集成管理 Token / OIDC Cookie / sk-apg-... 推理 Key）彻底物理隔离；Redis 投影异常返回 HTTP 503 允许上游安全幂等重试。",
        ],
      ],
    },
    outboxNoticeLabel: "KEY INTEGRATION BOUNDARY · 接入 SkyMythos Harness 的极简路径",
    outboxNoticeText:
      "在 SkyMythos Harness 管理后台「Settings -> LLM Gateways」登记自部署 AI-Gateway（或 apigo.ai MaaS）端点及受控 Key 后，Harness 内全部 SkyBot 会话、个人开发机、Tasks/Flows 研发节点与 Autopilot 智能体即刻获得统一多协议选路、Lyra 合成增强与同步美元硬上限保护。",
  },
  chapter5: {
    headerLabel: "CHAPTER 05 · SkyMythos Harness 六大核心产品工作面详解",
    modules: [
      {
        code: "01",
        title: "5.1 SkyBot：从一次性对话框升级为结构化项目工作台",
        subtitle: "Workspace × Quick Chat vs Project Thread × 项目记忆 × OIDC 权限透传",
        paragraphs: [
          "传统 AI 对话框最大的缺陷是把“随意试问”“长期项目文件协作”和“后台正式研发”全部混合在同一个无边界会话列表里。SkyBot 在同一个工作空间中明确区分轻量的 Quick Chat 与围绕长期目标建立的 Project（项目）工作区。",
          "当团队在 Project 中推进客户反馈归因、架构文档撰写或研发预研时，多个会话分支（Thread）共享同一套项目工作目录、AGENTS.md 工程约束文件与带来源标签的 Project Memory，但保持各自的独立对话上下文——普通预研讨论也不会污染正式研发 Tasks 看板。",
        ],
        bullets: [
          "多入口即时调用：可在工作台直接输入 / 引用已发布的 Skill、连接外部 MCP 工具或 @ 指定已雇佣的数字员工协作，不需重复粘贴长段背景说明。",
          "可观测过程实况：面板右侧同步展开工具调用轨迹、知识库召回条目、产物工作树预览与待人工审批项，做到“边做边看、随时纠偏”。",
        ],
        figureCaption: "图 7 — SkyBot 项目工作区。对照引用核查上线清单，在右侧查看交付文件（示例数据）",
        figureAlt: "SkyBot 项目会话中的上线清单、条款引用和交付文件",
        figureFile: "skybot-project-workspace.png",
        specCards: [
          {
            title: "Quick Chat vs Project Thread 隔离",
            detail: "探索性问答留在 Quick Chat；进入 Project 后自动加载项目共享文件树与说明文档，互不串扰上下文。",
          },
          {
            title: "项目级 AGENTS.md 与带来源记忆",
            detail: "项目规则与决策历史附带证据来源（Source-cited），新开 Thread 瞬间继承团队既定技术约定。",
          },
          {
            title: "操作者 OIDC 权限实时透传",
            detail: "同一项目工作台下不同成员发言，严格以当前操作者自己的 OIDC 身份与工作空间权限读取资料。",
          },
          {
            title: "从会话一键转入正式 Task / Skill",
            detail: "探索清晰的工作流可作为需求输入转入 Tasks & Flows 确定性交付，或提炼沉淀为团队数字员工。",
          },
        ],
      },
      {
        code: "02",
        title: "5.2 Tasks & Flows：面向确定性软件交付的多节点研发编排",
        subtitle: "TaskSpec 不可变冻结 × YAML Flow / WorkNode × CapabilityLock × Unit Gate 门禁",
        paragraphs: [
          "面对软件研发与复杂多步骤工程交付，单纯“让一个 Agent 从头写到尾”很容易出现需求理解偏差、中途篡改校验脚本或依赖资产悄悄漂移等问题。Tasks & Flows 用工程化编排引擎把研发过程拆解为可观察、可重放的有向无环图（DAG，由结构化 Flow Template YAML 投影生成）。",
          "如图 8 与图 9 所示，每一个独立节点被称为 WorkNode（或流程内未独立发布的 Inline WorkNode），各节点仅接收明确声明的上游 Artifacts 与参数契约，并在一任务一隔离的 Task Sandbox 内按序推进，由确定性 Unit Gate 返回退出码 0 后才向人工交付可审查的 Git Diff 与变更报告。",
        ],
        bullets: [],
        diagramCaption: "图 8 — SkyMythos Tasks & Flows 多阶段研发执行流水线与门禁流转",
        figureCaption: "图 9 — 研发交付流程。画布展示需求理解、编码实现与单测门禁的依赖关系，右侧可配置节点（示例数据）",
        figureAlt: "标准研发交付流程画布与需求理解节点的配置",
        figureFile: "tasks-execution-dag.png",
        specCards: [
          {
            title: "TaskSpec 不可变冻结",
            detail: "创建 Task 时将需求、仓库基线分支、Flow 版本与个人偏好冻结为无明文密钥的 TaskSpec，隔离执行不漂移。",
          },
          {
            title: "CapabilityLock 能力版本锁",
            detail: "在启动节点前固化所绑定 Skill 与 MCP 工具版本及内容摘要，彻底避免运行期间底层脚本意外变更。",
          },
          {
            title: "确定性 Unit Gate 阻断检查",
            detail: "在节点收尾强制运行 lint、typecheck、单元测试等命令行检查，退出码非 0 拒绝流转至待合并状态。",
          },
          {
            title: "人工终审合入，拒绝自动推送主干",
            detail: "Agent 交付规范的 PR / Diff 与自检证据，由工程师通过熟悉的代码评审流程确认合入受保护分支。",
          },
        ],
      },
      {
        code: "03",
        title: "5.3 Autopilot：托管智能体、自动化规则与分级持久审批",
        subtitle: "Definition vs Run 分离 × smart_approval 分类器 × Allow/Ask/Deny 策略 × RunJournal v2",
        paragraphs: [
          "企业级 AI 不可能永远等待员工坐在浏览器前手动点击“继续”。Autopilot 负责将成熟的工作方法转化为受控自动运行的数字生产力，包含“自动化规则（Automations）”与可直接对接外部办公渠道的“托管智能体（Managed Agent Sessions）”两大支柱。",
          "在治理模型上，平台严格区分版本化的自动化定义（Automation Definition）与每一次实际触发产生的执行实例（Automation Run），并在敏感动作执行前引入 smart_approval 模型分类器与工具级 Allow / Ask / Deny 策略。当遇到生产变更、发邮件或跨库写入等 Ask 级别操作时，控制面经由 RunJournal v2 安全挂起执行并立即释放沙箱算力，直到责任人批准放行后再沿持久日志精确断点续跑。",
        ],
        bullets: [
          "四类标准化触发器：全面支持手工触发、Cron 定时排程（如每日简报与异常巡检）、外部系统 Webhook 回调与连接器事件驱动。",
          "多端 IM 实时唤醒与监督：Managed Agent 可绑定独立企业机器人由 autopilotim 运行时托管监控，在群聊或私聊中实时同步运行进展与待审批卡片。",
        ],
        figureCaption: "图 10 — 托管智能体会话。在批准或拒绝 MCP 工具调用前，核对工具名称和请求参数（示例数据）",
        figureAlt: "托管智能体会话中等待审批的 sentry.issue.resolve 工具调用",
        figureFile: "autopilot-mcp-approval.png",
        specCards: [
          {
            title: "Definition 与 Run 审计分离",
            detail: "修改未来自动化规则配置不影响历史 Automation Run 归档记录，审计追责清晰追溯到当时运行快照。",
          },
          {
            title: "smart_approval 智能分级门禁",
            detail: "高频繁只读查询策略配置为 Allow 静默通过；写操作、对外消息或删除动作自动进入 Ask 挂起审批态。",
          },
          {
            title: "RunJournal v2 断点持久续跑",
            detail: "审批等待期不占用昂贵容器或阻塞内存队列，责任人跨天点击确认后毫秒级恢复工具上下文继续推进。",
          },
          {
            title: "autopilotim 独立托管运行监控",
            detail: "为高频运维与客服型 Managed Agent 提供专属心跳健康检测、会话用量统计与 Trace 瀑布图下钻。",
          },
        ],
      },
      {
        code: "04",
        title: "5.4 AI Employees：可复用数字员工与人工把关的能力进化",
        subtitle: "角色契约 × 最小权限装配 × 经验提炼提案（Proposal） × 不篡改历史任务快照",
        paragraphs: [
          "当某位资深工程师或财务专家把一套复杂核查方法跑顺后，如何让团队新人直接复用同样的严谨度？AI Employee 将岗位名称、职责指令（Prompt）、推荐兼容模型以及所需最小权限的 Skill / Knowledge / MCP 资产封装为组织目录中可检索的标准工作单元。",
          "区别于常见平台危险的“AI 自动自我修改系统提示词”，SkyMythos 坚持“人类把关下的受控进化”：用户针对已有工作发起经验分析或训练时，系统仅生成一份附带改进理由与原始证据引用的 Skill Upgrade Proposal（改进提案），必须经人工比对差异并显式点击确认，新版指令才会保存生效，且绝不篡改正在运行中的旧任务快照。",
        ],
        bullets: [
          "双路径员工构建：既支持职责明确团队直接编写六要素配置表单，也支持从历史优质会话自动提炼草案并核对编辑，创建即刻在授权范围内可用。",
          "严格的资产与凭据解耦：员工在工作空间或组织公开范围共享后，目录可见不等于自动越权；调用外部连接器前强制校验当前操作人本人的授权状态。",
        ],
        figureCaption: "图 11 — 数字员工训练。根据带教资料和反馈，审阅待确认的职责改进建议（示例数据）",
        figureAlt: "客户反馈归因专员的训练资料、带教反馈和职责改进建议",
        figureFile: "employees-skill-upgrade.png",
        specCards: [
          {
            title: "两种零摩擦创建与训练模式",
            detail: "支持直接结构化编写六要素定义，也支持从过往有效工作经验提炼并对比生成升级草案。",
          },
          {
            title: "目录公开共享，零个人密钥随行",
            detail: "员工配置内严禁封存私人 Git Token 或外部密码，不同成员复用同一员工时均按各自身份鉴权。",
          },
          {
            title: "基于证据的 Skill 提案审阅",
            detail: "系统清晰标注哪些历史轨迹有效、哪些已过期，拒绝盲目采信偶发样本，并列明每一处 Prompt 修改对比。",
          },
          {
            title: "旧任务快照隔离保障稳定",
            detail: "确认保存员工新版本只作用于后续新建会话与任务，运行中的 Task 仍严格沿用启动时冻结的快照。",
          },
        ],
      },
      {
        code: "05",
        title: "5.5 Enterprise Knowledge：LightRAG 知识图谱与记忆分层治理",
        subtitle: "草稿-发布双态机制 × 向量与知识图谱混合检索 × 同版本原文溯源 × Memory 严格隔离",
        paragraphs: [
          "企业引入 RAG 最常见的问题是“把半成品草稿与聊天垃圾全倒进一个向量库”，导致员工查制度时答非所问，甚至无法核实结论引自哪份文件的第几版。Harness Knowledge 采用严格的“个人 / 工作空间 / 共享 / 公开市场 Release”目录体系与“草稿 → 单篇发布（Published Release）→ 解析索引”生命周期（如图 12），确保任何未校对草稿永不污染在线问答。",
          "LightRAG 为文档片段建立向量索引，并关联跨章节的实体关系。直接检索片段时，结果按相关度排序。以图 13 的网络出站策略为例，审核人可核对命中片段的文档版本，再打开原文确认适用范围。",
        ],
        bullets: [],
        diagramCaption: "图 12 — LightRAG 企业知识生命周期与同版本原文溯源管道",
        figureCaption: "图 13 — 知识库直接片段检索。按相关度查看命中的段落，并核对文档版本和原文（示例数据）",
        figureAlt: "网络出站策略的检索结果，包含相关度、版本和原文入口",
        figureFile: "knowledge-lightrag-citation.png",
        specCards: [
          {
            title: "严格区分“知识库”与“记忆（Memory）”",
            detail: "Knowledge 存放组织共识文档（草稿不可见、发布才索引）；Memory Candidate 异步从工作证据提炼偏好与线索，绝不把聊天流水账混入权威知识库。",
          },
          {
            title: "个人、项目、员工三层记忆隔离",
            detail: "Personal Memory、带来源 Project Memory 与 Employee Memory 分别归口作用域；研发 Task 冻结带入确定偏好，确保高可读性与低噪声。",
          },
          {
            title: "飞书 / 国际版 Lark Docx 指定同步",
            detail: "支持成员个人授权或官方 CLI 同步指定飞书/Lark 文档 URL 变更至知识库草稿，经过发布审校后刷新 LightRAG 索引。",
          },
          {
            title: "Memory Index Outbox 事务一致性",
            detail: "经人工审阅确认的权威记忆落盘 PostgreSQL，并通过同事务 Outbox 异步刷新检索投影，彻底消除状态幻觉。",
          },
        ],
      },
      {
        code: "06",
        title: "5.6 Vault & InBox：零明文出站凭据与跨空间统一审批治理",
        subtitle: "双层连接目录 × 出站 Vault Gateway 白名单 × 容器零 Secret × 统一 ActionProposal 待办流",
        paragraphs: [
          "在一个高活跃企业平台中，连接器故障与权限失控往往发生在两个盲区：其一，容器沙箱一旦能读取明文环境变量里的上游 Key 或个人 Token，任何恶意第三方脚本都可能通过外联接口把秘钥传出企业；其二，各空间分散产生的审批请求散落各处，导致关键交付停滞等待。",
          "为此，SkyMythos 将管理员级的「企业连接目录」与成员个人的「个人授权」拆开，所有出站 API 与个人 Git 访问全部经由包含 allowedHosts 白名单校验的 Vault Gateway 转发代理，沙箱容器内部零明文 Secret 落盘；同时所有需要人工拍板的 ActionProposal、工具审批与员工升级提案统一收敛至 InBox 治理中心集中处置。",
        ],
        bullets: [
          "缺失连接主动拦截引导：当选用的员工或 Flow 依赖某项 Connector Slot 但当前操作人尚未授权时，系统明确阻断并指引其完成本人 OAuth 绑定，绝不借用管理员或创建者密钥越权代跑。",
          "秒级撤销即时断流：成员在 Connectors 撤销某项个人授权或管理员下线接入点后，后续一切出站代理新请求即时失效并记录审计日志。",
        ],
        figureCaption: "图 14 — 收件箱。集中查看需要回答的问题与等待验收的交付项（示例数据）",
        figureAlt: "收件箱中待回答的问题和待验收的交付项",
        figureFile: "vault-inbox-governance.png",
        specCards: [
          {
            title: "企业连接目录 vs 成员个人凭据",
            detail: "Admin 仅登记规范服务地址与 OAuth App；成员绑定自有凭据（User Git Credential 等），共享资产绝不带出私人 Secret。",
          },
          {
            title: "Vault Gateway allowedHosts 硬校验",
            detail: "容器内无明文上游密钥；出站请求统一在代理层按任务绑定的允许域名列表替换凭据，越权域直接 EGRESS_DENY。",
          },
          {
            title: "InBox 统一人工把关中枢",
            detail: "汇聚各工作空间的敏感 MCP 工具确认、外部通知拟发稿及数字员工能力升级审批，附带上下文摘要一屏拍板。",
          },
          {
            title: "完整合规审计取证线索",
            detail: "每一次审批决定、操作人 IdentityLink 与 Vault 代理转发均带时间戳落库，无缝满足金融、政企与内审留痕要求。",
          },
        ],
      },
    ],
  },
  chapter6: {
    headerLabel: "CHAPTER 06 · 云原生架构、企业 IM 协同与可观测治理",
    sec1Title: "6.1 五层云原生架构与 OCI / gVisor / 无状态云 E2B 三条沙箱路线",
    sec1Intro:
      "面向企业数据中心与私有 Kubernetes 集群，SkyMythos Harness 采用清晰的五层解耦云原生架构（如图 15），并在计算运行时层面提供三条渐进式隔离路线以适配不同行业的安全密级需求：",
    archDiagramCaption: "图 15 — SkyMythos Harness 五层云原生部署与三条沙箱运行时路线全景",
    layersTable: {
      headers: ["架构平面 / 运行时路线", "核心组件与基础设施选型", "高可用与隔离设计要点"],
      rows: [
        [
          "1. 协同与接入入口层",
          "Next.js Web Console、企业 IM 网关（autopilotim）、OpenAPI v1 与企业 SSO/OIDC。",
          "统一收敛 Web 与 IM 对话消息、审批卡片与外部系统事件，所有入口共享同一套双层鉴权逻辑。",
        ],
        [
          "2. 控制面与资产目录",
          "Workspace RBAC、TaskSpec 编译器、Flow 调度器、Knowledge 发布流、Connector 目录与 RunJournal v2。",
          "事务化维护业务权威状态（PostgreSQL），所有敏感配置写入均严格加密不回显。",
        ],
        [
          "3. 统一模型与检索底座",
          "AI-Gateway / Lyra（或托管 apigo.ai）、LightRAG 混合检索（PGVector + 图谱）、Mem0 投影索引。",
          "LLM Gateway 与 Embedding Gateway 独立健康探针，支持内部加密算力与合规外部网关混合编排。",
        ],
        [
          "4. 隔离计算与三条沙箱路线",
          "Personal Dev Env（全局单人 PVC /workspace & /home/fusion）+ 三可选 Task Sandbox 路线：",
          "① 标准 OCI 容器（内置 agent-sandbox 默认）；② 强内核隔离 gVisor（集群验证 runsc handler 后启用）；③ 无状态云 E2B 池（对接 OpenKruise Agents 0.6.0 构建 e2bpool）。",
        ],
        [
          "5. 遥测、账单与持久化存储",
          "PostgreSQL、S3 兼容大对象存储、OpenTelemetry Collector 与 GreptimeDB 时序链路仓库。",
          "全面记录 Trace/Span、Sandbox 状态变迁与精确网关用量，配合备份策略支撑多部门生产扩容。",
        ],
      ],
    },
    sec2Title: "6.2 平台四道安全防线（替代脆弱的提示词自律）",
    sec2Intro:
      "在 SkyMythos 的企业安全规范中，“让大模型在 Prompt 里保证不删库”绝不视为有效防线。真正的工程安全由以下四道平台机制串联保证（表 10）：",
    securityTable: {
      headers: ["安全防线层级", "底层工程实现机制", "实际硬约束效果"],
      rows: [
        [
          "第一道：双层 RBAC 与 IdentityLink",
          "Organization（Admin/Operations/Member）与 Workspace（Admin/Member/Viewer）物理分层；飞书/Lark/Slack 绑定严格校验显式 IdentityLink。",
          "严禁跨空间读取未授权资料，平台运维权不自动等同于业务私有会话查阅权，杜绝同邮箱自动合号漏洞。",
        ],
        [
          "第二道：零明文 Vault Gateway",
          "TaskSpec 不包含任何 Secret；容器内零环境变量明文密钥；出站请求经 Vault Gateway allowedHosts 白名单代理注签。",
          "彻底免疫 Prompt Injection 诱导印出环境变量或把公司私有 Token 发送到攻击者服务器的泄密路径。",
        ],
        [
          "第三道：沙箱运行时与 NetworkPolicy",
          "计算运行于 OCI / gVisor runsc / OpenKruise E2B 隔离池，配合集群 Kubernetes NetworkPolicy；个人开发机仅暴露声明端口。",
          "横纵向网络流量受最小范围封锁，未获批准的外网探索与未授权内网横移在网络层被直接丢弃。",
        ],
        [
          "第四道：分级审批与 RunJournal v2",
          "ActionProposal 人工审阅、smart_approval 风险定级与工具 Allow/Ask/Deny 策略配合持久恢复日志。",
          "只读验证自动平稳放行，高影响外发、合并、删改动作必经人类在场确认后方可断点续跑执行。",
        ],
      ],
    },
    sec3Title: "6.3 飞书 / Lark / Slack / 企微 / 钉钉五大 IM 协同矩阵与身份红线",
    sec3Intro:
      "为了把 Harness 与 Solir 的能力无缝送达员工日常办公入口，平台统一支持五大主流企业 IM（见图 16 与表 11）。在平台设计中，不同 IM 的企业认证（SSO）、平台共享 Bot 与 Managed Agent 独立机器人能力边界被清晰划定，并在底层实施四项身份红线：",
    imDiagramCaption: "图 16 — 企业五大 IM 渠道统一登录（SSO）、平台共享 Bot 与 autopilotim 独立托管接入架构",
    imMatrixTable: {
      headers: ["企业 IM 渠道", "企业统一登录 SSO", "平台共享 Bot", "Managed Agent 独立 Bot（协议）", "个人文档 / CLI 授权"],
      rows: [
        [
          "飞书（Feishu）open.feishu.cn",
          "支持（含受控自动开户）",
          "支持（WebSocket 长连接）",
          "支持（WebSocket 长连接：App ID + App Secret）",
          "支持（指定 Docx URL 拉取 + Lark CLI）",
        ],
        [
          "国际版 Lark open.larksuite.com",
          "支持（含受控自动开户）",
          "支持（WebSocket 长连接）",
          "支持（WebSocket 长连接：App ID + App Secret）",
          "支持（指定 Docx URL 拉取 + Lark CLI）",
        ],
        [
          "Slack api.slack.com/apps",
          "支持（含受控自动开户）",
          "不适用（使用 Managed Agent）",
          "支持（HTTP Events API：App ID + Bot Token + Signing Secret）",
          "支持个人授权与 Canvas MCP",
        ],
        [
          "企业微信（WeCom）管理后台",
          "不支持（专注 IM 协同）",
          "不适用（使用 Managed Agent）",
          "支持（智能机器人 WebSocket：Bot ID + Secret）",
          "暂不适用",
        ],
        [
          "钉钉（DingTalk）open.dingtalk.com",
          "不支持（专注 IM 协同）",
          "不适用（使用 Managed Agent）",
          "支持（内部应用 Stream：AppKey + AppSecret + RobotCode）",
          "暂不适用",
        ],
      ],
    },
    sec4Title: "6.4 企业身份与 IM 渠道四项安全治理红线",
    imRules: [
      {
        title: "单一组织仅激活一组渠道且持久化必需",
        detail: "企业 IM 要求 PostgreSQL 持久化模式；可预存多组渠道，但同一时间组织内仅有一组激活渠道。若从飞书/Slack 切往仅 IM 渠道（企微/钉钉），原企业 SSO 登录与旧渠道机器人即刻停用（本地账密登录保留）。",
      },
      {
        title: "App Secret 与 Signing Secret 只写不回显",
        detail: "所有开发者密钥保存或轮换后立即加密落库，Web 控制台与内部 RPC 接口绝不向前端明文回显任何凭证内容。",
      },
      {
        title: "1:1 IdentityLink 绑定与严禁同邮箱自动合号",
        detail: "开启自动开户时首次 SSO 仅在 Public Workspace 创建 Member；已有本地账号成员必须在个人资料「登录方式」页面完成 1:1 显式绑定，解绑前须校验已设本地登录密码。",
      },
      {
        title: "群聊按当前发言人精确还原权限，绝不放大授权",
        detail: "无论平台共享 Bot 还是 Managed Agent 独立机器人，处理私聊或群聊指令时一律按当下发言人的 IdentityLink 恢复其本人平台与工作空间权限；未绑定成员发言仅按群规则收录，绝不借用建群人权限执行任务。",
      },
    ],
    sec5Title: "6.5 OpenTelemetry 四视图链路透视、生态对比与三项诚实边界",
    sec5Intro:
      "SkyMythos 拒绝让团队对着冰冷的底层容器日志大海捞针，而是围绕真实业务对象提供四个关联可观测视图以及 Autopilot 用量闭环面板（表 12）：",
    observabilityTable: {
      headers: ["观测视图与路由参数", "核心观测指标", "标准三步下钻排查路径"],
      rows: [
        [
          "观测总览 Overview（observability）",
          "近期全空间执行活跃度、成功与失败分布趋势及高延迟热点入口。",
          "第一步：从业务视角锁定故障所属类型（SkyBot Turn / Managed Session / Task Attempt / Automation Run），绝不混用运行 ID。",
        ],
        [
          "执行追踪 Executions（?scope=runs）",
          "按业务对象过滤（含 scope=managed_agent）查看节点状态变迁、上下文装配详情与知识召回条目。",
          "第二步：核对本次执行实际装配的知识引用版本与工具入参摘要，判断是否因绑定过宽原始资料触发瓶颈。",
        ],
        [
          "用量与成本 Cost & Autopilot 用量（cowork/dashboard）",
          "按模型、时间维度统计 Input/Output/Cache 读写 Token 与美元成本，内嵌 Trace 瀑布图。",
          "第三步：沿 OpenTelemetry Trace & Span 调用树精确对比每次推理耗时、单测报错堆栈或门禁重跑次数。",
        ],
        [
          "采集链路 Collection（?scope=collection）",
          "实时巡检 OTel Collector 与 GreptimeDB 时序存储通道连通健康度与计价目录完整性。",
          "保障底座：注意“面板费用显示未知或缺失不代表模型调用免费”，上线前必检 Collection 健康与模型计价登记。",
        ],
      ],
    },
    diagnosticSignals: [
      {
        badge: "SIGNAL 01",
        title: "上下文膨胀信号",
        detail: "若某节点连续多轮输入 Token 陡增而输出极少，说明上下文绑定了过宽历史或原始日志，应改用具名输出约束与 LightRAG 按需检索。",
      },
      {
        badge: "SIGNAL 02",
        title: "门禁循环信号",
        detail: "若研发 WorkNode 多次重试且均卡在同一报错堆栈，应停止盲目重跑，根据 Span 日志补充清晰工程约束或降级人工修补。",
      },
      {
        badge: "SIGNAL 03",
        title: "采集与计价校验信号",
        detail: "一旦用量图表空白，应立即排查 OTel Collector 状态与 AI-Gateway 逻辑模型报价设置，保持全链路账实一致。",
      },
    ],
    sec6Title: "6.6 全栈方案能力对比与三项诚实工程边界",
    comparisonTable: {
      headers: ["对比维度", "常规聊天对话工具", "个人终端 Coding CLI", "静态 RPA / 工作流引擎", "SkyMythos 全栈体系"],
      rows: [
        [
          "终端执行与 OS 级隔离",
          "无本地执行面",
          "强本地能力但缺统一 OS 红线与双签",
          "依赖预设静态脚本",
          "Solir 原生四端 + Seatbelt/bwrap/Token + INV-09 双签",
        ],
        [
          "多模型选路与同步账单",
          "单厂商绑定或按人头收费",
          "个人直连 Key，易散落超支",
          "简单 HTTP 转发易丢数",
          "AI-Gateway/Lyra（64 MiB/SSE 同步结算 + 美元上限）",
        ],
        [
          "团队资产复用与不泄密",
          "Prompt 复制分享且无法带环境",
          "手写配置文件难以跨部门推广",
          "流程图可导出但无知识图谱",
          "AI Employee + LightRAG Release + 零明文 Vault 隔离",
        ],
        [
          "确定性门禁与全链路审计",
          "人工肉眼核查生成正文",
          "人工看终端日志，无统一审计",
          "仅看节点成功状态码",
          "TaskSpec + Unit Gate + RunJournal v2 + OTel/GreptimeDB",
        ],
      ],
    },
    boundaries: [
      {
        badge: "BOUNDARY 01 · 私有部署≠零出站",
        title: "部署位置由企业掌控，但数据出站取决于实际网关与连接器指向",
        detail: "即使控制面与沙箱均部署在企业私有集群内，若模型网关或外部 MCP 指向公有云地址，提示词与工具参数仍会按配置出站，必须经网络出站审计确认。",
      },
      {
        badge: "BOUNDARY 02 · 运行完成≠自动合入上线",
        title: "交付可核查变更与门禁证据，主干合入与生产发布由团队拍板",
        detail: "Harness 严格交付带单元测试证据的 Draft Diff 或文档报告，绝不绕过企业既有 Code Review 与受保护分支管控策略。",
      },
      {
        badge: "BOUNDARY 03 · 演示情境≠真机生产验收",
        title: "官网案例展示与本地单节点演示仅用于说明工程机制",
        detail: "正式投入大规模多部门并发使用前，必须在目标集群实测 gVisor / E2B 运行时、持久卷恢复演练与高可用容灾切换。",
      },
    ],
  },
  chapter7: {
    headerLabel: "CHAPTER 07 · 八大企业岗位全景与六大深度实践案例",
    sec1Title: "7.1 覆盖研发、产品、IT 及五大核心职能部门的落地全景",
    sec1Intro:
      "企业引入 Harness 后最显著的价值，是研发与非研发团队不必使用两套割裂的系统——所有人基于同一套工作空间权限、LightRAG 知识中心与统一网关安全协作（表 14）：",
    rolesTable: {
      headers: ["职能部门", "高频应用场景与标杆工作", "依托的核心全栈能力", "交付物标准与人类拍板红线"],
      rows: [
        [
          "软件研发（Engineering）",
          "功能需求拆解、跨文件改动实现、单测补齐、PR 预审与多仓联动排错。",
          "Solir ADE、Tasks & Flows、Personal Dev Env PVC、Unit Gate。",
          "交付代码 Diff、检查日志与风险预审摘要；工程师亲审合入保护分支。",
        ],
        [
          "产品管理（Product）",
          "多渠道客户反馈聚类归因、PRD 边界自检（完整性/歧义）与跨部门发布简报。",
          "SkyBot Project、LightRAG 历史方案图谱、AI Employee。",
          "输出带客户原文出处的归因报告与发布清单；产品经理决定路线取舍。",
        ],
        [
          "IT 与运维（IT & Admin）",
          "多模型网关配额巡检、组织权限与审计日志巡检、内部 IT 自助问答。",
          "AI-Gateway/Lyra Console、OTel 可观测四视图、Autopilot。",
          "输出异常巡检与配额报告；Admin 手工拍板账户封禁、密钥轮换与集群扩容。",
        ],
        [
          "人力资源（HR）",
          "简历结构化初筛对照、劳动合同与协商变更合规文书起草、离职交接核查、月度算薪交叉核对。",
          "AI Employee（HR 助手）、《员工手册》LightRAG 发布库、Vault 隔离。",
          "输出程序核对单与合同依据对照；最终录用淘汰、用印签发与定薪由 HRBP 拍板。",
        ],
        [
          "财务审计（Finance）",
          "费用报销票据规则初审、多渠道往来台账核对、月度预算执行差异与经营简报。",
          "Tasks 确定性脚本算核、LightRAG 报销制度库、同版本原文引用。",
          "输出直达原始单据差异表与底稿；会计入账、付款放行与审计签字由财务负责人批准。",
        ],
        [
          "法务合规（Legal）",
          "第三方采购与销售合同对照企业标准范本批注风险条款、关键履约里程碑提取。",
          "LightRAG 标准合同库、Skill 审阅模板、InBox 人工审校流。",
          "输出条款差异清单与替代措辞建议；法律意见书与签章决定权归属执业法务。",
        ],
        [
          "市场运营（Operations）",
          "多渠道产品声量聚类、品牌规范一致性审核、多端宣传素材结构化改写与 SOP 维护。",
          "SkyBot 协作工作区、品牌规范 Knowledge Release、Autopilot。",
          "输出结构化周报与多端文案初稿；公关发布与预算投放由运营总监签发。",
        ],
        [
          "销售与售前（Sales）",
          "客户背景快检简报、历史标书与技术规范库应答起草、拜访纪要结构化同步。",
          "LightRAG 已批准产品资料与案例库、Managed Agent 飞书/Lark 助手。",
          "输出标书初稿与客户洞察卡片（标注未证实项）；对外报价与商务承诺由销售确认。",
        ],
      ],
    },
    sec2Title: "7.2 深度实践案例 01：产研多仓 Git 确定性工程交付",
    sec3Title: "7.3 深度实践案例 02–03：IM 值班运维闭环与财务对账溯源",
    sec4Title: "7.4 深度实践案例 04–06：法务人事合规、飞书运营简报与 AI 员工复利",
    cases: [
      {
        code: "CASE 01 · SOFTWARE ENGINEERING",
        title: "中型研发团队：多仓库 Git 需求开发与确定性门禁交付",
        subtitle: "用 Tasks & Flows + Personal Dev Env 取代无头绪的长对话编码与手工拼贴验证",
        roleTag: "适用部门：产研工程团队 · 核心特性：TaskSpec + CapabilityLock + Unit Gate",
        background: "团队维护多个核心微服务仓库，日常中低复杂度的接口扩展、参数校验补全与自动化测试编写占用了高级工程师近四成精力；此前使用普通 AI 助手常因上下文跨度大而破坏既有工程规范或遗漏边界单测。",
        dilemmas: [
          "多成员本地开发环境差异大，聊天框生成的补丁经常在本机跑不通 lint 与集成测试；",
          "高级工程师不愿把个人受限仓库 Access Token 写入任何共用脚本，导致团队自动化无法共享。",
        ],
        harnessSolution: "技术负责人在 Harness 定义标准 4 节点 Flow Template（需求拆解 → 仓库改动 → 单测补齐 → 预审检查）。成员以本人 OIDC 登录并发起 Task，TaskSpec 冻结基线分支与 CapabilityLock 版本锁，通过本人 Vault 绑定授权拉取私有代码并在独立沙箱内运行。",
        deliverablesContract: "输出结构化变更清单、规范 Git Diff（PR Draft）、Unit Gate 全部通过的退出码 0 证据包；绝不绕过 Code Review 自动合入主干。",
        takeaway: "工程师的专注力从机械编码与重复搭测试脚手架中释放，集中于真正架构设计与关键代码审查，且零个人 Git 凭据泄露风险。",
      },
      {
        code: "CASE 02 · ON-CALL & IT OPERATIONS",
        title: "SRE 与 IT 值班团队：飞书 / Slack 托管智能体全天候排障闭环",
        subtitle: "Autopilot Managed Agent + MCP 只读放行 / 变更审批 + OpenTelemetry 追踪串联",
        roleTag: "适用部门：运维 / IT 与值班工程 · 核心特性：autopilotim + smart_approval + OTel Trace",
        background: "跨时区或高频上线期间，值班群深夜频繁涌入接口报错与配额告急咨询，值班工程师需要登录三套系统排查 Trace、容器健康与网关余额，平均首响与初判耗时超过 25 分钟。",
        dilemmas: [
          "如果放开全部生产控制权给机器人存在极大误重启风险；如果完全只做静态问答又解决不了查链路、验状态；",
          "大群内不同岗位的同学都有可能 @ 值班机器人，必须防止低权限成员借此绕过数据隔离。",
        ],
        harnessSolution: "运维部门部署托管在 autopilotim 运行时的值班 Managed Agent，直连飞书 / Slack 群。将健康探针与只读 OTel Span/AI-Gateway 状态查询 MCP 设为 Allow；将限流调整、Pod 重启或配置修改动作强设为 Ask。群内任何人发言均按其 IdentityLink 还原对应访问权限。",
        deliverablesContract: "群内秒级返回定位报告（含 OTel Trace ID 与异常 Span 摘要）；任何变更建议生成高对比度 Ask 审批卡片，获值班 Lead 点击确认后由 RunJournal v2 断点恢复执行。",
        takeaway: "实现“只读诊断秒级自动闭环，写变更操作毫秒级挂起等人拍板”的最佳值守平衡。",
      },
      {
        code: "CASE 03 · FINANCE & INTERNAL AUDIT",
        title: "财务与内审团队：多系统往来对账与高合规票据异常核查",
        subtitle: "确定性脚本计算 + LightRAG 财务制度同版本原文引用，消除大模型心算误差",
        roleTag: "适用部门：财务 / 内审 / 风控 · 核心特性：Sandbox Python 对账 + 引用角标溯源",
        background: "每逢月末结账与季度审计，财务人员需要把支付通道导出流水、ERP 应收台账与员工差旅报销单做交叉对账，同时核验超标票据是否符合最新修订的集团差旅管理办法。",
        dilemmas: [
          "大模型直接“心算”上千行财务金额极易产生幻觉编数，财务总监绝不敢在未见底稿的情况下签字；",
          "内部财务制度每年都有微调，普通助手引用过时文档会导致初审口径错误。",
        ],
        harnessSolution: "财务团队将最新生效版《差旅与费用报销管理办法》按 Release 发布至部门 LightRAG 知识库，同时配置标准数字员工：指令严格规定“所有金额汇总与差异对比必须在 Sandbox 中调用可审计 Python 脚本计算，禁止语言模型口算”；每条超标判定必须附上 LightRAG 同版本原文条款。",
        deliverablesContract: "交付结构化对账差异底稿（附可执行计算脚本与单据映射编号）与超标条款引文清单；所有入账调整与付款审批仍由财务负责人线下复核签名。",
        takeaway: "用“代码级准确计算 + 版本锁定制度原文溯源”，打通 AI 进入高严谨财务内审流程的信任最后一公里。",
      },
      {
        code: "CASE 04 · LEGAL & HUMAN RESOURCES",
        title: "法务与 HR 协同：标准合同条款预审与劳动用工合规文书生成",
        subtitle: "Workspace 双层权限隔离 + 标准模板合规红线对比 + 显式人机审校流",
        roleTag: "适用部门：法务 / HRBP · 核心特性：Workspace 隔离 + 标准范本对比 + InBox 审校",
        background: "销售与采购旺季期间，法务部每天面对大量第三方非标合同初审；HR 团队在处理跨区域调岗、离职交接与年假折算时，同样需要准确引用多版规章条款并起草严谨合规文书。",
        dilemmas: [
          "员工合同、薪资异动及尚未公开的商务条款高度敏感，绝对禁止跨工作空间混用或拿去做模型微调；",
          "不同实习生或新 HRBP 起草文书的严谨程度参差不齐，极易遗漏告知义务与程序确认节点。",
        ],
        harnessSolution: "为法务与 HR 建立各自独立鉴权的私有 Workspace（组织管理员亦不越权访问成员私有会话），将现行版《员工手册》与《公司标准合同评审清单》发布为知识基准；数字员工按规范模板输出批注红线表与程序核对清单，高风险函件经由 InBox 推送专职法务或 HRD 复核。",
        deliverablesContract: "输出风险条款对比表、修订备选措辞与交接核查表；严禁任何 AI 系统代替执业律师或人力资源部门执行对外发送与用印动作。",
        takeaway: "守住数据隐私与执业责任两道底线，将资深专家评审方法标准化赋权至一线业务同事。",
      },
      {
        code: "CASE 05 · OPERATIONS & LEADERSHIP BRIEFING",
        title: "企业运营与管理层：飞书 / Lark 知识自动同步与每日经营简报",
        subtitle: "飞书 Docx URL 同步 × Autopilot 定时排程 × 跨渠道舆情与运营指标归因",
        roleTag: "适用部门：业务运营 / PM / 管理层 · 核心特性：飞书 Docx 同步 + Cron Automation",
        background: "产品与运营每日散落在飞书群讨论、客户支持工单、线上变更通告与业务指标看板里的碎片信息极多，团队负责人每天需要花费 1.5 小时手动整理晨会对齐简报。",
        dilemmas: [
          "管理文档每天在飞书内持续修订，静态导入 PDF 过两天就过期，人工重传又难以坚持；",
          "一旦某个定时汇总任务失败，群里无人知晓导致早会前手忙脚乱。",
        ],
        harnessSolution: "运营团队授权同步指定关键飞书 / Lark Docx 文档 URL 进入知识草稿区并审校发布；在 Autopilot 配置每日早 8 点定时的 Automation Definition，聚合已发布变更说明、前一日工单聚类及业务健康摘要，生成简报推送至管理飞书群。",
        deliverablesContract: "定时向指定汇报群发送带引用溯源链接的结构化简报；若因上游数据源授权过期触发故障，立即在 OTel 观测与管理台推送告警提醒。",
        takeaway: "保持在线知识源新鲜度与每日组织信息对齐，同时以清晰失败通知替代“静默出错”。",
      },
      {
        code: "CASE 06 · ORGANIZATIONAL COMPOUNDING",
        title: "跨部门能力中心：将优质实战案例持续复利为企业 AI Employee",
        subtitle: "Memory Distillation 证据提炼 × Skill Upgrade Proposal 审阅 × Lyra 成本效能优选",
        roleTag: "适用部门：全企业 AI 卓越中心（CoE）· 核心特性：经验提案升级 + AI-Gateway 成本对比",
        background: "一家引入全栈 AI 工具 6 个月的制造与科技企业，内部已经涌现出十多个极其高效的工作方法，但仍然局限在发明者自己的工作台会话中；同时部分重型脚本一味调用最贵旗舰模型导致月度账单陡升。",
        dilemmas: [
          "如何安全地把一线员工在 SkyBot 上打磨出来的最佳实践推广给全公司几百人使用，而不改变原会话稳定性？",
          "如何在不损失复杂问题准确率的前提下，降低常规预处理与总结环节的模型开支？",
        ],
        harnessSolution: "企业卓越中心通过「从工作经验学习」入口筛选已验证案例，生成待审阅的 Skill Upgrade Proposal；经领域专家确认后发布入企业员工目录。同时结合 AI-Gateway 日月账单 API 与 Lyra Auto 路由，将常规分类步骤切换至高效性价比候选模型，仅在最终综合研判调用 Lyra Composition 融合增强。",
        deliverablesContract: "半年沉淀 28 个经过生产检验的企业级标准数字员工；通过 Lyra 分级选路与可观测上下文治理，单任务无效重复消费大幅下降。",
        takeaway: "真正实现“让 AI 完成具体繁重工作，让经过审校的方法论、知识与优化策略作为复利资产长留在企业”。",
      },
    ],
  },
  chapter8: {
    headerLabel: "CHAPTER 08 · 企业私有化接入、POC 验收标准与结语",
    sec1Title: "8.1 五类接入准备分工、真实出站核查与六步 POC 取证标准",
    sec1Intro:
      "为了帮助企业在 2 周试点周期内高效完成架构验证并拿到硬核验收结论，我们建议按照表 15 明确企业内部分工（注意：能维护基础设施不自动代表有权限查阅各业务私有内容），并在开机试点前先核对全链路出站地址：",
    prepTable: {
      headers: ["准备材料类别", "上线试点前须明确的核心清单", "企业侧建议负责角色"],
      rows: [
        [
          "1. 试点工作范围契约",
          "选定 1–2 个具体任务（如限定研发仓库特性改动或合规核查）、输入样本、明确不做的排除项。",
          "业务或研发负责人",
        ],
        [
          "2. 身份、SSO 与空间架构",
          "参与成员名单、企业 SSO（飞书/Lark/Slack/OIDC）策略、Organization 与 Workspace 角色矩阵。",
          "组织 Admin / IT",
        ],
        [
          "3. 模型网关与工具授权",
          "AI-Gateway / apigo.ai 实际地址、LLM 与 Embedding 端点、Git 托管与受控 MCP 许可清单。",
          "平台运维 / 架构师",
        ],
        [
          "4. 云原生计算与持久化",
          "Kubernetes 集群版本、PVC StorageClass 规格、NetworkPolicy 出站策略与私有镜像拉取仓库。",
          "基础设施 / 安全团队",
        ],
        [
          "5. 权威知识来源治理",
          "拟导入知识试点范围的文档目录、原文访问权限、飞书同步边界与失效归档规则。",
          "知识管理负责人",
        ],
      ],
    },
    egressWarningTitle: "接入前必查：私有化部署不自动等于“零外部数据发送”",
    egressWarningText:
      "控制面与沙箱均运行在企业私有集群内部，并不意味着没有出站网络流量。如果模型端点、代码托管或企业 IM 位于内网边界之外，提示词与工具参数仍会按配置出站。上线试点前请安全团队逐项核查四条真实传输路径：",
    egressChecklist: [
      "模型推理链路：确认 LLM Gateway 与 Embedding Gateway 指向内网私有算力服务还是合规审批的外部云端端点。",
      "代码与连接器出口：核查 Git 托管地址、飞书/Lark/Slack/企微/钉钉及接入 MCP 服务端的最小出站防火墙列表。",
      "持久化存储落盘：核实 PostgreSQL、S3 兼容存储及 OpenTelemetry / GreptimeDB 遥测库的集群内网加密与访问角色。",
      "撤销断流实测：试点期间专门测试一次撤销某成员个人授权或连接，验证后续一切新建请求是否立刻遭 Vault 拒止。",
    ],
    sec2Title: "8.2 六步标准化 POC 验收取证流程（拒绝口头估算，凭截图与日志验真）",
    sec2Intro:
      "官网中的交互演示仅用于解释工程机制。在正式交付验收环节，建议技术与安全负责人按以下六个步骤逐项执行并保存截屏与审计记录：",
    pocSteps: [
      {
        num: "01",
        title: "真实身份登录与越权隔离",
        standard: "使用企业 SSO 或真实测试账号登录 Console，验证 Workspace 边界隔离，且平台管理员不自动直读成员私有会话。",
        evidence: "验证：SSO IdentityLink 记录 & 跨空间拒绝视图",
      },
      {
        num: "02",
        title: "模型调用归属与同步结算",
        standard: "分别调通 LLM 与 Embedding Gateway；若对接 AI-Gateway/Lyra，验证消费记录归属准确且未超预算门控。",
        evidence: "验证：/api/v1/billing/records & 逻辑模型返回 ID",
      },
      {
        num: "03",
        title: "个人开发机 PVC 持久化",
        standard: "启动 Personal Dev Env 在 /workspace 写入文件后执行停机重建 Pod，确认恢复后工作区目录完整保留无丢失。",
        evidence: "验证：PVC 挂载状态 & 重启后文件校验哈希",
      },
      {
        num: "04",
        title: "知识库发布与原文溯源",
        standard: "导入测试制度并验证未发布草稿不可被检索；点击发布后执行提问，核实引用角标能弹出同一版本原文段落。",
        evidence: "验证：Published Release 记录 & 原文对比截图",
      },
      {
        num: "05",
        title: "约定试点任务全链路执行",
        standard: "完整运行选定研发 Task（含 CapabilityLock 与 Unit Gate 退出码 0）或 Autopilot 托管任务，下钻审查完整 Span。",
        evidence: "验证：TaskSpec 快照、Diff & OTel Trace 瀑布图",
      },
      {
        num: "06",
        title: "责任人出具三态验收结论",
        standard: "由验收人严格分开签署“环境就绪”“自动检查通过”“人工业务接受”三项各自独立结论，明确返工与扩容前提。",
        evidence: "验证：POC 试点总结报告（含版本、拓扑与风险边界）",
      },
    ],
    sec3Title: "8.3 企业规模化推广四阶段演进路线",
    roadmapTable: {
      headers: ["演进阶段", "建议目标规模与重点动作", "迈入下一阶段准出条件"],
      rows: [
        [
          "Phase 1：开发者终端先行",
          "核心研发引入开源 Solir（stave×clef）与本地 OS 沙箱保护；测试接入统一 AI-Gateway（或 apigo.ai）。",
          "团队熟悉 Task/Diff 规范与网关统一 Key 管理，无个人明文 Key 泄露。",
        ],
        [
          "Phase 2：部门私有 Harness POC",
          "私有 Kubernetes 集群部署 Harness 与 PVC 开发机，选 1–2 个产研或职能核心场景完成上述六步取证。",
          "六个 POC Gate 全部以真实日志与截图通过，数据出站边界获信息安全部签批。",
        ],
        [
          "Phase 3：企业 IM 与多部门扩展",
          "接入飞书/Lark/Slack/企微/钉钉打通 SSO 与 Managed Agent；按组织需要验证启用 gVisor 或 OpenKruise 云 E2B 池。",
          "完成跨部门权限隔离审计、用量美元预算控制生效、高危审批全面接入 InBox。",
        ],
        [
          "Phase 4：组织级 AI 资产复利",
          "正式启用容灾备份演练、OTel/GreptimeDB 全量账实审计与定期员工训练提案审校机制，建立公司 AI 资产目录。",
          "各业务线持续沉淀跨团队 AI Employee 与权威知识 Release，实现技术能力与成本双优化。",
        ],
      ],
    },
  },
  closing: {
    headerLabel: "CLOSING · 结语与官方联系",
    eyebrow: "CONCLUSION & FULL-STACK NAVIGATION",
    title: "把不确定性留在沙箱里，把确定性与组织能力留在企业里",
    paragraphs: [
      "生成式 AI 模型的底层智能仍在以月为单位演进，但企业数字基建的长期护城河从来不是“哪天试用过某个热门聊天工具”，而是能否用一套架构严格、安全边界不可被提示词绕过的工程系统，把团队每一次高质量思考、业务制度与代码规范稳固沉淀下来。",
      "从开发者指尖开源的 Solir 原生工作台，到高并发同步结算、支持 Lyra 多模型编排的 AI-Gateway，再到统筹人机协同、沙箱计算、数字员工与企业知识图谱的 SkyMythos Harness——我们始终秉持同一个产品信仰：让 AI 在隔离边界内高效完成工作，让经过人工审校验证的方法与经验永远留在你的企业。",
    ],
    manifestoBox:
      "核心信念：让 AI 在沙箱与硬门禁边界内自主完成繁重执行，让每一次经人确认的方法与知识作为组织资产长期复利。",
    ctaHeading: "开启你的 2 周私有化 POC 或全栈技术交流",
    ctaLead:
      "欢迎联系 SkyMythos 产品与系统架构团队，获取私有化集群架构评估清单、开源全栈联合部署指南或预约产研/职能现场演示。",
    ctaPrimary: "预约企业 POC 试点",
    ctaDocs: "阅读全栈技术文档",
    ctaSecurity: "查看安全与合规专页",
    contacts: [
      { label: "官方架构与支持邮箱", value: "support@skymythos.ai", href: "mailto:support@skymythos.ai" },
      { label: "Discord 开源技术社区", value: "discord.gg/4wza2cWFA", href: "https://discord.gg/4wza2cWFA" },
      { label: "X (Twitter)", value: "@skymythos", href: "https://x.com/skymythos" },
      { label: "开源项目（Solir / AI-Gateway）", value: "github.com/apigo-labs", href: "https://github.com/apigo-labs" },
      { label: "企业托管 MaaS 服务", value: "apigo.ai", href: "https://apigo.ai" },
      { label: "在线全栈技术文档", value: "skymythos.ai/zh/docs", href: "/zh/docs" },
    ],
    backNote:
      "本白皮书支持直接通过浏览器「打印 / 导出 PDF」（A4 纸张规格，自动隐藏右上角悬浮胶囊栏，按 24 页独立分页清晰输出）。",
  },
};
