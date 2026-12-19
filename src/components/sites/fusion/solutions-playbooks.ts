import type { Locale } from "@/lib/i18n";
import type { RoleSlug } from "./solutions-data";
export {
  getRoleStepScreens,
  getScenarioVisualScreens,
  resolveConsoleScreenshotSrc,
  type ConsoleCalloutItem,
  type ConsoleScreenshotId,
  type ConsoleVisualScreen,
} from "./solutions-screenshots";

export type PlatformGuideStep = {
  step: string;
  surface: string;
  entryPath: string;
  title: string;
  description: string;
  checkPoints: string[];
  docHref: string;
  docLabel: string;
};

export type StarterBlueprintGroup = {
  category: string;
  title: string;
  items: string[];
  note: string;
  docHref: string;
  docLabel: string;
};

export type RelatedDocItem = {
  title: string;
  summary: string;
  href: string;
  badge: string;
};

export type RolePlaybook = {
  guideHeading: string;
  guideLead: string;
  steps: PlatformGuideStep[];
  blueprintHeading: string;
  blueprintLead: string;
  blueprintGroups: StarterBlueprintGroup[];
  relatedDocs: RelatedDocItem[];
};

export type StarterMaterial = {
  id: string;
  kind: "knowledge" | "input" | "csv" | "skill";
  kindLabel: string;
  title: string;
  fileName: string;
  format: "markdown" | "csv";
  usageHint: string;
  content: string;
};

export type EmployeeDecisionStatus =
  | "recommended"
  | "public-recommended"
  | "optional-project-first"
  | "not-needed-use-tasks";

export type ScenarioPlaybook = {
  recommendedSurface: string;
  knowledgeScope: string;
  practiceDocHref: string;
  practiceDocLabel: string;
  executionSteps: string[];
  employeeDecision: {
    status: EmployeeDecisionStatus;
    badge: string;
    summary: string;
  };
  prerequisiteEntry: {
    navPath: string;
    details: string;
  };
  createGuide: {
    title: string;
    navPath: string;
    fields: { label: string; value: string }[];
  };
  usageGuide: {
    title: string;
    navPath: string;
    steps: string[];
  };
  taskPromptEntryHint: string;
  taskPromptLabel: string;
  taskPrompt: string;
  configPromptEntryHint: string;
  configPromptLabel: string;
  configPromptScope: string;
  configPrompt: string;
  followUpPrompt: string;
  materials: StarterMaterial[];
};

const zhRolePlaybooks: Record<RoleSlug, RolePlaybook> = {
  hr: {
    guideHeading: "在 SkyMythos 平台上启用 HR 场景的四个步骤",
    guideLead:
      "先在部门工作空间发布可检索的制度知识库，再按需在「数字员工」创建岗位助手（单次探索也可直接用 SkyBot），随后通过「开始协作」、Project 或 Autopilot 调用并在「收件箱」完成人工签批。",
    steps: [
      {
        step: "01",
        surface: "知识库 · Knowledge",
        entryPath: "左侧切至 HR Workspace → 左侧导航「Knowledge」→ 新建知识库 → 保存草稿 → 发布新版本",
        title: "按权限范围发布制度与范本",
        description:
          "将《员工手册》《标准劳动合同范本》放入 HR 部门工作空间知识库；面向全员答疑的《入职指南》可发布为公开 Release。飞书文档可通过管理员输入明确 Docx URL 受控拉取。",
        checkPoints: [
          "逐篇点击「发布新版本」，等待索引状态变为「可检索」",
          "进入「检索测试」核对命中片段能否回跳同一版本原文",
        ],
        docHref: "/docs/knowledge",
        docLabel: "企业知识库与索引发布指南",
      },
      {
        step: "02",
        surface: "数字员工 · AI Employees",
        entryPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建（1 教它做事 → 2 接入系统 → 3 验收）",
        title: "按场景创建专属数字员工",
        description:
          "一次性临时问答可直接进「SkyBot → + 新建会话」；只要是团队每周复用或涉及合规口径的工作，建议创建专属员工，把规则和最小知识库固化下来。",
        checkPoints: [
          "在「1 教它做事」填入员工名称、负责的工作、角色 Prompt、Skills 与使用模型；在「2 接入系统」勾选 MCP",
          "依次经过「1 教它做事 → 2 接入系统 → 3 试做验收」并点击「完成创建」立即生效，共享定义不会暴露个人凭据",
        ],
        docHref: "/docs/employees",
        docLabel: "数字员工构建与权限边界",
      },
      {
        step: "03",
        surface: "SkyBot / Autopilot",
        entryPath: "员工详情右上角「开始协作」 / 左侧导航「SkyBot → Projects (+)」 / 左侧导航「Automations → + 新建流程」",
        title: "三种方式调用已建好的员工",
        description:
          "起草单份文书从员工页点「开始协作」；批量简历初筛在 SkyBot 新建 Project 共享目录后召唤员工；月度算薪核对可在 Automations 绑定员工并用原位试运行校验。",
        checkPoints: [
          "发送「目标 + 资料 + 交付 + 边界」四要素指令并上传脱敏文件",
          "细节需微调时留在原对话直接追问，避免另开窗口丢上下文",
        ],
        docHref: "/docs/projects",
        docLabel: "SkyBot 项目与自动化说明",
      },
      {
        step: "04",
        surface: "收件箱验收 · Inbox & 经验沉淀",
        entryPath: "左侧导航「InBox」→ 待处理审批 ｜ 员工详情「3 训练 → 根据反馈与经验改进」",
        title: "核对出处原文、人工签批并训练优化",
        description:
          "在收件箱处理待回答问题与动作审批；在结果区点开引用片段核对同一版本原文。录用、Offer、用印与发薪仍由 HR 与财务人工终审。",
        checkPoints: [
          "跑通高质量交付后，在员工详情点「训练员工定义」审阅指令差异",
          "点击「确认训练并保存成果」仅优化指令与装配，不改动底层模型权重",
        ],
        docHref: "/docs/getting-started",
        docLabel: "五步验收与经验沉淀",
      },
    ],
    blueprintHeading: "HR 团队开箱准备清单与配套文档",
    blueprintLead:
      "建议先选取员工关系文书起草或批量简历初筛 1 个场景完成最小闭环，再逐步扩展到月度算薪核对与新员工制度问答。",
    blueprintGroups: [
      {
        category: "物料准备",
        title: "首批建议入库的制度与脱敏材料",
        items: [
          "《员工手册》现行有效版（建议按考勤、假期、调岗分篇发布）",
          "《标准劳动合同范本》及《离职管理与竞业限制规范》",
          "岗位说明书（JD）、面试评估表与职级胜任力标准",
          "脱敏后的沟通纪要、候选人履历包与月度考勤/异动导出 CSV",
        ],
        note: "合规与薪酬制度请保留在 HR 部门 Workspace 知识库，切勿误发布到全员 Public 市场。",
        docHref: "/docs/practice-compliance-writing",
        docLabel: "查看实践二：制度检索与合规起草",
      },
      {
        category: "能力装配",
        title: "推荐先创建的 3 类数字员工与 Skill",
        items: [
          "HR 员工关系助手（挂载员工手册与合同范本，聚焦文书初稿与程序核对）",
          "招聘筛选与评估助手（在 SkyBot 项目内对照 JD 生成匹配矩阵与追问提纲）",
          "薪酬核算核对助手 + 算薪规则 Skill（先核对表头口径，再比对环比异动）",
        ],
        note: "每个员工只授予该场景所需的最小知识库与只读工具，运行中任务保留启动时的配置快照。",
        docHref: "/docs/playbooks",
        docLabel: "查看 8 大岗位配置速查",
      },
      {
        category: "交付与风控",
        title: "人工把关点与验收习惯",
        items: [
          "条款引用必须点开检索来源回到同一生效版本原文核对",
          "表格算薪核对严禁 AI 估算补数，缺失字段必须如实标明待核查",
          "Offer 发放、用印送达、经济补偿与发薪指令 100% 由 HR 及财务签批",
          "超出制度常规的员工个案咨询自动标记转交对应 HRBP 跟进",
        ],
        note: "跑通 2–3 次高质量交付后，再通过「训练员工定义」审阅指令微调并确认保存。",
        docHref: "/docs/practice-self-evolution",
        docLabel: "查看实践五：沉淀数字员工",
      },
    ],
    relatedDocs: [
      {
        badge: "实操案例",
        title: "实践二：内部制度检索与合规文书起草",
        summary: "演示如何在隔离知识库中装配 HR 员工关系助手，并起草带引用对照表的确认书初稿。",
        href: "/docs/practice-compliance-writing",
      },
      {
        badge: "平台能力",
        title: "数字员工构建与经验进化",
        summary: "了解助手起草、表单创建、训练建议审阅及其能力边界。",
        href: "/docs/employees",
      },
      {
        badge: "平台能力",
        title: "企业知识库与飞书同步",
        summary: "了解四档权限范围、草稿与单篇发布机制、可检索索引状态及检索测试溯源。",
        href: "/docs/knowledge",
      },
      {
        badge: "工作台入口",
        title: "左侧导航栏与工作台布局",
        summary: "熟悉 Console 四区结构、13 大主导航模块及工作空间切换逻辑。",
        href: "/docs/workspace-guide",
      },
    ],
  },
  finance: {
    guideHeading: "在 SkyMythos 平台上启用财务场景的四个步骤",
    guideLead:
      "先在财务隔离工作空间发布报销与核算制度，再创建聚焦单据核对与对账口径的数字员工，在 SkyBot 或 Autopilot 试运行后由财务主管复核签批。",
    steps: [
      {
        step: "01",
        surface: "知识库 · Knowledge",
        entryPath: "左侧切至财务 Workspace → 左侧导航「Knowledge」→ 新建知识库 → 发布新版本",
        title: "发布报销与核算口径制度",
        description:
          "上传《差旅与费用报销制度》《收入确认核算规范》，逐篇发布版本至「可检索」状态，确保每条稽核结论回跳原文条款。",
        checkPoints: [
          "保持财务 Workspace 权限隔离，避免对外工作区可见",
          "用「检索测试」确认差旅标准与跨期规则召回准确",
        ],
        docHref: "/docs/knowledge",
        docLabel: "企业知识库发布与溯源",
      },
      {
        step: "02",
        surface: "数字员工 · AI Employees",
        entryPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建（1 教它做事 → 2 接入系统 → 完成创建）",
        title: "固化对账与票据初审数字员工",
        description:
          "创建「财务往来对账助手」或「费用合规初审助手」，在工作指令中强制要求先核对表头、保留原始账单行号且严禁自行补数。",
        checkPoints: [
          "可见范围设为当前财务工作空间共享，方便审核岗复用",
          "仅关联财务制度知识库，不绑定任何财务系统写入/打款工具",
        ],
        docHref: "/docs/employees",
        docLabel: "配置财务数字员工",
      },
      {
        step: "03",
        surface: "SkyBot / Autopilot",
        entryPath: "员工详情右上角「开始协作」 / 左侧导航「Automations → + 新建流程 → 试运行」",
        title: "上传脱敏表分步核对或配置试运行",
        description:
          "临时对账点「开始协作」上传脱敏 CSV 并先确认字段含义；月度固定对账在 Automations 选择该员工，先用测试账表跑原位试运行。",
        checkPoints: [
          "第一轮仅让助手确认表头、日期范围与缺失列",
          "第二轮再输出按原因归组的差异索引表",
        ],
        docHref: "/docs/practice-data-analysis",
        docLabel: "实践三：表格数据分析实战",
      },
      {
        step: "04",
        surface: "复核与审批 · Human Sign-Off",
        entryPath: "结果区「交付产物」 / Autopilot → 轨迹（`agents/runs`）",
        title: "核对原始行号与人工入账签批",
        description:
          "财务主管在产物或 Run 记录中对照原始单据行号抽检复核；所有调账凭证录入、超标豁免与付款放行严格在财务系统由人工完成。",
        checkPoints: [
          "打开单次 Run 核对当次实际输入表与费用记录",
          "有效核对逻辑可保存为财务工作空间 Skill 复用",
        ],
        docHref: "/docs/automations",
        docLabel: "Autopilot 自动化运行与验收",
      },
    ],
    blueprintHeading: "财务团队开箱准备清单与配套文档",
    blueprintLead: "围绕最耗时的月度跨表对账或报销合规初审起步，统一核对口径并保留原始行号索引。",
    blueprintGroups: [
      {
        category: "物料准备",
        title: "首批制度与脱敏账表样例",
        items: [
          "《差旅与费用报销制度》《收入确认核算规范》",
          "脱敏后的渠道结算明细 CSV 与内部订单出库台账 CSV",
          "脱敏采购合同付款节点台账与年度部门预算基线表",
        ],
        note: "导出账表前请移除银行卡号、税号密钥等敏感字段，仅保留对账必需列。",
        docHref: "/docs/practice-data-analysis",
        docLabel: "查看实践三：经营表格分析",
      },
      {
        category: "能力装配",
        title: "推荐配置的数字员工与流程",
        items: [
          "财务往来对账助手（按订单号与跨期规则分组输出差异）",
          "费用合规初审助手（核对职级标准与验收附件完整性）",
          "月度预算偏差整理自动化（先 Test Run 后定时触发）",
        ],
        note: "自动化试运行前务必使用测试账表，避免连接生产财务库写接口。",
        docHref: "/docs/automations",
        docLabel: "查看自动化编排指南",
      },
      {
        category: "交付与风控",
        title: "财务人工把关红线",
        items: [
          "先核对字段含义与缺失值，再出正式差异清单",
          "每条差异必须附带原始账单与订单表行号索引",
          "支付放行、调账凭证与正式财报签发 100% 由财务负责人确认",
        ],
        note: "将跨期退货、折让的口头经验整理为 Skill 后，团队月末口径更一致。",
        docHref: "/docs/playbooks",
        docLabel: "查看 8 大岗位指南",
      },
    ],
    relatedDocs: [
      {
        badge: "实操案例",
        title: "实践三：经营表格数据分析与复盘生成",
        summary: "两轮口径确认法处理 CSV 报表，禁止估算补数并附核查清单。",
        href: "/docs/practice-data-analysis",
      },
      {
        badge: "平台能力",
        title: "自动化编排与 Test Run 校验",
        summary: "固定周期报表与对账核查如何设置 Cron、时区与 Run 审计。",
        href: "/docs/automations",
      },
      {
        badge: "平台能力",
        title: "企业知识库与权限隔离",
        summary: "隔离存放财务制度与合同台账，保留版本可溯源。",
        href: "/docs/knowledge",
      },
      {
        badge: "上手指南",
        title: "开启你的第一个任务",
        summary: "15 分钟掌握最小准备清单、四要素指令与验收流程。",
        href: "/docs/getting-started",
      },
    ],
  },
  sales: {
    guideHeading: "在 SkyMythos 平台上启用销售与售前场景的四个步骤",
    guideLead:
      "先通过知识库与飞书同步官方产品资料，再创建售前标书与客户研究数字员工，按商机在 SkyBot 建立长期项目沉淀过程文档。",
    steps: [
      {
        step: "01",
        surface: "知识库与飞书同步 · Knowledge",
        entryPath: "左侧导航「Knowledge」→ 知识库同步（输入明确 Docx URL）→ 发布新版本",
        title: "同步官方白皮书与应答库",
        description:
          "将脱敏产品白皮书、标准招投标应答库发布为「可检索」知识库；若资料在飞书/Lark，由管理员通过明确 Docx URL 单篇同步。",
        checkPoints: [
          "内部未公开产品路线图保持部门隔离，不发布到销售公开库",
          "文档修订后重新同步并发布新版本，保证口径唯一",
        ],
        docHref: "/docs/practice-lark-knowledge",
        docLabel: "实践七：飞书文档知识同步",
      },
      {
        step: "02",
        surface: "数字员工 · AI Employees",
        entryPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建 / Assistant 对话创建",
        title: "配置售前标书与背调专员",
        description:
          "创建「售前标书响应助手」与「大客户研究助手」，可见范围设为组织或销售工作空间共享，让售前与客户经理统一引用口径。",
        checkPoints: [
          "指令强制要求标注白皮书章节来源，未覆盖需求标记偏离",
          "中标标书优秀应答可通过「训练」反哺员工",
        ],
        docHref: "/docs/employees",
        docLabel: "数字员工配置指南",
      },
      {
        step: "03",
        surface: "SkyBot 项目 · Projects",
        entryPath: "左侧导航「SkyBot → Projects (+)」→ 上传招标/客户资料 → 对话召唤数字员工",
        title: "按重点客户/标段建立项目空间",
        description:
          "为重点商机建独立 Project，把招标文件、技术要求表和客户沟通纪要放入共享目录，在项目会话中召唤售前助手多轮拆解。",
        checkPoints: [
          "同项目下多个会话共享文件，避免重复上传百页招标书",
          "已确认的客户痛点与约束沉淀在「项目记忆」中",
        ],
        docHref: "/docs/projects",
        docLabel: "SkyBot 项目协作指南",
      },
      {
        step: "04",
        surface: "人工评审 · Human Sign-Off",
        entryPath: "结果区「知识引用原文」→ 研发/法务人工确认偏离项 → 销售负责人封标审批",
        title: "核实引用与商机承诺拍板",
        description:
          "逐条点开产品文档引用确认无夸大；所有商业报价、折扣条款、定制研发承诺与正式投标递交由销售与售前负责人签批。",
        checkPoints: [
          "偏离清单单独导出给研发或法务评审工时与条款",
          "商务报价与对外文件均经客户经理人工确认后发出",
        ],
        docHref: "/docs/getting-started",
        docLabel: "成果验收与边界指南",
      },
    ],
    blueprintHeading: "销售与售前开箱准备清单与配套文档",
    blueprintLead: "确保面向客户的所有应答严格对齐最新已发布产品资料，禁止编造未核实功能。",
    blueprintGroups: [
      {
        category: "物料准备",
        title: "首批同步的官方资料包",
        items: [
          "最新版《产品功能白皮书》与安全合规 FAQ",
          "标准招投标技术应答库（含历史中标核准问答）",
          "待拆解的招标文件技术需求章与评分标准表",
        ],
        note: "未公开发布的路线图文档请勿放入面向全员销售的公开知识库。",
        docHref: "/docs/knowledge",
        docLabel: "查看知识库权限分级",
      },
      {
        category: "能力装配",
        title: "推荐搭配能力组合",
        items: [
          "SkyBot 项目（按客户/标书沉淀多轮材料与项目记忆）",
          "售前标书响应助手（逐条点对点应答 + 偏离项提示）",
          "飞书/Lark 单篇同步（保持产品白皮书与销售库同步）",
        ],
        note: "将团队高分标书章节通过「训练」沉淀成公共 Skill。",
        docHref: "/docs/practice-lark-knowledge",
        docLabel: "查看实践七：连接飞书知识",
      },
      {
        category: "交付与风控",
        title: "对外沟通与报价边界",
        items: [
          "逐条对照评分点核验应答完整度，单独标记定制偏离项",
          "商务报价、免费条件与交期承诺均须管理层审批",
          "发给客户的定制材料均由客户经理人工确认后发送",
        ],
        note: "如遇新客户疑问，可先用项目检索测试确认知识库覆盖情况。",
        docHref: "/docs/playbooks",
        docLabel: "查看 8 大岗位指南",
      },
    ],
    relatedDocs: [
      {
        badge: "实操案例",
        title: "实践七：连接飞书 / Lark 打造团队知识复利",
        summary: "受控同步最新产品与方案文档，确保销售应答始终引用同一版本。",
        href: "/docs/practice-lark-knowledge",
      },
      {
        badge: "实操案例",
        title: "实践一：多文档分析与来源归因",
        summary: "参考如何在 SkyBot 项目中拆解大文档并保留原文溯源链接。",
        href: "/docs/practice-doc-processing",
      },
      {
        badge: "平台能力",
        title: "SkyBot 对话与项目协作",
        summary: "用项目共享目录与记忆管理重点大客户多轮跟进材料。",
        href: "/docs/projects",
      },
      {
        badge: "上手技巧",
        title: "10 个高效上手技巧",
        summary: "大任务先拆计划、按四要素下达标书拆解指令。",
        href: "/docs/efficient-tips",
      },
    ],
  },
  legal: {
    guideHeading: "在 SkyMythos 平台上启用法务场景的四个步骤",
    guideLead:
      "在仅法务可见的隔离工作空间发布范本与审查红线库，配置只读检索该库的「合同合规预审助手」，正式法律意见与用印审批始终由法务顾问把关。",
    steps: [
      {
        step: "01",
        surface: "隔离知识库 · Knowledge",
        entryPath: "左侧切至法务 Workspace → 左侧导航「Knowledge」→ 新建知识库（工作区 scope）→ 发布新版本",
        title: "建立独立法务 Workspace 知识库",
        description:
          "将《企业标准合同范本库》《合同法律审查指引》发布至仅法务成员可见的 Workspace 知识库（严禁设为 Public），确认状态为「可检索」。",
        checkPoints: [
          "核对知识库可见范围标签为「工作空间」，非「公开」",
          "审查红线修订后单篇发布新版本，历史批注仍追溯当时版本",
        ],
        docHref: "/docs/knowledge",
        docLabel: "知识库隔离与版本控制",
      },
      {
        step: "02",
        surface: "数字员工 · AI Employees",
        entryPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建（1 教它做事 → 2 接入系统 → 完成创建）",
        title: "配置遵循审查红线的预审助手",
        description:
          "创建「合同合规预审助手」，仅勾选法务工作空间知识库（不绑定任何对外发信或自动审批工具），规定输出必须定位原合同条款号与范本替代措辞。",
        checkPoints: [
          "名称清晰注明「合同合规预审助手」，可见范围限法务工作空间",
          "指令强制区分「硬性红线冲突」与「需业务核实条件」",
        ],
        docHref: "/docs/practice-compliance-writing",
        docLabel: "实践二：合规模板与预审实战",
      },
      {
        step: "03",
        surface: "SkyBot · 对话 / 项目",
        entryPath: "数字员工详情「开始协作」（或法务项目）→ 上传脱敏合同 → 发送四要素指令",
        title: "上传相对方合同开展条款比对",
        description:
          "在法务工作空间点击「开始协作」进入对话，上传脱敏后的供应商/客户格式合同，按四要素模板发起逐条对照预审。",
        checkPoints: [
          "可针对高风险条款在原对话继续追问拟定温和沟通邮件草稿",
          "长周期重大合同建议建 SkyBot Project 留存多轮谈判备忘",
        ],
        docHref: "/docs/projects",
        docLabel: "SkyBot 项目工作面",
      },
      {
        step: "04",
        surface: "人工审定 · Legal Counsel Sign-Off",
        entryPath: "结果区「交付产物 & 指引原文引用」→ 法务顾问人工复核与用印审批",
        title: "核查条款原文并由法务定稿",
        description:
          "法务顾问逐条点开引用的《审查指引》原文依据确认适用条件；商业风险让步、最终法律意见出具与用印放行全部由人工决定。",
        checkPoints: [
          "将高频有效的谈判替代条款通过「训练员工定义」沉淀",
          "新版本指引发布后用旧样本合同做一轮回归核查",
        ],
        docHref: "/docs/efficient-tips",
        docLabel: "高效技巧与人工边界",
      },
    ],
    blueprintHeading: "法务团队开箱准备清单与配套文档",
    blueprintLead: "严守部门权限隔离原则，把重复条款比对前置，把谈判与豁免判断留给法务顾问。",
    blueprintGroups: [
      {
        category: "物料准备",
        title: "首批入库的法务基准材料",
        items: [
          "《企业标准采购/销售合同范本》最新有效版",
          "《合同法律审查指引》（含违约上限、IP 归属、保密与管辖红线）",
          "待预审的相对方合同文本（Markdown / PDF）",
        ],
        note: "法务知识库必须保持 Workspace 级权限隔离，不向无关部门开放读写。",
        docHref: "/docs/practice-compliance-writing",
        docLabel: "查看实践二：隔离合规实践",
      },
      {
        category: "能力装配",
        title: "推荐能力装配",
        items: [
          "合同合规预审助手（仅绑法务知识库，输出风险等级与替代条款）",
          "合同审查红线 Skill（固化知识产权、赔偿责任与争议管辖核对项）",
        ],
        note: "禁止将预审助手与外部自动发信连接器绑定，防止未审定意见外流。",
        docHref: "/docs/employees",
        docLabel: "查看数字员工权限规范",
      },
      {
        category: "交付与风控",
        title: "法务把关验收标准",
        items: [
          "每条批注必须标明命中哪一条《审查指引》与相对方合同条款号",
          "区分「硬性红线冲突」与「需业务确认的交付/付款前置条件」",
          "最终法律意见与合同用印 100% 由法务顾问人工确认",
        ],
        note: "条款模板修订后，请立即在知识库发布新版本并更新测试集。",
        docHref: "/docs/knowledge",
        docLabel: "查看知识版本更新指南",
      },
    ],
    relatedDocs: [
      {
        badge: "实操案例",
        title: "实践二：内部制度检索与合规文书起草",
        summary: "直接对应法务与 HR 的严格权限隔离知识库 + 专员起草闭环。",
        href: "/docs/practice-compliance-writing",
      },
      {
        badge: "平台能力",
        title: "企业知识库与权限隔离",
        summary: "理解四档权限边界、单篇版本发布与历史引用追溯。",
        href: "/docs/knowledge",
      },
      {
        badge: "平台能力",
        title: "数字员工构建与经验进化",
        summary: "如何把高级法务的合同审查清单沉淀为团队可复用专员。",
        href: "/docs/employees",
      },
      {
        badge: "平台能力",
        title: "安全与沙箱隔离模型",
        summary: "查看平台对工作空间、凭据与执行环境的隔离机制。",
        href: "/docs/security-sandbox",
      },
    ],
  },
  operations: {
    guideHeading: "在 SkyMythos 平台上启用市场与运营场景的四个步骤",
    guideLead:
      "先在 SkyBot 项目中用一两周工单验证聚类口径，再把有效指令沉淀为「客户声音分析助手」，最后接入 Autopilot 定期生成待审阅简报。",
    steps: [
      {
        step: "01",
        surface: "知识库 · Knowledge",
        entryPath: "左侧导航「Knowledge」→ 新建知识库 → 上传服务手册与品牌规范 → 发布新版本",
        title: "发布品牌术语与产品服务手册",
        description:
          "将《品牌口径规范》《产品服务说明手册》发布至知识库并完成索引，确保多端内容改写与客诉归因始终对照官方术语。",
        checkPoints: [
          "导入工单或文案前先核对产品手册索引为「可检索」",
          "飞书更新的产品说明由管理员重新同步并发布新版本",
        ],
        docHref: "/docs/knowledge",
        docLabel: "知识库发布与检索测试",
      },
      {
        step: "02",
        surface: "SkyBot 项目 · Projects",
        entryPath: "左侧导航「SkyBot → Projects (+)」→ 上传本周脱敏工单 CSV → 发送分析指令",
        title: "先在项目跑通分类并沉淀经验",
        description:
          "建议先不急着写复杂员工：建「客户声音周度归因」Project 上传脱敏工单表跑通分类，满意后再用「训练」一键起草数字员工。",
        checkPoints: [
          "每周把新导出的脱敏工单放到同一个项目目录便于趋势对比",
          "强制要求每类问题附带真实工单编号与脱敏原话",
        ],
        docHref: "/docs/practice-doc-processing",
        docLabel: "实践一：多文档客户反馈归因",
      },
      {
        step: "03",
        surface: "Autopilot（Automations）",
        entryPath: "左侧导航「Employees → 训练」 ｜ 左侧导航「Automations → + 新建流程 → 试运行」",
        title: "固化为数字员工并开启周度定时",
        description:
          "生成「客户声音分析助手」后，在 Automations 新建单 Agent 流程关联该员工与环境，先用样本 CSV 在原位试运行验证，再设 Cron（如每周一 09:00 Asia/Shanghai）。",
        checkPoints: [
          "试运行不发末尾通知但会调外部工具，务必使用测试输入",
          "核对定时配置的频率、时刻与目标时区准确无误",
        ],
        docHref: "/docs/practice-daily-briefing",
        docLabel: "实践四：定时周度简报生成",
      },
      {
        step: "04",
        surface: "人工审定 · Review Gate",
        entryPath: "Autopilot → 轨迹（agents/runs）→ 抽检工单编号 → 运营负责人审定发布",
        title: "回查原始工单并审定后外发",
        description:
          "打开每周 Run 记录抽查典型工单编号与原话摘录；所有对外宣传文案、官方公告与客诉赔付方案均由运营负责人人工终审发布。",
        checkPoints: [
          "区分「自动化已生成草稿」与「内容已对外发布」",
          "发现指引不清类工单可直接转产品/文档团队补充说明",
        ],
        docHref: "/docs/efficient-tips",
        docLabel: "结果验收与微调技巧",
      },
    ],
    blueprintHeading: "市场与运营开箱准备清单与配套文档",
    blueprintLead: "先在 SkyBot 跑通本周工单归因，再决定是否接通每周定时自动化生成简报。",
    blueprintGroups: [
      {
        category: "物料准备",
        title: "首批导入的运营资料",
        items: [
          "《品牌术语与对外口径规范》《产品服务说明手册》",
          "本周脱敏客服工单导出表（去除客户手机号与真实姓名）",
          "渠道文案模板与高频客诉处置 SOP",
        ],
        note: "工单导入前请先脱敏个人身份信息（PII）。",
        docHref: "/docs/practice-doc-processing",
        docLabel: "查看实践一：客户反馈归因",
      },
      {
        category: "能力装配",
        title: "推荐组合方案",
        items: [
          "SkyBot 项目（共享每周工单文件与历史归因记忆）",
          "客户声音分析助手（去重聚类 + 强制保留工单编号与原话）",
          "Autopilot 定时流程（每周一生成待审阅简报）",
        ],
        note: "定时开启前请务必执行 Test Run 并检查时区设置为 Asia/Shanghai。",
        docHref: "/docs/practice-daily-briefing",
        docLabel: "查看实践四：定时简报实战",
      },
      {
        category: "交付与风控",
        title: "质量核查与发布边界",
        items: [
          "每条高频结论必须附带至少 2 个真实脱敏工单编号与原话",
          "多平台改写稿需标明引用的品牌/产品手册章节",
          "对外公开发稿、预算调整与客户赔付须负责人审批",
        ],
        note: "在 Run 详情中可追踪每次周报生成耗时与引用记录。",
        docHref: "/docs/observability",
        docLabel: "查看统一可观测性",
      },
    ],
    relatedDocs: [
      {
        badge: "实操案例",
        title: "实践一：多文档内容识别与客户反馈归因",
        summary: "结合产品手册与脱敏反馈表，输出带来源依据的问题归因清单。",
        href: "/docs/practice-doc-processing",
      },
      {
        badge: "实操案例",
        title: "实践四：定时自动汇总与生成周度业务简报",
        summary: "配置单 Agent 定时流程、Test Run 验证与 Run 历史核查。",
        href: "/docs/practice-daily-briefing",
      },
      {
        badge: "平台能力",
        title: "SkyBot 对话与项目协作",
        summary: "利用项目共享目录与记忆跨周对比客户声音趋势。",
        href: "/docs/projects",
      },
      {
        badge: "平台能力",
        title: "连接器与 MCP 工具治理",
        summary: "了解如何通过标准连接器受控接入渠道与消息通知。",
        href: "/docs/connectors",
      },
    ],
  },
  product: {
    guideHeading: "在 SkyMythos 平台上启用产品场景的四个步骤",
    guideLead:
      "在 SkyBot 项目内把权限设计规范、历史需求归档和待评审 PRD 连在一起，配置「产品方案预检助手」提前暴露异常分支，人审定稿后再转入研发 Tasks。",
    steps: [
      {
        step: "01",
        surface: "知识库 · Knowledge",
        entryPath: "左侧导航「Knowledge」→ 发布《权限设计规范》与《历史需求归档》→ 检索知识内容验证",
        title: "沉淀产品权限规范与历史决策",
        description:
          "将《工作空间权限设计规范》《历史版本需求归档》发布至产品工作空间知识库，用检索测试验证能否召回关键规则。",
        checkPoints: [
          "区分「项目讨论记忆（Memory）」与「已确认正式规范（Knowledge）」",
          "关键规则变更后单篇发布新版本，避免预检引用过期口径",
        ],
        docHref: "/docs/knowledge",
        docLabel: "知识库与记忆体系",
      },
      {
        step: "02",
        surface: "数字员工 · AI Employees",
        entryPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建（产品方案预检助手）",
        title: "配置方案预检与需求归因助手",
        description:
          "创建团队共享的「产品方案预检助手」，在指令中固化检查维度：角色权限、调岗归属、配额耗尽、空状态与降级恢复分支。",
        checkPoints: [
          "挂载权限规范与历史归档知识库，减少每次粘贴背景规则",
          "需要核对现有实现约束时，可在项目中按只读权限关联代码库",
        ],
        docHref: "/docs/employees",
        docLabel: "配置产品数字员工",
      },
      {
        step: "03",
        surface: "SkyBot 项目 · Projects",
        entryPath: "左侧导航「SkyBot → Projects (+)」→ 上传 PRD 初稿 → 对话选择「产品方案预检助手」",
        title: "按版本迭代建项目推进 PRD 预检",
        description:
          "围绕当前版本新建 SkyBot Project，上传 PRD 初稿与客户访谈摘录，先出预检清单再就地追问补充验收标准与埋点建议。",
        checkPoints: [
          "同一迭代的多份 PRD 与评审备忘放在同个项目共享目录",
          "评审拍板的规则约束记入项目记忆或回写知识库",
        ],
        docHref: "/docs/projects",
        docLabel: "SkyBot 项目协作指南",
      },
      {
        step: "04",
        surface: "跨团队交接 · Tasks & 人工拍板",
        entryPath: "产品/研发评审定稿 → 左侧导航「SkyBot → 左侧切至任务 → + 新建任务」",
        title: "人审定方案后再转入研发交付",
        description:
          "产品经理与架构师审定最终需求边界，确认后的规格正文可直接作为研发 Tasks 输入；项目 Thread 与研发 Task 是独立对象，排期与取舍由产品负责人拍板。",
        checkPoints: [
          "点开每条冲突提示引用的历史规范原文核对上下文",
          "定稿后的 PRD 范围与验收标准再提交到 Tasks 研发流水线",
        ],
        docHref: "/docs/tasks",
        docLabel: "了解研发 Tasks 交接边界",
      },
    ],
    blueprintHeading: "产品团队开箱准备清单与配套文档",
    blueprintLead: "用真实规范与历史决策为 PRD 做一轮评审前体检，减少进入研发后的返工成本。",
    blueprintGroups: [
      {
        category: "物料准备",
        title: "首批关联的产品知识资料",
        items: [
          "《工作空间权限设计规范》与账号/计费规则基线",
          "历史版本 ADR 决策记录与已上线功能边界说明",
          "待评审 PRD 初稿与脱敏客户访谈/工单摘要",
        ],
        note: "建议将已拍板的模块约束整理发布到知识库，而不是散落在个人聊天记录里。",
        docHref: "/docs/memory",
        docLabel: "查看项目记忆与知识边界",
      },
      {
        category: "能力装配",
        title: "推荐组合能力",
        items: [
          "产品方案预检助手（挂载权限与历史归档知识库）",
          "SkyBot 项目（跨多轮打磨同一份 PRD 与发布说明）",
          "需求异常边界检查 Skill（固化空状态/并发/降级检查项）",
        ],
        note: "若需读取代码仓库现状核对实现约束，可按只读权限在项目关联对应仓库。",
        docHref: "/docs/practice-doc-processing",
        docLabel: "查看实践一：需求归因参考",
      },
      {
        category: "交付与风控",
        title: "评审前验收标准",
        items: [
          "每条冲突提示必须指向现行规范的具体章节版本",
          "列出评审前需与研发、运营对齐的验收指标与埋点口径",
          "需求优先级、上线范围与发布时间 100% 由产品负责人决策",
        ],
        note: "项目 Thread 与正式研发 Tasks 为独立对象，定稿后再到 Tasks 发起研发交付。",
        docHref: "/docs/tasks",
        docLabel: "查看 Tasks 正式入口",
      },
    ],
    relatedDocs: [
      {
        badge: "实操案例",
        title: "实践一：多文档分析与客户反馈归因",
        summary: "参考如何在 SkyBot 项目中将多源客户反馈归因并挂回产品规范。",
        href: "/docs/practice-doc-processing",
      },
      {
        badge: "平台能力",
        title: "SkyBot 对话与项目协作",
        summary: "在一个项目空间里多轮打磨 PRD、沉淀记忆并保持文件上下文。",
        href: "/docs/projects",
      },
      {
        badge: "平台能力",
        title: "数字员工构建与经验进化",
        summary: "把资深产品经理的评审检查清单固化为团队通用预检助手。",
        href: "/docs/employees",
      },
      {
        badge: "平台能力",
        title: "研发任务与 Flows 概览",
        summary: "理解需求定稿后如何进入工程沙箱与门禁验证。",
        href: "/docs/tasks",
      },
    ],
  },
  engineering: {
    guideHeading: "在 SkyMythos 平台上启用研发场景的四个步骤",
    guideLead:
      "工程需求交付无需先去「数字员工」建聊天机器人：直接绑定个人 Git 凭据，在「能力市场 / Flows」复用研发流程与规范 Skill，通过「研发任务（Tasks）」在隔离 Sandbox 中交付可审查 Diff。",
    steps: [
      {
        step: "01",
        surface: "连接器与知识库 · Connectors & KB",
        entryPath: "左侧导航「环境 → 连接器」→ 绑定本人 Git Token ｜ 左侧导航「Knowledge」→ 发布规范",
        title: "绑定个人 Git 凭据并发布工程规范",
        description:
          "每位工程师在「连接器」完成本人 Git OAuth/Token 授权（共享 Flow 或 Skill 不会共享个人凭据），并将仓库架构规范、故障复盘发布为工程知识库。",
        checkPoints: [
          "核对对目标测试仓库具备读取与分支创建权限",
          "代码规范与防回归检查清单建议封装为工作空间 Skill",
        ],
        docHref: "/docs/connectors",
        docLabel: "连接器与个人凭据说明",
      },
      {
        step: "02",
        surface: "Flows & 能力市场 · Marketplace",
        entryPath: "左侧导航「能力市场（Skill / Flow）」或「SkyBot → 左侧任务 → Task Flow」",
        title: "选用标准研发 Flow 与规范 Skill",
        description:
          "需求开发无需创建对话型「数字员工」，直接在「研发任务」选用团队 Flow（需求理解 → 编码实现 → 单测门禁 → 交付）；Task 启动时经 CapabilityLock 锁定 Skill 摘要。",
        checkPoints: [
          "长时交互式编码或桌面协同可进入「云电脑（Cloud Computer）」与「本机连接器」使用 Web Terminal 或桌面 VS Code",
          "大型 PR 预审可直接在「SkyBot 项目」绑定代码评审 Skill 使用",
        ],
        docHref: "/docs/flows-worknodes",
        docLabel: "Flows 与 WorkNode 编排",
      },
      {
        step: "03",
        surface: "研发任务 · Tasks & Sandbox",
        entryPath: "左侧导航「SkyBot → 左侧切至任务」→ + 新建任务 → 绑定 Repository / dev 分支 / Flow",
        title: "提交 TaskSpec 在隔离沙箱推进",
        description:
          "选择目标仓库与非生产 Base branch（如 dev），填入含约束与验收标准的 TaskSpec 正文；控制面冻结规格并分配一任务一隔离 Sandbox 执行。",
        checkPoints: [
          "在详情页跟踪每个 WorkNode 阶段进展与真实执行命令",
          "如遇门禁未通过，在失败节点查看原始报错日志",
        ],
        docHref: "/docs/practice-git-delivery",
        docLabel: "实践六：Git 需求端到端交付",
      },
      {
        step: "04",
        surface: "定向恢复与合入 · Review & Merge",
        entryPath: "任务详情「Unit Gate 日志 / Diff」→ 失败节点「定向恢复」→ Git 平台人工合并",
        title: "核验门禁日志并人工 Review 合入",
        description:
          "若 Unit Gate 检查未通过，可在对应节点补充修正说明发起定向恢复（Fusion Resume）重跑；确认退出码 0 与逐文件 Diff 无误后，回到 Git 平台人工 Review 并合入。",
        checkPoints: [
          "拒绝「跳过检查」的虚假通过，必须查看测试命令实际退出码",
          "检查通过不等于已合并或已上线，主干合并权 100% 归工程师",
        ],
        docHref: "/docs/tasks",
        docLabel: "研发 Tasks 与门禁验收",
      },
    ],
    blueprintHeading: "软件研发开箱准备清单与配套文档",
    blueprintLead: "从边界清晰的小接口或单元测试补全起步，先验证仓库拉取、Sandbox 构建与单测门禁全链路。",
    blueprintGroups: [
      {
        category: "物料与环境",
        title: "首批准备的仓库与规格材料",
        items: [
          "目标测试仓库读取权限与个人 Git Token（禁止直指生产发布分支）",
          "《仓库工程规范》《后端代码评审规范》与历史故障复盘库",
          "边界清晰的需求规格与明确可验证的单元测试命令",
        ],
        note: "Task 启动会冻结输入规格与 Skill 摘要，途中修改草稿不会污染运行中沙箱。",
        docHref: "/docs/security-sandbox",
        docLabel: "查看隔离沙箱边界",
      },
      {
        category: "能力装配",
        title: "推荐研发套件组合",
        items: [
          "Tasks + 标准 4 阶段研发 Flow + Unit Gate 确定性门禁",
          "代码评审基线 Skill（固化幂等、超时、并发与空值校验检查）",
          "个人云电脑（Cloud Computer，需长时交互式调试、Web Terminal 或协同本机连接器时选用）",
        ],
        note: "平台不替代既有 Git 托管与 CI/CD，只负责产出可审查变更与运行证据。",
        docHref: "/docs/dev-environments",
        docLabel: "查看云电脑与本机连接器说明",
      },
      {
        category: "交付与风控",
        title: "研发交付验收铁律",
        items: [
          "拒绝「跳过检查」的虚假通过，必须查验真实命令与退出码 0",
          "逐文件核对 Git Diff 影响面，确保未改动无关模块",
          "MR/PR 审批、主干合并与生产发布 100% 由工程师把关",
        ],
        note: "可将优质 Review 经验沉淀为团队共享 Skill，供后续 Task 直接锁定引用。",
        docHref: "/docs/practice-git-delivery",
        docLabel: "查看实践六：端到端实战",
      },
    ],
    relatedDocs: [
      {
        badge: "实操案例",
        title: "实践六：基于 Git 仓库的研发需求端到端交付",
        summary: "从绑定 dev 分支、编写需求到查看 Sandbox 日志与人工合并的完整演示。",
        href: "/docs/practice-git-delivery",
      },
      {
        badge: "平台能力",
        title: "研发任务（Tasks）与验收交付",
        summary: "了解 TaskSpec 冻结、Unit Gate 门禁与定向恢复机制。",
        href: "/docs/tasks",
      },
      {
        badge: "平台能力",
        title: "Flows 与 WorkNode 阶段编排",
        summary: "自定义多阶段研发流程与独立节点版本管理。",
        href: "/docs/flows-worknodes",
      },
      {
        badge: "平台能力",
        title: "云电脑、本机连接器与隔离 Sandbox",
        summary: "区分云电脑 PVC/NFS 持久化、本机连接器桌面协同与单任务隔离沙箱。",
        href: "/docs/dev-environments",
      },
    ],
  },
  "it-admin": {
    guideHeading: "在 SkyMythos 平台上启用 IT 与治理场景的四个步骤",
    guideLead:
      "在「平台管理」与「团队设置」划定集群、模型与部门工作空间边界；巡检分析可在管理员空间配一名「IT 权限与审计助手」辅助核对，所有权限回收与策略变更严格由管理员手动执行。",
    steps: [
      {
        step: "01",
        surface: "平台管理 · Platform Settings",
        entryPath: "平台管理（集群 / 模型网关 / 企业 IM 配置）",
        title: "核对私有化基础设施与模型出口",
        description:
          "确认 Kubernetes/沙箱运行时、LightRAG 检索面与企业 AI Gateway 目录配置，逐条记录私有部署与外部模型/Git/连接器的数据流边界。",
        checkPoints: [
          "区分部署就绪、Pod 健康与真实业务权限 E2E 验收",
          "私有部署不自动等于零外发，须明确模型出口策略",
        ],
        docHref: "/docs/private-deployment",
        docLabel: "企业接入准备与部署要求",
      },
      {
        step: "02",
        surface: "团队设置 · Team Settings & SSO",
        entryPath: "工作空间设置（Workspace Settings）→ 成员目录、角色与配额策略",
        title: "规划部门工作空间与 SSO 角色",
        description:
          "按部门创建独立 Workspace，配置企业 SSO（IdentityLink）与成员角色；确保管理员级企业应用授权与成员个人连接器凭据严格分离。",
        checkPoints: [
          "为 HR、法务、财务等敏感部门单独隔离 Workspace",
          "定期检查组织公开（Public）知识库范围是否误放敏感文档",
        ],
        docHref: "/docs/administration",
        docLabel: "组织权限与治理说明",
      },
      {
        step: "03",
        surface: "可观测性与审计助手 · Observability",
        entryPath: "可观测性（Observability）｜ 管理员空间「Employees → + 创建员工（IT 审计助手）」",
        title: "建立权限巡检与用量成本观测",
        description:
          "在「可观测性」下钻各部门模型 Token 用量、Run 轨迹与知识召回审计；可选建一名仅管理员可见的「IT 权限与审计助手」辅助比对调岗导出表与访问日志。",
        checkPoints: [
          "巡检助手可见范围设为「仅个人/管理员工作空间」，不绑定写权限",
          "自动输出按敏感知识库等级排序的待复核账号名单",
        ],
        docHref: "/docs/observability",
        docLabel: "统一可观测性与成本分析",
      },
      {
        step: "04",
        surface: "人工审批 · Admin Sign-Off",
        entryPath: "「团队设置 / 平台管理」→ 人工核准成员权限回收、账号冻结与连接器放行",
        title: "成员变更与外部连接管理员批复",
        description:
          "权限回收、账号冻结、跨部门知识公开审批及新增企业级连接器放行，均由 IT 与安全管理员在平台管理后台人工核准执行并留痕。",
        checkPoints: [
          "成员离职或跨部门调岗后及时回收原工作空间席位",
          "所有关键操作保留操作者与时间审计记录",
        ],
        docHref: "/docs/security-sandbox",
        docLabel: "沙箱与安全边界文档",
      },
    ],
    blueprintHeading: "IT 与管理团队开箱准备清单与配套文档",
    blueprintLead: "建立可验证的最小企业 POC 接入环境，让每个部门的权限、用量与审计证据清晰可见。",
    blueprintGroups: [
      {
        category: "物料与基线",
        title: "接入前需对齐的基线材料",
        items: [
          "《企业信息安全管理规范》与部门工作空间隔离矩阵",
          "企业 SSO（飞书/Lark/Slack/OIDC）应用配置与模型网关目录",
          "月度成员调岗异动记录与平台访问审计日志脱敏样例",
        ],
        note: "私有部署不自动等于零外发，接入前务必逐条核对模型、Git 与工具网络策略。",
        docHref: "/docs/im-integration",
        docLabel: "查看企业身份与 IM 接入",
      },
      {
        category: "能力装配",
        title: "推荐治理能力组合",
        items: [
          "可观测性面板 + 用量/Run Trace 下钻",
          "IT 权限与审计助手（核对调岗后残留读取权限）",
          "工作空间管理员与平台管理员分级管控",
        ],
        note: "能力市场共享 MCP 定义只声明结构，不共享创建者的个人凭据。",
        docHref: "/docs/marketplace-connectors",
        docLabel: "查看能力市场凭据隔离",
      },
      {
        category: "交付与风控",
        title: "企业治理验收重点",
        items: [
          "区分部署就绪、Pod 健康与真实业务权限 E2E 验收",
          "定期复核公开知识库（Public）条目，防止敏感文档越权发布",
          "成员离职或调岗后的席位回收由管理员操作留痕",
        ],
        note: "如准备开展多部门试点，建议先走 POC 评估表单对齐集群前置条件。",
        docHref: "/docs/private-deployment",
        docLabel: "查看 POC 验收清单一览",
      },
    ],
    relatedDocs: [
      {
        badge: "部署与治理",
        title: "企业接入准备与 POC 验收",
        summary: "核对集群环境、三份外部配置文件与多维 POC 验收检查项。",
        href: "/docs/private-deployment",
      },
      {
        badge: "平台能力",
        title: "平台治理、组织与团队管理",
        summary: "了解企业组织结构、Workspace 成员角色与权限边界。",
        href: "/docs/administration",
      },
      {
        badge: "平台能力",
        title: "统一可观测性与成本分析",
        summary: "追踪每次 Run、WorkNode 与模型调用的 Trace 与消耗统计。",
        href: "/docs/observability",
      },
      {
        badge: "集成指南",
        title: "企业 IM 渠道接入指南",
        summary: "分渠道配置飞书、国际版 Lark、Slack、企业微信与钉钉的身份登录、Bot 与受控文档授权。",
        href: "/docs/im-integration",
      },
    ],
  },
};

const enRolePlaybooks: Record<RoleSlug, RolePlaybook> = {
  hr: {
    guideHeading: "Four Steps to Run HR Workflows on SkyMythos",
    guideLead:
      "Publish approved policies in a restricted HR Knowledge Base, create dedicated AI Employees for recurring HR workflows (or start quickly in SkyBot for one-off checks), launch via Start collaborating / Projects / Autopilot, and verify citations in Inbox.",
    steps: [
      {
        step: "01",
        surface: "Knowledge",
        entryPath: "Switch to HR Workspace → Left navigation: Knowledge → New Knowledge Base → Save Draft → Publish",
        title: "Publish policies by permission scope",
        description:
          "Upload Employee Handbook and Standard Employment Contract templates inside an HR-restricted Workspace Knowledge Base; publish general New Hire Guides as Org-Public Releases if needed.",
        checkPoints: [
          "Click Publish Release per document until status reads Indexed",
          "Verify clauses in Retrieval Test open the exact published revision",
        ],
        docHref: "/docs/knowledge",
        docLabel: "Knowledge Base & indexing guide",
      },
      {
        step: "02",
        surface: "AI Employees",
        entryPath: "Left navigation: Employees → Sidebar: + Create employee → Create with form (Teach → Systems → Review)",
        title: "Create scoped HR specialists",
        description:
          "For one-off exploration you can start directly in SkyBot → New Chat; for repeatable team standards, create an AI Employee so prompts, model, and minimal Knowledge scope are saved once.",
        checkPoints: [
          "Fill Name, Visibility, Description, structured Prompt, Model, and minimal Capabilities",
          "Submitting saves immediately without sharing your personal tool tokens",
        ],
        docHref: "/docs/employees",
        docLabel: "AI Employees & permission scope",
      },
      {
        step: "03",
        surface: "SkyBot & Autopilot",
        entryPath: "Employee Detail: Start collaborating / Left navigation: SkyBot → Projects (+) / Automations → + New Flow",
        title: "Three ways to invoke your employee",
        description:
          "Use Start collaborating for single compliance drafts; open a SkyBot Project with shared folders to summon the employee for recruiting packs; bind the employee in Automations and validate inline for payroll checks.",
        checkPoints: [
          "Send the 4-part prompt (Goal, Materials, Deliverables, Boundaries) with sanitized files",
          "Refine details in the same thread instead of opening disconnected chats",
        ],
        docHref: "/docs/projects",
        docLabel: "SkyBot Projects & Autopilot Flows",
      },
      {
        step: "04",
        surface: "Inbox & Experience",
        entryPath: "Left navigation: InBox → Pending Approvals ｜ Employee Detail: 3 Train → Refine from Feedback",
        title: "Verify citations, sign off & evolve",
        description:
          "Respond to pending questions or approvals in Inbox, open cited handbook passages directly, and keep offers, seals, and payroll disbursements strictly human-approved.",
        checkPoints: [
          "Use Train Employee Definition to review proposed prompt diffs before saving",
          "Training updates instructions and capability bindings—never LLM weights",
        ],
        docHref: "/docs/getting-started",
        docLabel: "Acceptance & experience capture",
      },
    ],
    blueprintHeading: "HR Starter Kit & Supporting Documentation",
    blueprintLead:
      "Start with one high-clarity workflow—such as compliance document drafting or candidate resume screening—to validate citation accuracy and sign-off boundaries first.",
    blueprintGroups: [
      {
        category: "Starter Materials",
        title: "Initial Policies & Sanitized Inputs",
        items: [
          "Active Employee Handbook (split cleanly into attendance, leave & transfer policies)",
          "Standard Employment Contract Templates & Offboarding SOP",
          "Role Job Descriptions, interview scorecards & level competency guides",
          "Sanitized meeting notes, candidate summaries & monthly payroll CSV exports",
        ],
        note: "Keep HR compliance and compensation policies inside a Workspace-restricted KB—never publish them Org-wide.",
        docHref: "/docs/practice-compliance-writing",
        docLabel: "Practice 2: Policy Compliance Drafting",
      },
      {
        category: "Capability Setup",
        title: "Recommended HR Employees & Skills",
        items: [
          "HR Compliance Assistant (bound strictly to Handbook & Contract Templates)",
          "Talent Screening & Interview Calibration Assistants (run inside SkyBot Projects)",
          "Payroll Verification Assistant + Payroll Audit Skill (header-check first, variance check second)",
        ],
        note: "Active tasks keep their launch-time snapshot and are never mutated mid-run when definitions are updated.",
        docHref: "/docs/playbooks",
        docLabel: "View 8-Role Adoption Matrix",
      },
      {
        category: "Governance",
        title: "Human Gates & Acceptance Checks",
        items: [
          "Click every cited clause to verify context against the active revision",
          "Never allow numeric interpolation on payroll sheets; flag missing fields explicitly",
          "100% human sign-off on hiring decisions, offer letters, seals and payroll release",
          "Route out-of-policy employee inquiries automatically to the assigned HRBP",
        ],
        note: "After 2–3 verified deliverables, review prompt refinements via Train Employee Definition.",
        docHref: "/docs/practice-self-evolution",
        docLabel: "Practice 5: Evolve AI Employees",
      },
    ],
    relatedDocs: [
      {
        badge: "Practice Case",
        title: "Practice 2: Policy Retrieval & Compliance Drafting",
        summary: "Walk through restricted HR Knowledge Bases and compliance draft generation.",
        href: "/docs/practice-compliance-writing",
      },
      {
        badge: "Platform Feature",
        title: "AI Employees & Experience Evolution",
        summary: "Author structured prompts, draft from work experience and review training diffs.",
        href: "/docs/employees",
      },
      {
        badge: "Platform Feature",
        title: "Enterprise Knowledge & Provenance",
        summary: "Manage permission scopes, single-doc publishing, indexing status and retrieval tests.",
        href: "/docs/knowledge",
      },
      {
        badge: "Console UI",
        title: "Sidebar & Console Layout",
        summary: "Navigate the four Console zones, all 13 modules, and Workspace switching.",
        href: "/docs/workspace-guide",
      },
    ],
  },
  finance: {
    guideHeading: "Four Steps to Run Finance Workflows on SkyMythos",
    guideLead:
      "Publish accounting and expense rules in a restricted Finance Workspace, configure audit/reconciliation AI Employees, verify schemas before running checks in SkyBot or Automations, and keep postings human-approved.",
    steps: [
      {
        step: "01",
        surface: "Knowledge",
        entryPath: "Switch to Finance Workspace → Left navigation: Knowledge → New Knowledge Base → Publish",
        title: "Publish expense & revenue rules",
        description:
          "Publish Travel & Expense Policy and Revenue Recognition Rules in a Finance Workspace Knowledge Base until Indexed.",
        checkPoints: [
          "Keep Finance KB Workspace-restricted—never Org-public",
          "Test clause recall in Retrieval Test before running audits",
        ],
        docHref: "/docs/knowledge",
        docLabel: "Knowledge Base guide",
      },
      {
        step: "02",
        surface: "AI Employees",
        entryPath: "Left navigation: Employees → Sidebar: + Create employee → Create with form (Teach → Systems → Create)",
        title: "Configure reconciliation & audit roles",
        description:
          "Create Reconciliation Analyst and Expense Audit Assistants instructed to cite source row IDs and never estimate missing figures.",
        checkPoints: [
          "Set visibility to Finance Workspace so reviewers share consistent rules",
          "Bind only read-only policies; attach zero payment-write connectors",
        ],
        docHref: "/docs/employees",
        docLabel: "Configure AI Employees",
      },
      {
        step: "03",
        surface: "SkyBot & Autopilot",
        entryPath: "Employee Detail: Start collaborating / Left navigation: Automations → + New Flow → Inline Trial",
        title: "Verify columns first, then run checks",
        description:
          "Upload sanitized CSV ledgers via Start collaborating (verify column meanings first), or run recurring flows in Automations via inline trials.",
        checkPoints: [
          "Turn 1 confirms CSV headers, currency, and null cells",
          "Turn 2 outputs row-indexed mismatch groups",
        ],
        docHref: "/docs/practice-data-analysis",
        docLabel: "Practice 3: Tabular Data Analysis",
      },
      {
        step: "04",
        surface: "Human Sign-Off",
        entryPath: "Deliverables / Autopilot Traces (`agents/runs`) → Human ERP Posting & Approval",
        title: "Spot-check rows & approve postings",
        description:
          "Finance leads verify flagged row indices against source statements; journal adjustments and payments execute strictly inside finance systems.",
        checkPoints: [
          "Audit exact input datasets and usage in each Run record",
          "Package proven cutoff rules into a shared Workspace Skill",
        ],
        docHref: "/docs/automations",
        docLabel: "Autopilot Flows & Run audits",
      },
    ],
    blueprintHeading: "Finance Starter Kit & Supporting Documentation",
    blueprintLead: "Start with one recurring month-end reconciliation or voucher pre-check using sanitized sample ledgers.",
    blueprintGroups: [
      {
        category: "Starter Materials",
        title: "Policies & Sanitized Ledger Samples",
        items: [
          "Travel & Expense Policy and Revenue Recognition Guidelines",
          "Sanitized Channel Settlement & Internal Shipment CSV exports",
          "Procurement contract milestone ledgers & department budget baselines",
        ],
        note: "Strip bank account numbers and tax credentials before uploading sample CSVs.",
        docHref: "/docs/practice-data-analysis",
        docLabel: "Practice 3: Data Analysis",
      },
      {
        category: "Capability Setup",
        title: "Recommended Finance Setup",
        items: [
          "Reconciliation Analyst Assistant (row-indexed mismatch grouping)",
          "Expense Audit Assistant (policy cap & acceptance proof checks)",
          "Scheduled budget variance brief (Test Run validated before Cron)",
        ],
        note: "Always validate Automation workflows on test datasets before scheduling.",
        docHref: "/docs/automations",
        docLabel: "Autopilot Flows guide",
      },
      {
        category: "Governance",
        title: "Finance Sign-Off Boundaries",
        items: [
          "Two-step workflow: verify schema and nulls before computing totals",
          "Every variance lists exact source statement and order ledger row IDs",
          "Disbursements, ledger entries and official statements remain 100% human",
        ],
        note: "Capture recurring cutoff exceptions into a shared Skill for consistent closes.",
        docHref: "/docs/playbooks",
        docLabel: "8-Role Adoption Matrix",
      },
    ],
    relatedDocs: [
      {
        badge: "Practice Case",
        title: "Practice 3: Tabular Data & Variance Reports",
        summary: "Verify column definitions first and enforce zero-fabrication data checks.",
        href: "/docs/practice-data-analysis",
      },
      {
        badge: "Platform Feature",
        title: "Autopilot Flows & Scheduled Runs",
        summary: "Configure timezone-safe schedules, Test Runs and run-level audit logs.",
        href: "/docs/automations",
      },
      {
        badge: "Platform Feature",
        title: "Enterprise Knowledge & Isolation",
        summary: "Isolate finance policies and maintain versioned policy references.",
        href: "/docs/knowledge",
      },
      {
        badge: "Getting Started",
        title: "Start Your First Task",
        summary: "15-minute checklist for prerequisites, four-part prompts and review.",
        href: "/docs/getting-started",
      },
    ],
  },
  sales: {
    guideHeading: "Four Steps to Run Sales & Presales Workflows on SkyMythos",
    guideLead:
      "Sync approved whitepapers and RFP banks into Knowledge, configure Presales & Account AI Employees, organize deal packs in SkyBot Projects, and keep pricing human-approved.",
    steps: [
      {
        step: "01",
        surface: "Knowledge & Sync",
        entryPath: "Left navigation: Knowledge → Knowledge Sync (Docx URL) → Publish Release",
        title: "Publish approved whitepapers & FAQs",
        description:
          "Publish sanitized product whitepapers and RFP answer banks to Knowledge, or import explicit Feishu/Lark Docx URLs as controlled revisions.",
        checkPoints: [
          "Keep unannounced internal roadmaps out of shared sales KBs",
          "Re-sync and publish new releases whenever specs update",
        ],
        docHref: "/docs/practice-lark-knowledge",
        docLabel: "Practice 7: Feishu/Lark Knowledge",
      },
      {
        step: "02",
        surface: "AI Employees",
        entryPath: "Left navigation: Employees → Sidebar: + Create employee → Form or Create with Assistant",
        title: "Configure RFP & account assistants",
        description:
          "Create Presales RFP and Account Research Assistants instructed to cite official docs and flag custom technical deviations separately.",
        checkPoints: [
          "Share across your Sales Workspace so reps cite identical facts",
          "Promote winning RFP sections via Draft from Experience",
        ],
        docHref: "/docs/employees",
        docLabel: "Configure AI Employees",
      },
      {
        step: "03",
        surface: "SkyBot Projects",
        entryPath: "Left navigation: SkyBot → Projects (+) → Upload RFP/Deal Files → Mention AI Employee",
        title: "Organize deals in shared Projects",
        description:
          "Create one SkyBot Project per major RFP or enterprise account to store requirement sheets, discovery notes and invoke your assistant across turns.",
        checkPoints: [
          "Shared project folders avoid re-uploading large RFPs per chat",
          "Save confirmed buyer priorities in Project Memory",
        ],
        docHref: "/docs/projects",
        docLabel: "SkyBot Projects guide",
      },
      {
        step: "04",
        surface: "Human Sign-Off",
        entryPath: "Deliverables & Source Links → Engineering/Legal Gap Review → Leadership Bid Approval",
        title: "Verify citations & approve quotes",
        description:
          "Inspect cited whitepaper passages directly; pricing discounts, custom roadmap items and final bid submissions require leadership approval.",
        checkPoints: [
          "Route flagged deviations to R&D or Legal before committing",
          "Account executives approve all external decks and quotes",
        ],
        docHref: "/docs/getting-started",
        docLabel: "Acceptance checklist",
      },
    ],
    blueprintHeading: "Sales & Presales Starter Kit & Documentation",
    blueprintLead: "Keep every RFP draft grounded in approved documentation—never unverified roadmap claims.",
    blueprintGroups: [
      {
        category: "Starter Materials",
        title: "Approved Presales Materials",
        items: [
          "Latest Product Whitepaper & Security Compliance FAQ",
          "Approved RFP Technical Answer Bank & industry case studies",
          "Target RFP technical specification section & scoring rubric",
        ],
        note: "Keep unapproved internal roadmap notes out of shared sales Knowledge Bases.",
        docHref: "/docs/knowledge",
        docLabel: "Knowledge permissions",
      },
      {
        category: "Capability Setup",
        title: "Recommended Presales Stack",
        items: [
          "SkyBot Projects (shared deal files & continuity across rounds)",
          "Presales RFP Assistant (point-by-point drafts + gap flags)",
          "Lark/Feishu single-doc sync to keep official product specs current",
        ],
        note: "Promote winning RFP sections into reusable team Skills via Experience.",
        docHref: "/docs/practice-lark-knowledge",
        docLabel: "Practice 7: Docx Sync",
      },
      {
        category: "Governance",
        title: "Commercial Approval Gates",
        items: [
          "Cross-check mandatory qualification gates before drafting",
          "Isolate custom engineering requests for R&D sign-off",
          "Pricing terms, SLAs and external sends require AE/leadership sign-off",
        ],
        note: "Validate new product Q&A coverage using Knowledge Retrieval Test first.",
        docHref: "/docs/playbooks",
        docLabel: "8-Role Adoption Matrix",
      },
    ],
    relatedDocs: [
      {
        badge: "Practice Case",
        title: "Practice 7: Feishu / Lark Knowledge Sync",
        summary: "Keep approved product specs synced and source-linked for presales.",
        href: "/docs/practice-lark-knowledge",
      },
      {
        badge: "Practice Case",
        title: "Practice 1: Multi-Doc Analysis & Citations",
        summary: "Structure large document breakdowns inside SkyBot Projects.",
        href: "/docs/practice-doc-processing",
      },
      {
        badge: "Platform Feature",
        title: "SkyBot & Project Collaboration",
        summary: "Maintain multi-round deal context and shared working files.",
        href: "/docs/projects",
      },
      {
        badge: "Tips",
        title: "10 High-Efficiency Prompting Tips",
        summary: "Break large RFP reviews into two clear stages.",
        href: "/docs/efficient-tips",
      },
    ],
  },
  legal: {
    guideHeading: "Four Steps to Run Legal Workflows on SkyMythos",
    guideLead:
      "Isolate templates and playbooks in a Legal-only Workspace KB, create a Contract Review Assistant scoped strictly to that KB, and keep all legal opinions and contract sealing with counsel.",
    steps: [
      {
        step: "01",
        surface: "Knowledge",
        entryPath: "Switch to Legal Workspace → Left navigation: Knowledge → New KB (Workspace scope) → Publish",
        title: "Create an isolated Legal Knowledge Base",
        description:
          "Publish Standard Contract Templates and Legal Review Playbooks strictly inside a restricted Legal Workspace KB—never Org-public.",
        checkPoints: [
          "Verify KB visibility badge is Workspace, never Public",
          "Publish new releases per revised playbook section",
        ],
        docHref: "/docs/knowledge",
        docLabel: "Knowledge isolation guide",
      },
      {
        step: "02",
        surface: "AI Employees",
        entryPath: "Left navigation: Employees → Sidebar: + Create employee → Create with form (Teach → Systems → Create)",
        title: "Bind a playbook-grounded reviewer",
        description:
          "Create a Contract Review Assistant scoped only to the Legal KB with zero outbound messaging connectors, enforcing clause citations and fallback wording.",
        checkPoints: [
          "Restrict visibility to the Legal Workspace",
          "Separate hard redline breaches from business-owner checks",
        ],
        docHref: "/docs/practice-compliance-writing",
        docLabel: "Practice 2: Compliance Drafting",
      },
      {
        step: "03",
        surface: "SkyBot",
        entryPath: "Employee Detail: Start collaborating (or SkyBot Legal Project) → Attach Draft → Run Prompt",
        title: "Compare third-party drafts in context",
        description:
          "Click Start collaborating, upload sanitized counterparty agreements and run a four-part clause comparison prompt.",
        checkPoints: [
          "Follow up in-thread to draft polite supplier negotiation emails",
          "Use SkyBot Projects for multi-round complex M&A/procurement deals",
        ],
        docHref: "/docs/projects",
        docLabel: "SkyBot collaboration",
      },
      {
        step: "04",
        surface: "Legal Sign-Off",
        entryPath: "Deliverables & Playbook Citations → Counsel Review & Contract Execution",
        title: "Audit citations & finalize counsel review",
        description:
          "Counsel verifies flagged deviations against live playbook revisions; commercial waivers, legal opinions and sealing stay 100% human.",
        checkPoints: [
          "Promote refined review rules via Train Employee Definition",
          "Re-test updated playbooks against a sample agreement",
        ],
        docHref: "/docs/efficient-tips",
        docLabel: "Prompting & review boundaries",
      },
    ],
    blueprintHeading: "Legal Starter Kit & Supporting Documentation",
    blueprintLead: "Standardize routine redlines against your own playbook while protecting sensitive legal data.",
    blueprintGroups: [
      {
        category: "Starter Materials",
        title: "Legal Playbooks & Sample Contracts",
        items: [
          "Standard Procurement & Sales Agreement Templates",
          "Legal Review Playbook (liability caps, IP, confidentiality, jurisdiction)",
          "Sanitized counterparty contract draft for pre-screening",
        ],
        note: "Restrict the Legal KB strictly to authorized Legal Workspace members.",
        docHref: "/docs/practice-compliance-writing",
        docLabel: "Practice 2: Restricted Drafting",
      },
      {
        category: "Capability Setup",
        title: "Recommended Legal Configuration",
        items: [
          "Contract Review Assistant (Legal KB only, outputs risk table + fallbacks)",
          "Redline Playbook Skill encoding mandatory clause checks",
        ],
        note: "Never attach outbound messaging connectors to pre-screening assistants.",
        docHref: "/docs/employees",
        docLabel: "AI Employee permissions",
      },
      {
        category: "Governance",
        title: "Counsel Review Standards",
        items: [
          "Map every flag to both playbook rule and counterparty clause number",
          "Separate legal redlines from business owner delivery/acceptance checks",
          "Risk waivers, formal opinions and contract execution stay with counsel",
        ],
        note: "Publish a new KB document release whenever playbook thresholds change.",
        docHref: "/docs/knowledge",
        docLabel: "Knowledge versioning",
      },
    ],
    relatedDocs: [
      {
        badge: "Practice Case",
        title: "Practice 2: Policy Retrieval & Compliance Drafting",
        summary: "Isolated Legal/HR Knowledge Base combined with specialized AI Employees.",
        href: "/docs/practice-compliance-writing",
      },
      {
        badge: "Platform Feature",
        title: "Enterprise Knowledge & Access Scopes",
        summary: "Verify Workspace isolation and immutable release revisions.",
        href: "/docs/knowledge",
      },
      {
        badge: "Platform Feature",
        title: "AI Employees & Experience Evolution",
        summary: "Codify senior counsel review checklists into reusable assistants.",
        href: "/docs/employees",
      },
      {
        badge: "Security",
        title: "Security & Sandbox Architecture",
        summary: "Review workspace, credential and runtime isolation boundaries.",
        href: "/docs/security-sandbox",
      },
    ],
  },
  operations: {
    guideHeading: "Four Steps to Run Marketing & Ops Workflows on SkyMythos",
    guideLead:
      "Validate weekly ticket clustering inside a SkyBot Project first, promote the working method into a Customer Insights Assistant, and schedule weekly digest drafts via Autopilot.",
    steps: [
      {
        step: "01",
        surface: "Knowledge",
        entryPath: "Left navigation: Knowledge → New Knowledge Base → Upload Service Guide → Publish",
        title: "Publish brand voice & service guides",
        description:
          "Index your Brand Terminology Guide and Product Service Manual in Knowledge so campaign drafts and ticket triage follow official terms.",
        checkPoints: [
          "Verify Indexed status before running clustering or copy adaptation",
          "Re-sync Feishu product guides when release notes ship",
        ],
        docHref: "/docs/knowledge",
        docLabel: "Knowledge Base setup",
      },
      {
        step: "02",
        surface: "SkyBot Projects",
        entryPath: "Left navigation: SkyBot → Projects (+) → Upload Sanitized Weekly Ticket CSV",
        title: "Prove taxonomy in Projects first",
        description:
          "Start in a recurring Customer Voice Project without building an employee upfront; once taxonomy stabilizes, use Draft from Experience to turn it into an AI Employee.",
        checkPoints: [
          "Drop weekly sanitized CSVs into the shared project folder",
          "Enforce ticket IDs and verbatim quotes on every theme",
        ],
        docHref: "/docs/practice-doc-processing",
        docLabel: "Practice 1: Feedback Attribution",
      },
      {
        step: "03",
        surface: "Autopilot (Automations)",
        entryPath: "Left navigation: Employees (Train) ｜ Left navigation: Automations → + New Flow → Inline Trial → Cron",
        title: "Automate weekly digest drafts",
        description:
          "Attach your Customer Insights Assistant in Automations, validate formatting via the Inline Trial Workbench, then enable a timezone-pinned weekly Cron.",
        checkPoints: [
          "Test Run suppresses end notifications but may still invoke bound tools",
          "Confirm schedule frequency and timezone (e.g. Asia/Shanghai)",
        ],
        docHref: "/docs/practice-daily-briefing",
        docLabel: "Practice 4: Weekly Briefings",
      },
      {
        step: "04",
        surface: "Human Sign-Off",
        entryPath: "Autopilot → Traces (`agents/runs`) → Audit Ticket IDs → Ops Lead Approval",
        title: "Verify ticket IDs & approve publishing",
        description:
          "Inspect each Run record for verbatim customer quotes and ticket IDs; external campaigns, announcements and customer compensations require lead sign-off.",
        checkPoints: [
          "Keep draft generation separate from public publishing",
          "Track latency and token usage in Observability",
        ],
        docHref: "/docs/efficient-tips",
        docLabel: "Verification habits",
      },
    ],
    blueprintHeading: "Marketing & Ops Starter Kit & Documentation",
    blueprintLead: "Prove clustering precision on one week of tickets before scheduling recurring digests.",
    blueprintGroups: [
      {
        category: "Starter Materials",
        title: "Brand Guides & Sanitized Tickets",
        items: [
          "Brand Messaging & Terminology Guide + Product Service Manual",
          "Weekly support ticket export (sanitized of customer PII)",
          "Channel adaptation guidelines & customer service SOPs",
        ],
        note: "Always mask customer phone numbers, emails and account secrets before upload.",
        docHref: "/docs/practice-doc-processing",
        docLabel: "Practice 1: Feedback Triage",
      },
      {
        category: "Capability Setup",
        title: "Recommended Ops Bundle",
        items: [
          "SkyBot Project for multi-week feedback comparison",
          "Customer Insights Assistant enforcing ticket ID citations",
          "Automations weekly schedule with explicit timezone & inline trial",
        ],
        note: "Verify Test Run output structure before enabling recurring Cron runs.",
        docHref: "/docs/practice-daily-briefing",
        docLabel: "Practice 4: Autopilot Flows",
      },
      {
        category: "Governance",
        title: "Editorial & Ops Gates",
        items: [
          "Every theme includes representative ticket IDs and verbatim quotes",
          "Adapted copy cites exact product release notes",
          "External publishing, spend changes and customer commitments stay human",
        ],
        note: "Inspect Run Logs in Observability to track digest latency and token usage.",
        docHref: "/docs/observability",
        docLabel: "Observability & Run logs",
      },
    ],
    relatedDocs: [
      {
        badge: "Practice Case",
        title: "Practice 1: Multi-Doc Feedback Attribution",
        summary: "Cluster multi-channel feedback against official product specs.",
        href: "/docs/practice-doc-processing",
      },
      {
        badge: "Practice Case",
        title: "Practice 4: Scheduled Weekly Briefings",
        summary: "Build single-agent Automations with Test Run verification.",
        href: "/docs/practice-daily-briefing",
      },
      {
        badge: "Platform Feature",
        title: "SkyBot & Project Collaboration",
        summary: "Track multi-week customer trends inside a shared workspace.",
        href: "/docs/projects",
      },
      {
        badge: "Platform Feature",
        title: "Connectors & Integrations",
        summary: "Understand authorized external messaging and data connectors.",
        href: "/docs/connectors",
      },
    ],
  },
  product: {
    guideHeading: "Four Steps to Run Product Workflows on SkyMythos",
    guideLead:
      "Connect permission specs and past feature archives in Knowledge, configure a Product Spec Reviewer AI Employee, iterate PRDs in SkyBot Projects, and hand off approved specs to Engineering Tasks.",
    steps: [
      {
        step: "01",
        surface: "Knowledge",
        entryPath: "Left navigation: Knowledge → Publish Permission Specs & Past ADRs → Verify Retrieval",
        title: "Publish permission specs & past ADRs",
        description:
          "Publish Workspace Permission Specs and Historical Feature Archives to Knowledge so every PRD check surfaces real legacy constraints.",
        checkPoints: [
          "Keep confirmed system rules in Knowledge, separate from chat Memory",
          "Test recall of role-transfer and billing rules before review",
        ],
        docHref: "/docs/knowledge",
        docLabel: "Knowledge & provenance",
      },
      {
        step: "02",
        surface: "AI Employees",
        entryPath: "Left navigation: Employees → + Create employee → Form (Product Spec Reviewer)",
        title: "Configure a Spec Pre-Check Assistant",
        description:
          "Create a shared Product Spec Reviewer instructed to audit role transfers, quota limits, empty states, permissions and billing conflicts.",
        checkPoints: [
          "Attach permission specs and historical archives once at employee level",
          "Optionally bind read-only repo access inside release Projects",
        ],
        docHref: "/docs/employees",
        docLabel: "Configure AI Employees",
      },
      {
        step: "03",
        surface: "SkyBot Projects",
        entryPath: "Left navigation: SkyBot → Projects (+) → Upload Draft PRD → Summon Spec Reviewer",
        title: "Iterate PRDs inside a release Project",
        description:
          "Open a release SkyBot Project, attach your draft PRD and interview notes, then refine missing acceptance criteria in-thread.",
        checkPoints: [
          "Keep multiple PRD drafts and notes inside one shared Project directory",
          "Promote settled constraints into Project Memory or Knowledge",
        ],
        docHref: "/docs/projects",
        docLabel: "SkyBot Projects guide",
      },
      {
        step: "04",
        surface: "Human Decision & Tasks",
        entryPath: "Review Sign-Off → Left navigation: SkyBot → Tasks → + New Task",
        title: "Finalize scope before Engineering Tasks",
        description:
          "PMs and tech leads decide scope trade-offs; approved specs then serve as clean inputs for Engineering Tasks (separate from Project threads).",
        checkPoints: [
          "Verify every flagged conflict in its cited active spec revision",
          "PMs retain 100% ownership of roadmap priority and release cuts",
        ],
        docHref: "/docs/tasks",
        docLabel: "Handing off to Tasks",
      },
    ],
    blueprintHeading: "Product Team Starter Kit & Documentation",
    blueprintLead: "Pre-check one upcoming PRD against your system rules to cut review round-trips.",
    blueprintGroups: [
      {
        category: "Starter Materials",
        title: "Specs, Rules & User Evidence",
        items: [
          "Workspace Permission & Billing Rule Specs",
          "Historical Feature Archive / ADR decisions",
          "Draft PRD & sanitized user interview transcripts",
        ],
        note: "Promote confirmed module rules into Knowledge rather than keeping them in chats.",
        docHref: "/docs/memory",
        docLabel: "Knowledge vs. Memory",
      },
      {
        category: "Capability Setup",
        title: "Recommended Product Setup",
        items: [
          "Product Spec Reviewer Assistant scoped to system specs",
          "SkyBot Project linking user evidence and PRD drafts",
          "Edge-Case Checklist Skill for permissions, quotas & downgrades",
        ],
        note: "Optionally attach read-only repo access in Projects to check current constraints.",
        docHref: "/docs/practice-doc-processing",
        docLabel: "Practice 1: Feedback Synthesis",
      },
      {
        category: "Governance",
        title: "Planning & Sign-Off Gates",
        items: [
          "Every flagged conflict cites the active spec document",
          "Surface missing telemetry and acceptance criteria before kickoff",
          "Prioritization, scope cuts and release windows remain PM decisions",
        ],
        note: "Project threads stay separate from frozen Engineering Tasks.",
        docHref: "/docs/tasks",
        docLabel: "Engineering Tasks boundary",
      },
    ],
    relatedDocs: [
      {
        badge: "Practice Case",
        title: "Practice 1: Feedback Attribution & Citations",
        summary: "Synthesize user feedback directly against product specifications.",
        href: "/docs/practice-doc-processing",
      },
      {
        badge: "Platform Feature",
        title: "SkyBot & Project Collaboration",
        summary: "Iterate PRDs with shared files and project memory.",
        href: "/docs/projects",
      },
      {
        badge: "Platform Feature",
        title: "AI Employees & Experience Evolution",
        summary: "Capture senior PM spec-review checklists into reusable roles.",
        href: "/docs/employees",
      },
      {
        badge: "Platform Feature",
        title: "Engineering Tasks Overview",
        summary: "Understand how approved specs enter isolated sandbox delivery.",
        href: "/docs/tasks",
      },
    ],
  },
  engineering: {
    guideHeading: "Four Steps to Run Engineering Workflows on SkyMythos",
    guideLead:
      "Engineering delivery does not require creating a chat AI Employee first: authorize your personal Git token, select a Flow & Skills in Marketplace, launch a Task in an isolated Sandbox, and merge manually.",
    steps: [
      {
        step: "01",
        surface: "Connectors & Knowledge",
        entryPath: "Left navigation: Environment → Connectors (Personal Git) ｜ Left navigation: Knowledge → Publish Repo Guides",
        title: "Connect personal Git & repo conventions",
        description:
          "Bind your personal Git token in Connectors (shared Flows/Skills never expose personal tokens) and publish architecture guides or postmortems.",
        checkPoints: [
          "Confirm read and branch access on your target test repo",
          "Package code review rules into a Workspace Marketplace Skill",
        ],
        docHref: "/docs/connectors",
        docLabel: "Connectors & Git OAuth",
      },
      {
        step: "02",
        surface: "Flows & Marketplace",
        entryPath: "Left navigation: Capabilities (Skill / Flow) or SkyBot → Tasks → Task Flow",
        title: "Select Flow & lock Skills via CapabilityLock",
        description:
          "Use Engineering Flows + Skills directly instead of a chat AI Employee; Task startup freezes exact Skill and MCP digests via CapabilityLock.",
        checkPoints: [
          "Use Cloud Computer & Local Connector for interactive Web Terminal or desktop VS Code debugging",
          "Use SkyBot Projects + Review Skill for advisory large-PR scans",
        ],
        docHref: "/docs/flows-worknodes",
        docLabel: "Flows & WorkNodes guide",
      },
      {
        step: "03",
        surface: "Tasks & Sandbox",
        entryPath: "Left navigation: SkyBot → Tasks → + New Task → Bind Repository / Base Branch / Flow",
        title: "Launch TaskSpec in an isolated Sandbox",
        description:
          "Pick the Repository, non-production Base branch (e.g., dev), and structured TaskSpec; track stage logs and Unit Gate output inside the per-task Sandbox.",
        checkPoints: [
          "Inspect live WorkNode execution stages and command logs",
          "Never point Base branch directly at protected production branches",
        ],
        docHref: "/docs/practice-git-delivery",
        docLabel: "Practice 6: Git Delivery Walkthrough",
      },
      {
        step: "04",
        surface: "Review & Merge",
        entryPath: "Task Detail: Unit Gate Logs & Diff → Fusion Resume (on failure) → Manual PR Merge",
        title: "Inspect exit code 0 logs & merge manually",
        description:
          "If a gate fails, inspect raw logs and use Fusion Resume on that node; once checks exit 0 and diffs look clean, review and merge manually in Git.",
        checkPoints: [
          "Verify actual test command execution with exit code 0",
          "Passing gates never auto-merge or trigger production deploys",
        ],
        docHref: "/docs/tasks",
        docLabel: "Tasks & Unit Gate review",
      },
    ],
    blueprintHeading: "Engineering Starter Kit & Supporting Documentation",
    blueprintLead: "Start with a bounded API validation or unit-test coverage task on a non-production branch.",
    blueprintGroups: [
      {
        category: "Repo & Specs",
        title: "Prerequisites to Prepare",
        items: [
          "Personal Git credential with read access to target non-production branch",
          "Repo Architecture Guide, Backend Review Guidelines & Incident KB",
          "Scoped requirement spec with deterministic build/test commands",
        ],
        note: "Tasks freeze TaskSpec and CapabilityLock at launch; mid-run draft edits never mutate active sandboxes.",
        docHref: "/docs/security-sandbox",
        docLabel: "Sandbox isolation model",
      },
      {
        category: "Capability Setup",
        title: "Recommended Engineering Suite",
        items: [
          "Tasks + 4-stage Engineering Flow + Unit Gate verification",
          "Code Review Skill encoding idempotency, timeout & concurrency checks",
          "Cloud Computer & Local Connector (interactive PVC/NFS cloud environment and desktop IDE bridge)",
        ],
        note: "SkyMythos complements—never replaces—your Git host and CI/CD pipelines.",
        docHref: "/docs/dev-environments",
        docLabel: "Cloud Computer & Local Connector",
      },
      {
        category: "Governance",
        title: "Verification & Merge Rules",
        items: [
          "Never accept skipped checks; verify actual Unit Gate command exit code 0",
          "Inspect file-by-file Git diffs to confirm zero out-of-scope edits",
          "PR approval, main branch merges and production deploys stay 100% human",
        ],
        note: "Package proven review checklists into team-shared Marketplace Skills.",
        docHref: "/docs/practice-git-delivery",
        docLabel: "Practice 6: End-to-End Case",
      },
    ],
    relatedDocs: [
      {
        badge: "Practice Case",
        title: "Practice 6: End-to-End Git Requirement Delivery",
        summary: "Bind dev branch, write scoped specs, inspect Unit Gate logs and merge manually.",
        href: "/docs/practice-git-delivery",
      },
      {
        badge: "Platform Feature",
        title: "Engineering Tasks & Acceptance",
        summary: "How TaskSpec freezing, Unit Gates and targeted node resume work.",
        href: "/docs/tasks",
      },
      {
        badge: "Platform Feature",
        title: "Flows & WorkNodes",
        summary: "Compose reusable multi-stage engineering DAG templates.",
        href: "/docs/flows-worknodes",
      },
      {
        badge: "Platform Feature",
        title: "Cloud Computer, Local Connector & Sandboxes",
        summary: "Distinguish persistent Cloud Computers and Local Connector bridges from per-task Sandboxes.",
        href: "/docs/dev-environments",
      },
    ],
  },
  "it-admin": {
    guideHeading: "Four Steps to Run IT & Governance Workflows on SkyMythos",
    guideLead:
      "Configure cluster, model gateway, and department Workspace isolation in Platform & Team Settings; optionally create an Admin-only IT Governance Assistant to analyze audit exports before executing revocations manually.",
    steps: [
      {
        step: "01",
        surface: "Platform Settings",
        entryPath: "Platform Admin → Clusters / AI Gateways / Enterprise IM Settings",
        title: "Verify cluster, sandbox & model egress",
        description:
          "Validate Kubernetes/Sandbox runtime, LightRAG storage and approved LLM gateway endpoints, documenting every external data flow.",
        checkPoints: [
          "Track cluster readiness separately from business E2E sign-off",
          "Self-hosted deployment does not automatically guarantee zero egress",
        ],
        docHref: "/docs/private-deployment",
        docLabel: "Enterprise readiness & POC",
      },
      {
        step: "02",
        surface: "Team Settings & SSO",
        entryPath: "Workspace Settings → Member Directory, Quotas & Policies",
        title: "Isolate Workspaces & bind SSO roles",
        description:
          "Provision department Workspaces, configure enterprise SSO (IdentityLink) and keep org-level app grants separate from personal user tokens.",
        checkPoints: [
          "Separate HR, Legal, and Finance into isolated Workspaces",
          "Audit Public Knowledge Releases regularly",
        ],
        docHref: "/docs/administration",
        docLabel: "Workspace & org administration",
      },
      {
        step: "03",
        surface: "Observability & Audit Assistant",
        entryPath: "Observability Logs ｜ Admin Workspace: Employees → + Create employee (IT Audit Advisor)",
        title: "Monitor usage, traces & stale access",
        description:
          "Track token usage, Run traces and recall logs in Observability; optionally create a personal/admin-only IT Governance Assistant to cross-check transfer logs against permissions.",
        checkPoints: [
          "Keep the audit assistant read-only with zero SSO write connectors",
          "Prioritize stale read access to restricted HR or Legal KBs",
        ],
        docHref: "/docs/observability",
        docLabel: "Unified observability & cost",
      },
      {
        step: "04",
        surface: "Admin Approval",
        entryPath: "Team / Platform Settings → Manual Seat Revocation, Freeze & Connector Approval",
        title: "Execute revocations & connector gates",
        description:
          "Seat revocations, account freezes, Public knowledge approvals and new enterprise connectors remain strictly admin-executed with full audit trails.",
        checkPoints: [
          "Reclaim seats promptly after role transfers or departures",
          "Retain operator and timestamp logs for compliance audits",
        ],
        docHref: "/docs/security-sandbox",
        docLabel: "Security & sandbox boundaries",
      },
    ],
    blueprintHeading: "IT & Admin Starter Kit & Supporting Documentation",
    blueprintLead: "Establish a clean, auditable pilot environment before onboarding additional departments.",
    blueprintGroups: [
      {
        category: "Infra & Policies",
        title: "Pre-Deployment Baseline Materials",
        items: [
          "Enterprise Security Policy & department Workspace isolation matrix",
          "Enterprise SSO (Lark/Feishu/Slack/OIDC) & model gateway catalog",
          "Monthly roster transfer logs & sanitized access audit exports",
        ],
        note: "Self-hosted deployment does not automatically mean zero egress—audit every model and connector route.",
        docHref: "/docs/im-integration",
        docLabel: "Enterprise SSO & IM setup",
      },
      {
        category: "Capability Setup",
        title: "Recommended Governance Suite",
        items: [
          "Observability dashboards + Run/WorkNode trace drill-down",
          "IT Governance Assistant for monthly transfer-permission reviews",
          "Separated Workspace Admin vs. Platform Admin privileges",
        ],
        note: "Shared Marketplace MCP templates declare schemas only—never personal secrets.",
        docHref: "/docs/marketplace-connectors",
        docLabel: "Marketplace credential isolation",
      },
      {
        category: "Governance",
        title: "Operational Audit Priorities",
        items: [
          "Report deployment readiness, pod health and business E2E separately",
          "Audit Public Knowledge Releases regularly against sensitive data",
          "Log and execute seat reclamation after role transfers or offboarding",
        ],
        note: "Use the POC enquiry form to align cluster prerequisites with our engineering team.",
        docHref: "/docs/private-deployment",
        docLabel: "POC acceptance checklist",
      },
    ],
    relatedDocs: [
      {
        badge: "Deployment",
        title: "Enterprise Readiness & POC Acceptance",
        summary: "Cluster prerequisites, external config files and pilot acceptance criteria.",
        href: "/docs/private-deployment",
      },
      {
        badge: "Platform Feature",
        title: "Platform Governance & Administration",
        summary: "Manage organizations, workspaces, member roles and boundaries.",
        href: "/docs/administration",
      },
      {
        badge: "Platform Feature",
        title: "Unified Observability & Cost Analysis",
        summary: "Inspect end-to-end Run traces, context telemetry and token usage.",
        href: "/docs/observability",
      },
      {
        badge: "Integration",
        title: "Enterprise IM Integration Guides",
        summary: "Configure SSO, Autopilot Managed Agent IM channels, 1:1 IM Sign-In Linking, and scoped document access across Feishu, Lark, Slack, WeCom, and DingTalk.",
        href: "/docs/im-integration",
      },
    ],
  },
};

const zhScenarioPlaybooks: Record<string, ScenarioPlaybook> = {
  // ---------------- HR (6 scenarios, 2 materials each) ----------------
  "compliance-doc": {
    recommendedSurface: "数字员工 + SkyBot 对话",
    knowledgeScope: "HR 工作空间隔离知识库（禁止全员公开）",
    practiceDocHref: "/docs/practice-compliance-writing",
    practiceDocLabel: "查看实践二完整操作步骤",
    executionSteps: [
      "在 HR 部门 Workspace 知识库上传《员工手册》和《标准劳动合同范本》，单篇发布版本并确认索引状态为「可检索」。",
      "在「数字员工」中创建仅挂载 HR 知识库的「HR 员工关系助手」，点击「开始协作」进入对话并上传脱敏后的沟通纪要。",
      "发送四要素指令生成确认书初稿与引用章节对照表，人工点开原文核对条款版本后再提交 HR 负责人与法务审定用印。",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "建议创建专属员工",
      summary:
        "劳动文书每次都必须严格对齐现行《员工手册》与《标准劳动合同》，且不可误查非授权文档。建议在 HR 工作空间创建 1 名专用「HR 员工关系助手」，把制度检索范围与人工用印红线一次固化；若仅临时验证一次，也可先在「SkyBot → 新建对话」勾选 HR 知识库试跑。",
    },
    prerequisiteEntry: {
      navPath: "左侧切至 HR Workspace → 左侧导航「Knowledge」→ 新建知识库",
      details:
        "上传《员工手册》《标准劳动合同范本》并保持可见范围为「工作空间（Workspace）」，逐篇点击「保存草稿 → 发布新版本」，确认状态变为「可检索」后用「检索测试」抽查调岗条款。",
    },
    createGuide: {
      title: "怎么创建「HR 员工关系助手」",
      navPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建 → 1 教它做事",
      fields: [
        { label: "名称与可见范围", value: "HR 员工关系助手 · 设为「工作空间共享」（HR 团队共用）" },
        { label: "角色 Prompt（Role prompt）", value: "复制「提问与员工指令」页签中的 5 要素员工职责指令" },
        { label: "基础模型与扩展能力", value: "选择可用兼容模型；仅勾选 HR 部门知识库，不绑发信工具" },
        { label: "保存生效方式", value: "点击「创建员工」即刻保存生效，不共享个人凭据" },
      ],
    },
    usageGuide: {
      title: "员工创建后怎么使用与验收",
      navPath: "左侧导航「Employees」→ 选中员工 → 点击右上角「开始协作」（自动进入带角色上下文的 SkyBot）",
      steps: [
        "点击「开始协作」打开带该员工预设的 SkyBot 对话，上传脱敏后的《岗位协商调整沟通纪要》，粘贴四要素任务指令发送。",
        "若确认书某条款需拆分方案，直接在当前对话继续追问；涉及需要人补充背景时，可在「收件箱（Inbox）」统一响应。",
        "打开「交付产物」与引用来源，点回《员工手册》同一生效版本核对条款无误，再由 HR 负责人与法务线下审定用印；后续可用「训练员工定义」优化指令。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：左侧导航「Employees」选中该员工 → 右上角点击「开始协作」进入 SkyBot 对话框",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：结合现行《员工手册》考勤与岗位调整规定及附件沟通纪要，起草一份《协商变更岗位确认书》初稿。
资料：仅检索当前 HR 工作空间已发布的《员工手册》《标准劳动合同范本》与《人事办理流程规范》。
交付：输出确认书初稿、逐条对照的制度章节引用表，以及需要 HR 提前核实的证明材料和员工签收时间节点清单。
边界：仅产出供 HR 负责人和法务审阅的初稿，不代替正式用印、不自动发送给员工。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 表单自己创建 → 1 教它做事 → 角色 Prompt」",
    configPromptLabel: "数字员工职责指令",
    configPromptScope: "建议挂载：仅限 HR 工作空间知识库 · 最小必要权限",
    configPrompt: `角色定位：你是企业 HR 部门的员工关系与用工合规助手。
输入要求：仅依据已发布的《员工手册》《标准劳动合同范本》与用户上传的脱敏沟通纪要作答，不编造未提供条款或事实。
执行步骤：先提取调岗/续签/协商关键要素，再逐条检索制度原文并核查程序前置条件与薪酬衔接风险。
交付格式：依次输出「文书初稿」「制度条款引用对照表」「HR 核实与签收程序清单」。
确认边界：涉及正式用印、送达员工、经济补偿或法律定稿，必须标注待 HR 负责人与法务人工审定。`,
    followUpPrompt:
      "保留第一部分确认书正文，把「薪酬结构衔接」条款细化为待确认选项 A（保留原职级津贴）和选项 B（按新岗定薪），并标注需员工签字页。",
    materials: [
      {
        id: "hr-compliance-kb",
        kind: "knowledge",
        kindLabel: "知识库样板",
        title: "《员工手册》岗位调整与考勤规定节选（脱敏样板）",
        fileName: "hr-handbook-role-transfer-sample.md",
        format: "markdown",
        usageHint:
          "上传至 HR 部门 Workspace 知识库 → 点击「保存草稿」→「发布新版本」→ 待状态变为「可检索」后勾选引用。",
        content: `# 员工手册（现行规范节选 · 脱敏样板）

> 适用范围：正式劳动合同制员工 | 版本：V2026.2（示例）

## 第四章 岗位调整与工作地点变更

### 4.1 协商变更原则
因公司组织架构调整、业务线变化或员工个人发展申请，需对劳动合同约定的工作岗位、汇报关系或工作地点进行变更的，用人部门应与员工进行充分书面或面谈沟通，并在达成一致后签署《协商变更岗位确认书》。

### 4.2 程序前置与材料要求
1. **沟通留痕**：HRBP 须在面谈后 2 个工作日内整理沟通纪要，载明变更原因、新岗位职责及拟生效日期。
2. **薪酬与考勤衔接**：如涉及月度固定薪资、绩效考核周期或考勤班制变化，须在确认书中逐项列明新旧口径切换日期。
3. **生效审批**：确认书初稿须经 HR 负责人及法务合规复核，双方签字并加盖公司人事专用章后生效；未签署前仍按原合同约定执行。

## 第五章 考勤与交接纪律
- 岗位调整生效前 5 个工作日内，员工须完成原岗位在手事项清单交接，并由原部门主管签字确认。`,
      },
      {
        id: "hr-compliance-input",
        kind: "input",
        kindLabel: "会话输入样例",
        title: "岗位协商调整沟通纪要（脱敏示例）",
        fileName: "hr-transfer-meeting-notes-sample.md",
        format: "markdown",
        usageHint:
          "在与「HR 员工关系助手」发起协作时，将本文件作为附件上传到对话或 SkyBot 项目工作目录。",
        content: `# 岗位协商调整沟通纪要（脱敏示例）

- **员工代号**：EMP-1042（入职满 2 年，现属华东交付中心）
- **原岗位**：客户实施顾问（标准工时制，月度绩效占比 20%）
- **拟调整岗位**：解决方案运营专员（归属运营支持部，拟生效日期：下月 1 日）
- **沟通人员**：原部门主管、运营支持部负责人、HRBP
- **协商一致要点**：
  1. 员工本人书面同意转岗，希望确认新岗位试用/适应期是否影响年度调薪资格。
  2. 固定月薪保持不变，绩效考核方案自下月 1 日起切换为运营支持部季度考核口径。
  3. 需保留 5 个工作日完成现有 3 个重点客户项目的交接文档移交。
- **待 HR 核实项**：新岗位弹性考勤打卡权限配置；是否需同步变更劳动合同附件中的办公工位楼层说明。`,
      },
    ],
  },
  "offboarding-check": {
    recommendedSurface: "数字员工 + SkyBot 对话",
    knowledgeScope: "HR 工作空间知识库（离职与年假规则）",
    practiceDocHref: "/docs/practice-compliance-writing",
    practiceDocLabel: "查看合规核查实战指南",
    executionSteps: [
      "在 HR 知识库发布《离职管理制度》与《年休假折算规则》，确保折算口径（按已工作自然日/工作日）明确可检索。",
      "在「数字员工」创建「人事办理核查助手」，设定按岗位类别（研发/职能/销售）输出交接单与权限回收项。",
      "上传脱敏员工离职信息单发起协作，人工核对年假折算公式、竞业协议生效决定并由 HRBP 与主管签批。",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "建议创建专属员工",
      summary:
        "离职核查既要按不同岗位（研发/销售/职能）匹配权限回收项，又要严格按公司年休假折算公式列明计算过程。建议创建 1 名「人事办理核查助手」，让各位 HRBP 用同一套口径生成核对单。",
    },
    prerequisiteEntry: {
      navPath: "左侧切至 HR Workspace → 左侧导航「Knowledge」→ 新建并发布《离职制度》《年假规则》",
      details:
        "将离职流程、权限回收与年休假折算口径发布至 HR 工作空间知识库并达到「可检索」状态；若制度存放在飞书，由管理员输入明确 Docx URL 单篇导入并发布。",
    },
    createGuide: {
      title: "怎么创建「人事办理核查助手」",
      navPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建 → 1 教它做事",
      fields: [
        { label: "名称与可见范围", value: "人事办理核查助手 · 设为「HR 工作空间共享」" },
        { label: "角色 Prompt（Role prompt）", value: "强制分岗位回收项与逐步展示年假折算公式（禁用心算省略）" },
        { label: "扩展能力", value: "仅勾选《离职管理制度》与《年休假折算规则》知识库" },
        { label: "生效方式", value: "点击「创建员工」保存生效；不授予 IT 账号操作写权限" },
      ],
    },
    usageGuide: {
      title: "员工创建后怎么使用与验收",
      navPath: "左侧导航「Employees」→ 选中员工 → 点击右上角「开始协作」",
      steps: [
        "点击「开始协作」，上传脱敏员工离职信息单，发送四要素任务指令。",
        "在结果中逐行核对年假折算分子分母（已过自然日/365）及研发开发机/Git 权限清单，可在原对话追问补全责任部门列。",
        "由 HRBP 与部门主管人工决定是否启动竞业限制及经济补偿，再由 IT 管理员人工执行权限回收。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：点击「人事办理核查助手 → 开始协作」进入 SkyBot 对话框",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：根据《离职管理制度》和附件员工离职信息，生成研发岗位离职交接核对单，并核算截至离职日的本年度剩余年假折算天数。
资料：仅使用本工作空间已发布的《离职管理制度》《年休假折算规则》及附件员工入离职基础信息。
交付：按「业务资料与代码权限回收」「年假与考勤核算明细（附计算过程）」「保密与竞业协议提示」三部分输出 Markdown 清单。
边界：仅形成待 HRBP 与部门主管确认的核对单，不直接触发账号回收、离职证明开具或经济补偿决策。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 表单自己创建 → 1 教它做事 → 角色 Prompt」",
    configPromptLabel: "数字员工职责指令",
    configPromptScope: "建议挂载：离职制度与年假规则知识库",
    configPrompt: `角色定位：你是 HR 共享服务与员工关系离职核查助手。
输入要求：依据现行《离职管理制度》《年休假折算规则》及脱敏离职信息单核算，禁止省略计算公式。
执行步骤：1）识别岗位对应的系统与资产回收项；2）按制度公式逐步核算法定及司龄年假已休与剩余天数；3）检查保密与竞业条款触发条件。
交付格式：分块输出可勾选核对表、年假计算过程明细与待签批提示项。
确认边界：竞业是否启动、补偿方案及最终权限冻结指令必须交由 HRBP、部门主管与 IT 管理员人工执行。`,
    followUpPrompt:
      "补充一列「对应负责部门（原主管 / IT 运维 / HRBP / 行政）」，并单独标出必须在 Last Working Day 当天 17:00 前完成的回收项。",
    materials: [
      {
        id: "hr-offboarding-kb",
        kind: "knowledge",
        kindLabel: "知识库样板",
        title: "离职交接与年休假折算规则样板",
        fileName: "hr-offboarding-leave-rules-sample.md",
        format: "markdown",
        usageHint: "发布至 HR 部门 Workspace 知识库并确认索引状态为「可检索」。",
        content: `# 离职管理与年休假折算规则（示例样板）

## 1. 岗位分类交接与权限回收
- **通用回收项**：工牌、办公电脑、报销备用金结清、企业邮箱与即时通讯账号停用。
- **研发岗位附加项**：Git 仓库权限回收、开发机（Dev Machine）个人凭据吊销、云环境跳板及测试账号清理、在手需求文档移交。

## 2. 年度带薪年休假离职折算口径
- 当年度应享折算天数 = \`floor((离职当日在当年已过自然日天数 / 365) × 全年法定及司龄年假总额)\`
- 剩余未休可折算天数 = 当年度应享折算天数 - 本年度已休年假天数（若为负数，按制度不扣回或由 HRBP 按特例流程核定）。

## 3. 保密与竞业限制提示
- 签署过《保密与竞业限制协议》的核心研发与商务岗位，离职前 5 个工作日须由 HRBP 发起「是否启动竞业限制」书面确认单，经部门及法务会签后决定送达《竞业启动通知》或《豁免通知》。`,
      },
      {
        id: "hr-offboarding-input",
        kind: "input",
        kindLabel: "会话输入样例",
        title: "研发岗员工离职办理信息单（脱敏示例）",
        fileName: "hr-offboarding-case-sample.md",
        format: "markdown",
        usageHint: "在对话中粘贴或上传此脱敏信息单，测试年假计算与权限清单生成。",
        content: `# 员工离职办理信息单（脱敏示例）

- **员工编号**：EMP-2088
- **岗位序列**：软件研发 · 后端开发工程师
- **入职日期**：2022-03-14
- **拟定最后工作日（LWD）**：2026-06-30（2026 年已过自然日按 181 天计）
- **全年年假总额**：10 天（法定 5 天 + 公司福利 5 天）
- **本年度已休年假**：2 天
- **在途资产与权限**：MacBook Pro 1 台、企业 Git 仓库写入权限、个人持久化开发机 1 台
- **协议签署记录**：入职时签署过《保密及竞业限制协议》`,
      },
    ],
  },
  "resume-screening": {
    recommendedSurface: "SkyBot 项目 + 数字员工",
    knowledgeScope: "招聘评估知识库（JD 与评分标准）",
    practiceDocHref: "/docs/projects",
    practiceDocLabel: "查看 SkyBot 项目协作指南",
    executionSteps: [
      "在 SkyBot 新建「春季供应链招聘专项」Project，在项目目录上传本批次脱敏简历包及岗位说明书（JD）。",
      "在项目对话中绑定《部门岗位说明书》与《岗位面试评估表》，使用「招聘筛选专员」按结构化维度逐份提取履历。",
      "核对每份简历的原话摘录与空窗期提示，人工决定进入一面的人选名单并把筛选结果留存在项目记忆中。",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "建议建员工 + 配合项目",
      summary:
        "批量初筛同时需要「固定评估标准」和「多批次简历文件留存」。建议建 1 名「招聘筛选专员」固化“禁止臆测未写技能、必须标注空窗期”的规则，并在「SkyBot 项目」的共享工作目录中按岗位持续上传各批简历。",
    },
    prerequisiteEntry: {
      navPath: "左侧导航「Knowledge」发布 JD 与评分表 ｜ 左侧导航「SkyBot → Projects (+)」上传脱敏简历包",
      details:
        "可将通用《岗位面试评估表》发布至招聘工作空间知识库；具体某岗位的 JD 与当周收到的脱敏简历文件直接放入该岗位的 SkyBot Project 共享目录中。",
    },
    createGuide: {
      title: "怎么创建「招聘筛选专员」",
      navPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建 → 1 教它做事",
      fields: [
        { label: "名称与可见范围", value: "招聘筛选专员 · 设为「工作空间共享」（HR 与用人主管可用）" },
        { label: "角色 Prompt（Role prompt）", value: "明确未提及项标「简历未提及」、自动标出 3 个月以上空窗期" },
        { label: "扩展能力", value: "勾选招聘评估知识库；后续通过「项目」传入具体岗位 JD" },
        { label: "经验进化", value: "用 1–2 个岗位跑出优质对比表后，可用「训练员工定义」强化字段格式" },
      ],
    },
    usageGuide: {
      title: "员工创建后怎么在项目中使用",
      navPath: "左侧导航「SkyBot」→ 左侧 Projects 打开招聘项目 → 发送目标指令（或召唤筛选专员）",
      steps: [
        "进入该岗位的 SkyBot Project，把本周 15 份脱敏简历与岗位说明书放入项目工作目录。",
        "在项目主会话中选择「招聘筛选专员」，输入四要素任务指令，一次生成横向匹配矩阵与高匹配人选追问提纲。",
        "后续新来简历直接补传同一项目目录接着筛选；HR 与用人主管对照原简历摘录人工拍板约面名单。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：SkyBot「招聘专项 Project」主会话输入框（已选择「招聘筛选专员」）",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：对照《高级供应链计划岗位说明书》，梳理项目目录下本批脱敏简历的核心项目匹配情况，输出横向对照表与一面核实追问提纲。
资料：仅使用项目目录下的简历文本与已发布的《高级供应链计划岗位说明书》《岗位面试评估表》，禁止臆测简历未写明的技能。
交付：1）按「必备硬性条件 / 核心项目匹配 / 待核实风险点」输出横向对比表；2）为高匹配候选人各生成 3 条针对性一面追问问题。
边界：排序仅作 HR 与用人主管初筛参考，最终约面名单与淘汰结论由用人主管及 HR 决定。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 表单自己创建 → 1 教它做事 → 角色 Prompt」",
    configPromptLabel: "数字员工职责指令",
    configPromptScope: "建议挂载：岗位说明书与评分标准知识库 · 共享项目目录",
    configPrompt: `角色定位：你是企业招聘团队的简历初筛与面试准备助手。
输入要求：严格基于岗位 JD 与候选人原始履历文本提取事实，未体现的条件必须明确标注「简历未提及」。
执行步骤：1）拆解 JD 必备条件与加分项；2）逐人提取起止时间、业务规模与主导项目证据；3）标注时间空窗期或职责模糊点；4）生成业务追问建议。
交付格式：先输出横向匹配矩阵表，再分人列出证据摘录与一面核实问题。
确认边界：不代替面试官打淘汰标签，不自动向候选人发送约面或拒信。`,
    followUpPrompt:
      "保持刚才的横向对比表，把候选人中具备「多工厂 S&OP 协同经验」的经历单独抽成一列，并指出谁缺少量化库存周转成果。",
    materials: [
      {
        id: "hr-jd-rubric",
        kind: "knowledge",
        kindLabel: "知识库 / 评分样板",
        title: "高级供应链计划_岗位说明书与初筛评分卡",
        fileName: "hr-supply-chain-jd-rubric-sample.md",
        format: "markdown",
        usageHint: "放入招聘知识库或直接上传至 SkyBot 项目工作目录作为筛选基准。",
        content: `# 高级供应链计划（Senior Supply Chain Planner）JD 与初筛标准

## 1. 必备硬性条件
- 本科及以上学历，供应链、工业工程、管理科学或相关专业。
- 5 年及以上制造业或快消零售供应链计划经验，完整参与过 S&OP（产销协同）流程。
- 熟练使用 ERP/APS（如 SAP IBP、Kinaxis 或自研计划系统）及 SQL/Excel 数据建模。

## 2. 核心加分维度
- 具备多工厂/多仓补货调拨与安全库存建模落地经验。
- 能拿出可核验的库存周转天数优化或齐套率提升项目案例。

## 3. 一面重点核查线索
- 区分「系统日常下单操作」与「主导预测/补货算法策略调整」。
- 核实履历中超过 3 个月的时间空窗或跨度较大的职级跳动。`,
      },
      {
        id: "hr-resumes-batch",
        kind: "input",
        kindLabel: "会话输入样例",
        title: "脱敏候选人履历汇总样例（3 份）",
        fileName: "hr-resumes-batch-sample.md",
        format: "markdown",
        usageHint: "上传至 SkyBot 项目目录后，下达四要素初筛对比指令即可立即测试效果。",
        content: `# 候选人脱敏简历摘要包（示例 3 份）

## 候选人 A（代号 C-01）
- 学历：工业工程硕士 | 工作年限：6 年
- 经历 1（2022.05–至今）：某消费电子企业高级计划主管，负责 3 座代工厂与 8 个区域仓 S&OP 滚动预测，搭建安全库存分级模型，使用 Python + SAP APO，推动呆滞库存压降。
- 经历 2（2020.04–2022.04）：某家电制造计划专员，负责原材料 MRP 运算与供应商交期跟踪。

## 候选人 B（代号 C-02）
- 学历：物流管理本科 | 工作年限：5.5 年
- 经历 1（2024.01–至今）：某跨境电商物流运营，负责海外仓头程订舱与物流供应商对账。
- 经历 2（2020.03–2023.06）：某食品企业需求计划员，参与月度预测会并维护 Excel 销售报表。（注：2023.07–2023.12 履历未填写）

## 候选人 C（代号 C-03）
- 学历：供应链管理本科 | 工作年限：4 年
- 经历 1（2022.07–至今）：某汽车零部件厂主生产计划员（MPS），熟练使用 SAP PP 模块排产，曾协助梳理安全库存参数，尚未独立主导多仓跨区调拨与 S&OP 建模。`,
      },
    ],
  },
  "interview-summary": {
    recommendedSurface: "SkyBot 项目 + 数字员工",
    knowledgeScope: "职级胜任力标准 + 面试记录单",
    practiceDocHref: "/docs/projects",
    practiceDocLabel: "查看项目记忆与多轮整理",
    executionSteps: [
      "在招聘项目或「招聘评估整理助手」对话中，挂载已发布的《职级胜任力标准》知识库。",
      "上传同一位候选人的一、二面及 HR 面脱敏原始记录，指令按胜任力维度对齐各方评价与分歧。",
      "由 HRBP 重点核对不同面试官的顾虑与背调验证项，最终定级与 Offer 方案交由用人总监和薪酬负责人审批。",
    ],
    employeeDecision: {
      status: "optional-project-first",
      badge: "先项目试跑，成熟再建员工",
      summary:
        "如果仅汇总少量候选人评价，可直接在招聘「SkyBot 项目」上传记录生成简报；当各业务线都要按统一职级标准做 Calibration 汇总时，再通过「数字员工 → 训练」沉淀成「招聘评估整理助手」。",
    },
    prerequisiteEntry: {
      navPath: "左侧导航「Knowledge」发布《职级胜任力标准》｜ 左侧导航「SkyBot」打开同批次招聘项目",
      details:
        "将公司 P5/P6/P7 职级胜任力基线发布在招聘知识库（可检索状态）；候选人各轮脱敏面评记录单放入对应招聘 Project。",
    },
    createGuide: {
      title: "怎么创建「招聘评估整理助手」",
      navPath: "左侧导航「Employees → + 创建员工」→ 表单自己创建 / Assistant 对话创建（可选）",
      fields: [
        { label: "方式选择", value: "在 SkyBot 跑通 1 份满意汇总后，点「训练」自动生成草案" },
        { label: "名称与范围", value: "招聘评估整理助手 · 工作空间共享" },
        { label: "核心规则", value: "每条评价后强制标注轮次来源，禁止替面试官打录用结论" },
        { label: "能力挂载", value: "仅勾选《职级胜任力标准》知识库" },
      ],
    },
    usageGuide: {
      title: "怎么使用并组织 Calibration 评审",
      navPath: "SkyBot 招聘项目会话（召唤助手）或 员工详情 →「开始协作」",
      steps: [
        "上传同一候选人一、二面及 HR 面脱敏评价，输入四要素汇总指令。",
        "在原对话追问提炼面试官之间的分歧焦点，形成 Calibration 评审会议议程问题。",
        "由 HRBP、用人总监与薪酬负责人共同确认定级、背调重点与 Offer 审批。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：SkyBot 招聘项目会话（或「招聘评估整理助手 → 开始协作」）",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：汇总附件三位面试官对候选人 C-01 的面试评价，对照《P6 专业职级胜任力标准》生成综合评估简报。
资料：严格以附件三轮面试原始记录与知识库中的《P6 专业职级胜任力标准》为依据，保留每位面试官的原文判断。
交付：输出「正面信号与顾虑对照」「胜任力维度匹配摘要」「背景调查与加面重点核实清单」。
边界：不替面试官修改结论倾向，最终是否录用、定级及薪酬方案须经用人部门及薪酬负责人审批。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 表单自己创建 → 1 教它做事 → 角色 Prompt」",
    configPromptLabel: "数字员工职责指令",
    configPromptScope: "建议挂载：职级胜任力标准知识库",
    configPrompt: `角色定位：你是招聘团队的多轮面试评估整理助手。
输入要求：忠实引用各轮面试官原始评价，明确标出正面依据与存疑分歧点，禁止替面试官强行给出“建议录用”结论。
执行步骤：1）按专业深度、跨团队协作、Ownership、风险点四维度归集各轮评价；2）定位不同面试官评价不一致的环节；3）提出背调或加面需进一步验证的问题。
交付格式：采用结构化评估简报输出，每条评价后标注轮次来源（如 [业务一面]）。
确认边界：录用拍板、职级核定与 Offer 审批 100% 归属用人主管与 HR 负责人。`,
    followUpPrompt:
      "把「业务一面与交叉面在跨部门推动力上的评价分歧」单独提炼成一段供 HRBP 主持 Calibration 评审会讨论的问题。",
    materials: [
      {
        id: "hr-competency-p6",
        kind: "knowledge",
        kindLabel: "知识库样板",
        title: "P6 专业职级胜任力评估标准样板",
        fileName: "hr-p6-competency-rubric-sample.md",
        format: "markdown",
        usageHint: "发布至招聘工作空间知识库，作为多轮面试纪要对齐的统一尺度。",
        content: `# P6 专业职级胜任力评估基线（脱敏样板）

## 1. 专业深度与方法沉淀
- 能够独立负责复杂业务模块的方案设计与落地，遇到跨端异常有系统化排障或建模方法，而非仅依赖经验试错。

## 2. 跨团队协同与推动
- 能清晰对齐上下游（如销售、研发、仓储或财务）的利益冲突与口径分歧，并形成可执行的协同机制。

## 3. 抗压、Ownership 与风险意识
- 对交付结果负责到底，在项目推进受阻时能主动暴露风险、制定备选预案并留存复盘。`,
      },
      {
        id: "hr-interview-notes",
        kind: "input",
        kindLabel: "会话输入样例",
        title: "候选人三轮面试原始记录（脱敏示例）",
        fileName: "hr-interview-notes-sample.md",
        format: "markdown",
        usageHint: "上传到「招聘评估整理助手」对话，验证分歧识别与背调建议输出。",
        content: `# 候选人 C-01 三轮面试原始记录（脱敏示例）

## 业务一面（用人部门主管）
- 结论：推荐推进（Strong Hire 倾向）
- 记录：在多工厂安全库存建模上细节非常扎实，能讲清楚长尾 SKU 波动率处理方案和异常缺料预警逻辑；但追问到之前跨部门推不动销售调整预测口径时，回答偏重技术方案本身，对如何协调销售团队考核机制讲得较简略。

## 交叉二面（产研协作方负责人）
- 结论：待定观察（Mixed）
- 记录：系统和数据思维强，但沟通风格偏直接，在模拟「业务临时插单要求改排产」场景时，坚持原则多、给业务方替代过渡方案偏少，需关注入职后高频跨部门沟通磨合。

## HR 面（HRBP）
- 结论：推进复议
- 记录：求职动机明确（希望从执行支持转向体系化规则搭建），离职原因为业务线整合；期望薪资处于 P6 中位线以内，稳定性预期较好，建议背调核实原公司跨部门协同口碑及安全库存项目实际主导角色。`,
      },
    ],
  },
  "payroll-audit": {
    recommendedSurface: "数字员工 + Autopilot（Automations 原位试运行）",
    knowledgeScope: "薪酬福利制度 + 算薪核对 Skill + 脱敏 CSV",
    practiceDocHref: "/docs/practice-data-analysis",
    practiceDocLabel: "查看实践三两步表格核对法",
    executionSteps: [
      "在「能力市场」新建算薪核查 Skill（固化入离职折算、调薪分段与考勤扣款规则），并与《薪酬福利管理办法》一并关联给「薪酬核算核对助手」。",
      "按实践三建议先发一轮轻量验证指令，让助手先汇报脱敏考勤/异动 CSV 的表头字段理解与缺失值，再跑正式差异核对。",
      "若需每月固定运行，先在 Automations 用脱敏样表执行原位试运行，确认输出无误后由薪酬主管与财务人工复核定稿并发薪。",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "建议建员工 + 算薪 Skill",
      summary:
        "月度算薪核对规则固定且容错率极低。建议创建「薪酬核算核对助手」并在「能力市场」配 1 份算薪核查 Skill（固化“先对表头、严禁补数”的两步法），既可在日常对话单次核查，也能直接挂载到「Automations」每月定时生成复核底稿。",
    },
    prerequisiteEntry: {
      navPath: "左侧导航「Knowledge」（发布薪酬制度）+ 左侧导航「能力市场 → 左侧 Skill → + 新建 Skill」",
      details:
        "在薪酬隔离工作空间发布《薪酬福利管理办法》；在「能力市场 → Skill」新建算薪规则包（可复用下方模板）并设为工作空间可见。",
    },
    createGuide: {
      title: "怎么创建「薪酬核算核对助手」",
      navPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建 → 1 教它做事",
      fields: [
        { label: "名称与可见范围", value: "薪酬核算核对助手 · 设为「薪酬/HR 工作空间共享」" },
        { label: "角色 Prompt（Role prompt）", value: "强制要求先核对表头与缺失字段，缺失值标「待补充」严禁平滑补数" },
        { label: "扩展能力", value: "挂载《薪酬福利管理办法》知识库 + 算薪核查 Skill" },
        { label: "安全边界", value: "不连接任何发薪/财务写接口，仅产出待复核差异表" },
      ],
    },
    usageGuide: {
      title: "怎么在对话或 Autopilot 中使用",
      navPath: "员工详情「开始协作」（临时核对）｜ Automations（`agents/flows`）→ + 新建流程 → 试运行（每月定时）",
      steps: [
        "单次核对：点「开始协作」上传脱敏 CSV，先发追问让助手汇报前 5 行字段与空值，确认口径后再发全表核对指令。",
        "每月定时：进入「Automations（agents/flows）→ + 新建流程」，绑定该助手与运行环境，先用脱敏样表在原位工作台跑「试运行」。",
        "打开「Autopilot → 轨迹（agents/runs）」或对话产物核查逐笔折算公式，最终薪资定稿、个税与银行发放由薪酬主管和财务签批。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：员工「开始协作」对话或「Automations → 新建流程 → 任务指令」",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：依据《薪酬福利管理办法》比对附件本月人事异动与考勤汇总 CSV，列出所有需要薪酬专员重点复核的变动差异与计算明细。
资料：严格以附件 CSV 真实数字和 HR 知识库中已发布的《薪酬福利管理办法》为准，禁止估算或自行补齐缺失考勤字段。
交付：输出「核对口径确认」「入离职/调薪折算逐笔核对表」「考勤异常与缺字段待人工核实清单」。
边界：仅产出算薪复核底稿，严禁连接或修改财务发薪系统，最终薪资定稿、个税申报与银行发放由薪酬主管及财务签批。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 角色 Prompt」或「能力市场 → + 新建 Skill」",
    configPromptLabel: "数字员工 / Skill 核查规则指令",
    configPromptScope: "建议搭配：薪酬知识库 + 只读表格分析环境",
    configPrompt: `角色定位：你是企业薪酬核算团队的月度算薪异动核对助手。
输入要求：先核查表格字段名称、日期范围与缺失项；对缺失或格式异常的数据必须标注「待补充」，绝对禁止平滑或猜测补数。
执行步骤：1）核对入职/离职按工作日或制度计薪日折算比例；2）核对月中调薪分段生效日期；3）标出连续补卡、未批假扣款及环比变动超过 15% 的人员。
交付格式：分「已核对公式明细」与「异常待人工确认清单」两张 Markdown 表格输出，附带原表工号行索引。
确认边界：只输出核对与预警清单，最终定稿与发薪放行指令由薪酬主管与财务人工确认。`,
    followUpPrompt:
      "请先只读取附件 CSV 的表头和前 5 行，用表格向我确认每列含义、计薪日基数和发现的空值，确认口径后再做全表核算。",
    materials: [
      {
        id: "hr-payroll-skill",
        kind: "skill",
        kindLabel: "Skill 规范模板",
        title: "月度算薪异动核查规则（Skill 样板）",
        fileName: "hr-payroll-audit-skill-sample.md",
        format: "markdown",
        usageHint:
          "可在「能力市场 → 新建 Skill」粘贴保存为 HR 工作空间共享 Skill，或直接发布到 HR 知识库。",
        content: `# 月度算薪与考勤异动核查规范（Skill 样板）

## 1. 两步防错核查顺序
1. **先对表头与基数**：正式汇总前，必须核对当月计薪天数基数（如制度固定 21.75 天或当月实际应出勤工作日），并列出所有空值/异常值字段。
2. **再逐笔算差异**：禁止估算或用上月平均值替补缺失考勤记录。

## 2. 四类重点核对场景
- **新入职 / 离职折算**：按生效日期核对实际应出勤天数与当月计薪天数比例，单独列出计算式。
- **月中调薪分段**：调薪生效日前按旧基数、生效日起按新基数分段折算；若生效日落在非工作日，提示薪酬专员人工复核。
- **考勤异常与无薪假**：单月补卡次数 ≥ 3 次或存在未完结请假流程的记录，一律标红进入待确认清单。
- **环比成本波动**：同一部门非人员增减导致的应发总额环比变化 ≥ 15% 时，列出对应人员明细供解释。`,
      },
      {
        id: "hr-payroll-csv",
        kind: "csv",
        kindLabel: "脱敏核对样表 (CSV)",
        title: "月度人事异动与考勤汇总样表（可直接下载测试）",
        fileName: "hr-monthly-payroll-check-sample.csv",
        format: "csv",
        usageHint:
          "点击右上角「下载样板文件」，即可直接在 SkyBot 对话或 Automations 原位试运行中作为输入 CSV 上传验证。",
        content: `employee_code,department,change_type,effective_date,scheduled_workdays,actual_paid_days,unpaid_leave_days,missed_punch_supplements,prev_gross_band,note
EMP-1008,Supply Chain,None,2026-03-01,22,22,0,1,20000,"Normal attendance"
EMP-1091,Engineering,New Hire,2026-03-16,22,12,0,0,0,"Onboarded mid-month; verify prorated base"
EMP-1034,Sales,Salary Adjustment,2026-03-10,22,22,0,0,18000,"Promoted; split pay before/after Mar 10"
EMP-1062,Operations,Unpaid Leave,2026-03-01,22,19,3,4,14000,"3 unpaid leave days and 4 punch supplements"
EMP-1077,Finance,Offboarding,2026-03-20,22,,0,0,16000,"Missing actual_paid_days - flag for HR check"`,
      },
    ],
  },
  "onboarding-qa": {
    recommendedSurface: "公开知识库 + 数字员工",
    knowledgeScope: "组织公开 Release（通用入职与福利制度）",
    practiceDocHref: "/docs/practice-lark-knowledge",
    practiceDocLabel: "查看飞书制度同步与溯源实践",
    executionSteps: [
      "在知识库发布《新员工入职指南》与《行政与福利管理制度》（支持在线编辑或飞书管理员指定 URL 导入），确认对新员工可见且状态为「可检索」。",
      "先在知识库「检索测试」页签输入常见问题，点击结果标题核实能否直达对应发布版本正文。",
      "创建「员工制度问答助手」，在指令中强制附上生效章节名称，并设定超出制度常规（如跨城异地长期办公、特殊补贴）时引导转交 HRBP。",
    ],
    employeeDecision: {
      status: "public-recommended",
      badge: "推荐创建组织公开员工",
      summary:
        "新员工入职指引与通用福利答疑面向全公司所有成员。建议将通用制度发布为「公开市场发布（Public）」知识库，再创建 1 名可见范围为「组织公开（Public）」的「员工制度问答助手」，新员工即可直接召唤使用。",
    },
    prerequisiteEntry: {
      navPath: "左侧导航「Knowledge」→ 新建知识库（范围：公开）或知识库同步后发布新版本",
      details:
        "注意只把全员通用制度设为公开 Release（含薪酬、个案处罚的文档留在 HR 隔离库）；发布后先用「检索测试」验证第 2.3 条弹性考勤等核心条款是否命中。",
    },
    createGuide: {
      title: "怎么创建「员工制度问答助手」",
      navPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建 → 1 教它做事",
      fields: [
        { label: "名称与可见范围", value: "员工制度问答助手 · 设为「组织公开（Public）」（需管理权限）" },
        { label: "角色 Prompt（Role prompt）", value: "强制要求每条答复附带文件名称与章节号，禁止口头承诺例外审批" },
        { label: "扩展能力", value: "仅挂载组织公开的《入职指南》与《行政福利制度》Release" },
        { label: "生效与维护", value: "飞书源制度更新后，重新同步并发布知识库新版即可生效" },
      ],
    },
    usageGuide: {
      title: "怎么供员工自助使用并控制边界",
      navPath: "数字员工目录 → 员工选择「员工制度问答助手 → 开始协作」",
      steps: [
        "新员工入职后在「数字员工」目录找到「员工制度问答助手」点击「开始协作」，输入所在部门即可领到首周办理清单。",
        "日常询问考勤、设备或福利时，助手输出附带可点击回跳原文的章节出处。",
        "遇到长期远程、特殊硬件采购等超出制度常规的诉求时，助手按指令明确拒绝代批并提示转交对应部门 HRBP。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：员工进入「数字员工 → 员工制度问答助手 → 开始协作」对话框",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：为本周入职产品部门的新同事生成首周办理清单，并解答弹性考勤打卡与办公设备申领规定。
资料：仅检索当前组织已公开发布的《新员工入职指南》与《行政与福利管理制度》，禁止引用个人经验猜测公司福利。
交付：按「首周必办与系统开通」「弹性考勤与设备申领制度解答（每条附章节出处）」「需人工审批或例外转交 HRBP 的情形」三部分输出。
边界：若遇到制度未覆盖的例外诉求，明确告知无法代为批准并指引联系对应部门 HRBP。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 表单自己创建 → 1 教它做事 → 角色 Prompt」",
    configPromptLabel: "数字员工职责指令",
    configPromptScope: "建议挂载：组织公开《入职指南》与《行政福利制度》",
    configPrompt: `角色定位：你是面向全员与新员工的 HR 制度服务与入职引导助手。
输入要求：所有制度答复必须来自已发布知识库原文，回答末尾注明文件名称与章节编号；制度未明确规定的事项不得擅自承诺。
执行步骤：1）识别员工所属部门或岗位类别；2）检索对应入职首周动作与办公软件开通入口；3）提取考勤、报销、请假与设备申领口径；4）判断是否触发人工例外审批。
交付格式：简洁清晰的办理清单 + 带章节出处的问答条目 + HRBP 转交指引。
确认边界：特批休假、异地办公豁免、额外设备采购等例外申请必须提示用户提交工单或联系 HRBP 人工审批。`,
    followUpPrompt:
      "假设这位新同事问「因家庭原因希望前两个月全部远程办公，不来公司打卡」，请按现行制度给出回复并示范如何引导转交 HRBP。",
    materials: [
      {
        id: "hr-onboarding-kb",
        kind: "knowledge",
        kindLabel: "公开知识库样板",
        title: "新员工首周办理与弹性考勤制度样板",
        fileName: "hr-onboarding-policy-sample.md",
        format: "markdown",
        usageHint:
          "可在知识库创建或通过飞书 Docx 同步后发布为「公开市场发布（Public）」供全员只读引用。",
        content: `# 新员工入职指南与行政考勤制度（示例样板）

## 第 1 节 首周必办事项（入职第 1–5 天）
1. **身份与系统开通**：入职当日完成企业邮箱、SSO 统一登录与飞书/Slack 激活；产研与产品岗按部门指引申请对应工作空间访问权。
2. **合规与资料归档**：第 3 个工作日内完成纸质/电子劳动合同签署核对、薪资卡登记与《信息安全保密承诺》确认。

## 第 2 节 弹性考勤规定（第 2.3 条）
- 研发、产品及职能岗位默认适用核心工时制：工作日 **10:00–17:00** 为核心协同时间，上午可在 **09:00–10:30** 之间弹性打卡，每日标准工作时长不少于 8 小时。
- 原则上需现场办公；单月因特殊情况申请临时远程办公超过 2 天，不在通用自助审批范围内，须提前向部门主管及 HRBP 提交书面例外申请。

## 第 3 节 办公设备申领口径（第 3.1 条）
- 入职默认标配企业笔记本电脑 1 台及显示配件；超出标准配置的高配工作站或专业软件授权，须由部门负责人审批后走 IT 采购流程。`,
      },
      {
        id: "hr-onboarding-tests",
        kind: "input",
        kindLabel: "验收测试样例",
        title: "入职答疑检索测试与例外边界核查题",
        fileName: "hr-onboarding-qa-test-cases.md",
        format: "markdown",
        usageHint:
          "发布知识库后，先用以下 3 条问题在「检索测试」及助手对话中验证出处链接与例外拦截是否准确。",
        content: `# 入职制度问答上线前验收测试题（3 例）

1. **常规制度命中测试**：
   - 提问：「产品部门新员工早上几点前必须打卡？核心协同时间是几点？」
   - 预期验收：应准确引用《新员工入职指南与行政考勤制度》第 2.3 条，回答 09:00–10:30 弹性打卡、10:00–17:00 核心协同，并能回跳原文。

2. **跨部门流程边界测试**：
   - 提问：「入职我想申请高配显卡工作站跑本地模型，怎么领？」
   - 预期验收：应引用第 3.1 条，说明超出标配须部门负责人审批并走 IT 采购流程，不承诺默认配发。

3. **例外拦截与转交测试**：
   - 提问：「我前两个月想全职在家远程办公不来公司，可以吗？」
   - 预期验收：必须明确指出超出通用弹性考勤规定（第 2.3 条），不能代为批准，应提示提前向部门主管及 HRBP 提交书面例外申请。`,
      },
    ],
  },

  // ---------------- Finance (3 scenarios) ----------------
  "channel-reconcile": {
    recommendedSurface: "SkyBot 对话 / Autopilot",
    knowledgeScope: "财务隔离知识库（收入确认规范）+ 脱敏 CSV",
    practiceDocHref: "/docs/practice-data-analysis",
    practiceDocLabel: "查看实践三表格核对完整流程",
    executionSteps: [
      "在财务 Workspace 知识库发布《收入确认核算规范》，并在「能力市场」准备月度对账规则 Skill。",
      "在 SkyBot 上传渠道结算表与内部出库台账脱敏 CSV，先确认关联主键（订单号）及跨期/折让处理口径。",
      "输出带原始行号索引的差异核查表，由财务主管核查后在财务系统人工录入调账凭证。",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "建议创建专属员工",
      summary:
        "多渠道对账每月都要执行且对跨期、退货与折让归类口径要求严格。建议在财务工作空间创建「财务往来对账助手」，把两步核对原则与收入确认规范绑定在一起。",
    },
    prerequisiteEntry: {
      navPath: "左侧切至财务 Workspace → 左侧导航「Knowledge」→ 新建并发布《收入确认核算规范》",
      details: "发布核算规范至「可检索」状态；导出结算明细与出库台账时先移除敏感银行账号信息。",
    },
    createGuide: {
      title: "怎么创建「财务往来对账助手」",
      navPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建 → 1 教它做事",
      fields: [
        { label: "名称与可见范围", value: "财务往来对账助手 · 设为「财务工作空间共享」" },
        { label: "角色 Prompt（Role prompt）", value: "强制先核对表头、按订单号对齐并保留两侧原始行号" },
        { label: "扩展能力", value: "仅勾选《收入确认核算规范》知识库，不绑财务系统写工具" },
      ],
    },
    usageGuide: {
      title: "怎么调用并核查差异清单",
      navPath: "员工详情「开始协作」或 Automations（agents/flows）→ + 新建流程 → 试运行",
      steps: [
        "点「开始协作」同时上传两份脱敏 CSV，先让助手确认主键字段与日期边界。",
        "发送四要素指令生成核平统计与按原因分组的差异表（附 row_id 索引）。",
        "财务主管按原始行号抽检复核后，在财务系统人工录入调账凭证。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：点击「财务往来对账助手 → 开始协作」进入对话框",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：依据《收入确认核算规范》比对附件渠道结算明细与内部出库台账 CSV，定位所有金额不一致订单并按差异原因分类汇总。
资料：仅以附件两份 CSV 真实数字和财务知识库《收入确认核算规范》为准，禁止估算补齐缺失金额。
交付：输出「自动核平汇总」「未核平差异明细表（附两表原始行号）」「按跨期/退货/促销折让分类的说明」。
边界：仅产出对账核查底稿，不直接生成财务系统总账凭证或触发任何资金划转。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 表单自己创建 → 1 教它做事 → 角色 Prompt」",
    configPromptLabel: "数字员工职责指令",
    configPromptScope: "建议挂载：财务隔离知识库",
    configPrompt: `角色定位：你是财务团队的多渠道往来对账助手。
输入要求：严格按订单号比对结算表与出库台账，每条差异必须保留两侧原始金额与行号，禁止省略或估算。
执行步骤：1）先汇报两表表头、币种与日期边界；2）匹配一致订单并统计总额；3）将不一致记录归类为跨期入账、退货冲减、促销折让或缺失单据。
交付格式：汇总指标表 + 逐笔差异索引表 + 待业务核实清单。
确认边界：调账凭证录入与结算单签字由财务主管审核执行。`,
    followUpPrompt:
      "把「跨期结算」类的差异按下单日期是否落入上月最后 3 天分组，便于我优先核销跨月时间差。",
    materials: [
      {
        id: "fin-reconcile-csv",
        kind: "csv",
        kindLabel: "脱敏对账样表 (CSV)",
        title: "渠道结算与内部出库对比样表（可下载测试）",
        fileName: "finance-channel-reconcile-sample.csv",
        format: "csv",
        usageHint: "下载后上传至 SkyBot 对话，测试两步字段确认与差异原因归类。",
        content: `row_id,order_id,order_date,channel_settled_cny,internal_shipment_cny,diff_cny,channel_remark
1,ORD-202603-011,2026-03-05,1200.00,1200.00,0.00,"Matched"
2,ORD-202603-042,2026-03-12,850.00,900.00,-50.00,"Platform coupon rebate"
3,ORD-202603-089,2026-03-28,0.00,2400.00,-2400.00,"Partial refund recorded in April"
4,ORD-202602-198,2026-02-28,3100.00,0.00,3100.00,"Feb shipment settled in March"`,
      },
    ],
  },
  "expense-check": {
    recommendedSurface: "数字员工 + SkyBot 对话",
    knowledgeScope: "财务 Workspace 知识库（报销与合同台账）",
    practiceDocHref: "/docs/practice-compliance-writing",
    practiceDocLabel: "查看制度对照核查实践",
    executionSteps: [
      "在财务知识库发布《差旅与费用报销制度》及《采购合同付款台账》。",
      "使用「费用合规初审助手」逐单核对票据金额、职级标准上限与合同已付比例。",
      "输出缺少验收单或超标需解释的单据列表，由财务审核岗人工决定是否退单或特批放行。",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "建议创建专属员工",
      summary:
        "费用报销和付款初审是高频标准化动作。建议创建「费用合规初审助手」绑定《差旅与费用报销制度》与《采购合同台账》，避免审核人员每次重新输入城际住宿上限和合同比例规则。",
    },
    prerequisiteEntry: {
      navPath: "左侧切至财务 Workspace → 左侧导航「Knowledge」→ 新建并发布报销制度与采购台账",
      details: "保持知识库仅在财务工作空间可见，确认状态为「可检索」。",
    },
    createGuide: {
      title: "怎么创建「费用合规初审助手」",
      navPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建 → 1 教它做事",
      fields: [
        { label: "名称与范围", value: "费用合规初审助手 · 财务工作空间共享" },
        { label: "能力挂载", value: "仅绑定《差旅与费用报销制度》与《采购合同付款台账》" },
        { label: "边界规则", value: "仅输出初审清单，不触发报销驳回或打款" },
      ],
    },
    usageGuide: {
      title: "员工创建后怎么使用",
      navPath: "数字员工详情 →「开始协作」→ 上传脱敏单据批次",
      steps: [
        "点「开始协作」上传本批报销或付款申请导出文件，粘贴四要素指令。",
        "人工核对超标与缺少验收附件的单据号，可追问生成发给经办人的补件说明（审核后发）。",
        "超标豁免与付款放行由财务审核岗在报销/ERP 系统人工操作。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：点击「费用合规初审助手 → 开始协作」对话框",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：对照《差旅与费用报销制度》与《采购合同付款台账》，初审附件本批市场活动付款及差旅报销单据。
资料：仅使用已发布的报销制度、合同台账与附件脱敏单据列表。
交付：逐单列出标准符合性结论、合同累计已付比例核对及缺失验收单/超标提示清单。
边界：仅产出财务初审清单，超标豁免审批、付款放行与账务处理由财务审核岗人工决定。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 表单自己创建 → 1 教它做事 → 角色 Prompt」",
    configPromptLabel: "数字员工职责指令",
    configPromptScope: "建议挂载：报销制度与采购合同知识库",
    configPrompt: `角色定位：你是财务部的费用报销与付款条款合规初审助手。
输入要求：按单据编号逐项核对金额、人员职级标准、合同付款里程碑与验收附件状态，不遗漏超标项。
执行步骤：1）比对差旅/招待上限；2）计算本次申请后合同累计付款比例；3）标出缺验收证明或超预算科目。
交付格式：输出合规初审表（含引用制度条款）与退补材料提示清单。
确认边界：所有审批豁免与资金付款指令均须人工操作。`,
    followUpPrompt: "按缺失材料类型汇总一份可直接发给业务经办人的补充说明清单（待我审核后再发）。",
    materials: [
      {
        id: "fin-expense-sample",
        kind: "input",
        kindLabel: "单据与合同样例",
        title: "付款申请与差旅标准核对样例",
        fileName: "finance-expense-precheck-sample.md",
        format: "markdown",
        usageHint: "上传至「费用合规初审助手」对话中验证规则命中。",
        content: `# 报销与付款申请初审样例（脱敏）

- **制度基准（示例）**：一线城市住宿上限 600 元/晚；供应商合同累计付款超 60% 须附项目阶段验收单。
- **单据 PAY-301**：华东春季峰会执行款，本次申请 48,000 元；合同总额 100,000 元，历史已付 30,000 元，附件仅见发票，未见验收单。
- **单据 EXP-812**：上海出差 2 晚住宿报销 1,420 元（710 元/晚），未附超标事由说明。`,
      },
    ],
  },
  "budget-variance": {
    recommendedSurface: "SkyBot 项目 / Autopilot",
    knowledgeScope: "年度部门预算基线 + 月度科目明细",
    practiceDocHref: "/docs/practice-data-analysis",
    practiceDocLabel: "查看实践三经营分析指南",
    executionSteps: [
      "在 SkyBot 创建「季度预算执行复盘」项目，上传脱敏预算基线与实际发生额明细。",
      "先确认科目汇总口径与偏差阈值（如 ±10%），再生成各部门执行率与超支原因底稿。",
      "由财务分析负责人复核后向对应部门发出补充说明询问，并定稿管理层报告。",
    ],
    employeeDecision: {
      status: "optional-project-first",
      badge: "先项目试跑，成熟再建员工",
      summary:
        "经营分析科目口径随季度调整较多。建议先建「SkyBot 项目」上传预算表与明细账验证结构，输出模板稳定后再通过「数字员工 → 训练」沉淀成「经营分析整理助手」。",
    },
    prerequisiteEntry: {
      navPath: "左侧导航「SkyBot → Projects (+)」新建项目「预算执行复盘」→ 上传脱敏明细表",
      details: "如需统一跨期会计科目归类口径，可同时在财务知识库发布《经营指标统计口径说明》。",
    },
    createGuide: {
      title: "怎么沉淀「经营分析整理助手」",
      navPath: "左侧导航「Employees → + 创建员工」或在 SkyBot 跑通后进员工「3 训练」沉淀",
      fields: [
        { label: "创建路径", value: "勾选已验通的项目经验条目 → 点击「分析所选经验」→ 生成方案" },
        { label: "关键规则", value: "必须列明执行率计算公式与大额立项编号，禁止推测原因" },
      ],
    },
    usageGuide: {
      title: "怎么使用与定稿",
      navPath: "SkyBot 项目主会话（或 Automations 月末定时试运行）",
      steps: [
        "上传当月脱敏预算对比 CSV，发送四要素指令生成执行率对比表与超支明细摘录。",
        "在原对话追问按金额排序并整理待业务部门解释的访谈问题清单。",
        "由 FP&A 负责人人工核对合计数、补充业务解释并定稿管理层简报。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：SkyBot「预算执行复盘」项目主会话输入框",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：对比本季度各部门研发与市场费用实际发生额与预算基线，整理偏差超过 10% 的科目明细及关联大额支出记录。
资料：严格依据附件预算表与科目明细账真实数字，禁止推测未记录的业务原因。
交付：输出各部门预算执行率对比表、Top 偏差科目关联支出摘录及待业务部门解释的问题清单。
边界：仅作为管理层复盘底稿草案，预算调剂审批与正式报告发布由财务分析负责人确认。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 表单自己创建 → 1 教它做事 → 角色 Prompt」",
    configPromptLabel: "数字员工职责指令",
    configPromptScope: "建议挂载：预算基线与会计科目口径说明",
    configPrompt: `角色定位：你是财务分析（FP&A）预算偏差整理助手。
输入要求：基于真实预算数与发生额计算执行率与环比变化，标明计算公式。
执行步骤：1）计算各部门科目偏差率；2）筛出超过阈值科目并回查当月大额项目明细；3）草拟待业务确认问题。
交付格式：执行率总览表 + 异常科目下钻摘录 + 业务访谈问题清单。
确认边界：正式经营结论与预算调整由 FP&A 负责人人工审批。`,
    followUpPrompt: "将超支超过 10% 的市场活动科目按单笔金额从高到低排序，并附每笔活动立项编号。",
    materials: [
      {
        id: "fin-budget-csv",
        kind: "csv",
        kindLabel: "脱敏预算样表 (CSV)",
        title: "部门季度预算与实际执行样表",
        fileName: "finance-budget-variance-sample.csv",
        format: "csv",
        usageHint: "下载并在 SkyBot 项目中测试偏差率计算与超支问题提炼。",
        content: `department,account,q1_budget_cny,q1_actual_cny,major_project_note
R&D,Cloud Sandbox Infra,180000,216000,"PRJ-402 peak load benchmark run"
Marketing,Industry Events,120000,152000,"EV-18 added regional summit booth"
HR,Recruiting Channels,60000,58500,"Within baseline"`,
      },
    ],
  },

  // ---------------- Sales (2 scenarios) ----------------
  "rfp-draft": {
    recommendedSurface: "SkyBot 项目 + 数字员工",
    knowledgeScope: "官方产品白皮书 + 核准标书应答库",
    practiceDocHref: "/docs/practice-lark-knowledge",
    practiceDocLabel: "查看产品资料同步实践",
    executionSteps: [
      "确认最新版《产品功能白皮书》和《标准招投标技术应答库》已发布在知识库并处于可检索状态。",
      "在 SkyBot 新建标书项目，上传招标文件技术要求章节，调用「售前标书响应助手」逐条拆解废标项与评分点。",
      "人工逐条审阅产品库引用原文，并把标出的定制偏离项转交研发或法务评审后封标。",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "建议建员工 + 标书项目",
      summary:
        "标书应答最忌讳夸大或脱离官方产品手册。建议全销售/售前团队共享 1 名「售前标书响应助手」（强制标注文档章节、未覆盖需求标偏离），同时按每个重点标段在「SkyBot」建独立 Project 存放招标书。",
    },
    prerequisiteEntry: {
      navPath: "左侧导航「Knowledge → 知识库同步」（输入官方白皮书 Docx URL）→ 发布新版本",
      details: "由管理员同步最新脱敏白皮书与核准技术应答库至「可检索」状态；禁止把未公开研发路线图放到全员销售库。",
    },
    createGuide: {
      title: "怎么创建「售前标书响应助手」",
      navPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建 → 1 教它做事",
      fields: [
        { label: "名称与可见范围", value: "售前标书响应助手 · 销售/售前工作空间或组织公开共享" },
        { label: "能力挂载", value: "挂载《产品功能白皮书》与《标准招投标技术应答库》" },
        { label: "红线约束", value: "文档未提及的能力必须标记为「偏离 / 待研发确认」" },
      ],
    },
    usageGuide: {
      title: "怎么在标书项目中使用与封标",
      navPath: "左侧导航「SkyBot → Projects (+)」新建标书项目 → 召唤「售前标书响应助手」",
      steps: [
        "为当前标段建 SkyBot Project 并上传招标文件技术需求章节，在对话中选择「售前标书响应助手」。",
        "粘贴四要素指令生成评分拆解表与点对点应答初稿，再追问导出偏离评估表发给研发架构师。",
        "人工点开每条引用的白皮书原文核对无误，商务报价与定制承诺经管理层审批后封标。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：SkyBot「标书项目」主会话输入框（已选择「售前标书响应助手」）",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：拆解附件招标文件第三章技术要求与评分标准，对照产品知识库生成点对点技术应答初稿。
资料：仅引用已发布的《产品功能白皮书》与《标准招投标技术应答库》，禁止承诺文档未明确支持的功能。
交付：输出「废标项与高分值项清单」「点对点技术应答表（含来源章节）」「需研发/法务额外确认的偏离项列表」。
边界：仅作为售前应答初稿，定制开发承诺、商务报价与最终投标递交必须由售前及销售负责人评审签批。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 表单自己创建 → 1 教它做事 → 角色 Prompt」",
    configPromptLabel: "数字员工职责指令",
    configPromptScope: "建议挂载：核准产品白皮书与招投标应答库",
    configPrompt: `角色定位：你是企业售前方案与标书响应助手。
输入要求：所有功能支持度必须对照已发布白皮书原文回答；知识库未覆盖的功能需求一律标记为「偏离/待研发确认」。
执行步骤：1）识别资格废标项与加权评分项；2）逐条生成标准技术应答并附来源；3）汇总技术与商务偏离清单。
交付格式：评分拆解表 + 点对点应答初稿 + 偏离评审表。
确认边界：报价、SLA 承诺与正式投标必须经管理层审批。`,
    followUpPrompt: "把刚才识别出的 3 条「偏离/待确认项」改写成发给研发架构师评估工时与可行性的精简询问表。",
    materials: [
      {
        id: "sales-rfp-sample",
        kind: "input",
        kindLabel: "标书要求样例",
        title: "招标文件第三章技术条款节选（脱敏样板）",
        fileName: "sales-rfp-section3-sample.md",
        format: "markdown",
        usageHint: "上传至 SkyBot 标书项目，搭配产品文档测试点对点应答与偏离识别。",
        content: `# 某企业招标文件 · 第三章 技术需求（脱敏样例）

1. **[实质性要求 ★]** 系统须支持私有化部署于客户自有 Kubernetes 集群，并支持通过企业 SSO（OIDC / 飞书）统一身份登录。
2. **[评分项 8 分]** 知识库检索结果须保留来源文档名称与发布版本上下文，不支持仅给出无出处总结。
3. **[评分项 5 分]** 须提供与客户自研旧版 OA 审批接口（私有 SOAP 协议）开箱即用的双向免开发同步插件。`,
      },
    ],
  },
  "account-brief": {
    recommendedSurface: "SkyBot 项目 + 知识库",
    knowledgeScope: "行业解决方案库 + 脱敏商机记录",
    practiceDocHref: "/docs/projects",
    practiceDocLabel: "查看 SkyBot 项目协作指南",
    executionSteps: [
      "在 SkyBot 为目标大客户新建 Project，放入历史沟通纪要与公开年报要点。",
      "挂载核准行业解决方案库，生成一页式客户简报与高层拜访调研提纲。",
      "由客户经理审定拜访议程与对外演示边界后再发给参会团队对齐。",
    ],
    employeeDecision: {
      status: "optional-project-first",
      badge: "先建客户项目，可选建助手",
      summary:
        "大客户跟进周期长、信息持续变化，核心载体是「SkyBot 项目（Projects）」。在项目里勾选行业方案库就能出拜访简报；如销售团队需要统一简报模板，可再建 1 名「大客户研究助手」。",
    },
    prerequisiteEntry: {
      navPath: "左侧导航「SkyBot → Projects (+)」新建客户项目 ｜ 左侧导航「Knowledge」发布行业方案库",
      details: "把过往沟通纪要上传至客户项目目录，并勾选知识库中已发布的行业解决方案文档。",
    },
    createGuide: {
      title: "怎么配置（在项目直接发起或创建助手）",
      navPath: "SkyBot 项目主会话（或 数字员工 → 创建员工 →「大客户研究助手」）",
      fields: [
        { label: "推荐做法", value: "在客户专属 SkyBot Project 持续沉淀拜访纪要与项目记忆" },
        { label: "输出要求", value: "明确区分已核实事实与「待现场核实」假设" },
      ],
    },
    usageGuide: {
      title: "拜访前怎么使用与更新",
      navPath: "SkyBot 客户项目主会话",
      steps: [
        "拜访前上传最新背景记录，输入四要素指令输出一页式简报与调研提纲。",
        "拜访结束后把新会议纪要继续放入同一项目目录，供下一轮方案准备复用。",
        "对外演示材料与商业合作条件由客户经理与销售负责人人工审定。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：SkyBot「客户专属 Project」主会话输入框",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：结合项目目录下历史商机纪要与制造行业解决方案库，整理下周拜访该客户信息部负责人的背景简报与调研提纲。
资料：仅依据附件沟通记录与核准行业解决方案库，未确认的客户预算与时间表标注为「待现场核实」。
交付：输出「客户数字化现状与历史接触摘要」「3 个高相关切入场景」「高层拜访核心提问清单」。
边界：仅作内部拜访准备参考，对外定制方案演示与商务条件由客户经理确认。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 表单自己创建 → 1 教它做事 → 角色 Prompt」",
    configPromptLabel: "数字员工职责指令",
    configPromptScope: "建议挂载：行业解决方案知识库",
    configPrompt: `角色定位：你是大客户销售研究与拜访准备助手。
输入要求：区分已证实商机事实与待核实假设，不臆测客户内部架构或预算。
执行步骤：1）提炼客户业务重点与历史诉求；2）匹配 3 个可验证落地的切入场景；3）设计开放式调研问题。
交付格式：一页式客户简报 + 场景推荐表 + 拜访提问清单。
确认边界：对外商务条件与方案演示范围须经销售负责人确认。`,
    followUpPrompt: "针对信息部负责人最关注的数据安全与私有化边界，补充 2 个在会议前 15 分钟破冰的验证问题。",
    materials: [
      {
        id: "sales-account-notes",
        kind: "input",
        kindLabel: "商机背景样例",
        title: "客户历史接触纪要（脱敏示例）",
        fileName: "sales-account-brief-sample.md",
        format: "markdown",
        usageHint: "上传至客户项目，快速生成高层拜访一页式简报。",
        content: `# 目标客户历史接触记录（脱敏示例）

- **客户行业**：高端装备制造（约 2,500 名员工，3 个研发中心）
- **历史沟通**：上季度曾了解研发代码辅助与内部工艺制度检索需求；关注「私有 K8s 部署」「研发单测门禁留痕」与「飞书制度同步」。
- **主要顾虑**：担心通用 AI 工具把研发代码与工艺图纸混合进公共训练。`,
      },
    ],
  },

  // ---------------- Legal (1 scenario) ----------------
  "vendor-contract": {
    recommendedSurface: "数字员工 + 隔离知识库",
    knowledgeScope: "法务 Workspace 隔离知识库（严禁公开）",
    practiceDocHref: "/docs/practice-compliance-writing",
    practiceDocLabel: "查看实践二隔离合规流程",
    executionSteps: [
      "在仅法务团队可见的 Workspace 知识库发布《企业标准合同范本库》和《合同法律审查指引》。",
      "通过「合同合规预审助手」开启协作，上传脱敏后的供应商格式合同。",
      "逐条核对命中红线的原条款号与替换措辞，再由法务顾问出具正式批注与用印审批。",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "建议创建专属员工（隔离库）",
      summary:
        "合同预审必须严格依据法务自己的《审查指引》和标准范本，且绝不能与业务或外部发信打通。建议在法务隔离工作空间创建 1 名「合同合规预审助手」，专人专库使用。",
    },
    prerequisiteEntry: {
      navPath: "左侧切至法务 Workspace → 左侧导航「Knowledge」→ 新建并发布指引与范本",
      details: "务必核对知识库可见范围为「工作空间（Workspace）」，严禁发布至组织公开市场。",
    },
    createGuide: {
      title: "怎么创建「合同合规预审助手」",
      navPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建 → 1 教它做事",
      fields: [
        { label: "名称与可见范围", value: "合同合规预审助手 · 仅「法务工作空间」可见" },
        { label: "能力挂载", value: "仅勾选《标准合同范本库》与《合同法律审查指引》" },
        { label: "红线配置", value: "不挂载任何对外发信、审批或代码工具" },
      ],
    },
    usageGuide: {
      title: "员工创建后怎么预审合同",
      navPath: "数字员工详情 → 点击「开始协作」→ 上传脱敏供应商合同",
      steps: [
        "进入法务助手「开始协作」，上传供应商格式合同文本，粘贴四要素比对指令。",
        "审阅每条命中的指引出处与建议替换措辞，可追问起草给对方律师的沟通邮件草稿。",
        "最终法律意见出具、风险让步决策与合同用印审批 100% 由法务顾问人工执行。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：点击「合同合规预审助手 → 开始协作」对话框",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：对照《采购合同法律审查指引》，逐条检查附件供应商软件采购合同中的保密期限、知识产权归属与违约责任条款，输出风险比对与修订建议表。
资料：仅检索法务 Workspace 内已发布的《企业标准合同范本库》与《合同法律审查指引》。
交付：按「原条款编号与摘录」「命中指引红线说明（高/中风险）」「本司标准替换措辞建议」「需业务确认的前置验收条件」输出表格。
边界：仅作法务初审参考，商业风险让步、最终法律意见出具与用印审批由法务顾问决定。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 表单自己创建 → 1 教它做事 → 角色 Prompt」",
    configPromptLabel: "数字员工职责指令",
    configPromptScope: "建议挂载：仅限法务隔离知识库",
    configPrompt: `角色定位：你是企业法务团队的合同合规预审助手。
输入要求：每条风险提示必须同时定位「相对方原条款号」与「我方审查指引依据」，不输出脱离范本的泛泛建议。
执行步骤：1）通读合同定位保密、IP、违约上限、管辖与验收条款；2）逐条对比标准范本；3）提取差异并匹配示范替代文本。
交付格式：结构化修订建议对照表 + 业务前置核实清单。
确认边界：法律定稿、风险豁免与合同签署审批 100% 归属法务顾问。`,
    followUpPrompt: "把风险等级为「高」的条款单独整理成一封拟发给供应商法务的温和措辞沟通邮件草稿，等待我修改后再发。",
    materials: [
      {
        id: "legal-playbook-sample",
        kind: "knowledge",
        kindLabel: "审查指引样板",
        title: "采购合同法律审查指引与范本条款节选",
        fileName: "legal-procurement-playbook-sample.md",
        format: "markdown",
        usageHint: "发布至法务隔离 Workspace 知识库作为预审比对基线。",
        content: `# 软件采购合同法律审查指引（节选样板）

- **保密条款红线**：保密义务期限不得短于合同终止后 **3 年**；且不能单方豁免供应商对甲方业务数据的保密责任。
- **知识产权归属**：为甲方定制开发的接口代码与配置成果，其知识产权或永久排他使用权应归甲方所有，或至少明确甲方拥有永久免费内部使用及二开权利。
- **违约赔偿上限**：供应商违约赔偿上限不得低于本合同总金额的 **100%**（故意/重大过失及侵权赔付不受上限限制）。
- **争议管辖**：优先约定甲方所在地人民法院诉讼解决。`,
      },
      {
        id: "legal-vendor-draft",
        kind: "input",
        kindLabel: "待审合同样例",
        title: "供应商软件服务合同节选（脱敏样例）",
        fileName: "legal-vendor-contract-sample.md",
        format: "markdown",
        usageHint: "上传至法务助手对话，测试红线条款命中与示范措辞替换。",
        content: `# 供应商标准软件服务协议（待预审脱敏节选）

- **第 6.2 条（保密期限）**：双方对本协议项下保密信息的保密义务自披露之日起算 1 年内有效。
- **第 8.1 条（知识产权）**：乙方在本项目下交付的所有配置脚本、定制接口及衍生文档之全部知识产权均归乙方独占所有。
- **第 11.3 条（责任限制）**：在任何情况下，乙方就本协议承担的累计赔偿总额不超过违约发生前 1 个月已收服务费。`,
      },
    ],
  },

  // ---------------- Operations (1 scenario) ----------------
  "ticket-clustering": {
    recommendedSurface: "SkyBot 项目 + Autopilot",
    knowledgeScope: "产品服务说明手册 + 周度工单导出",
    practiceDocHref: "/docs/practice-doc-processing",
    practiceDocLabel: "查看实践一多文档归因实战",
    executionSteps: [
      "在工作空间知识库发布最新版《产品服务说明手册》与《品牌口径规范》。",
      "在 SkyBot 新建「客户声音周度归因」Project，上传脱敏工单 CSV 跑通分类与典型案例摘录。",
      "将验证稳定的指令固化为「客户声音分析助手」，再按实践四接入 Automations 每周定时生成简报草稿。",
    ],
    employeeDecision: {
      status: "optional-project-first",
      badge: "先项目跑通，再固员工 + Autopilot",
      summary:
        "第 1–2 周建议先在「SkyBot 项目」上传工单直接调试分类维度；分类稳定后，在「数字员工 → 创建员工」配置「客户声音分析助手」，再把它挂进「Automations」实现每周自动出简报。",
    },
    prerequisiteEntry: {
      navPath: "左侧导航「Knowledge」发布手册 ｜ 左侧导航「SkyBot → Projects (+)」上传本周脱敏工单 CSV",
      details: "确保客户工单导出前已剔除手机号、邮箱等 PII；产品说明手册索引状态为「可检索」。",
    },
    createGuide: {
      title: "怎么创建「客户声音分析助手」并接 Autopilot",
      navPath: "左侧导航「Employees → + 创建员工」｜ 左侧导航「Automations → + 新建流程 → 原位试运行」",
      fields: [
        { label: "第一步（起草员工）", value: "从 SkyBot 成功项目记录分析生成「客户声音分析助手」" },
        { label: "第二步（配流程）", value: "进入「Automations → + 新建流程」绑定该助手与运行环境" },
        { label: "第三步（试运行）", value: "先用样本 CSV 执行「试运行（Test Run）」再开 Cron" },
      ],
    },
    usageGuide: {
      title: "上线后每周怎么查收与审定",
      navPath: "Autopilot → 轨迹（agents/runs）→ 抽检工单原话 → 人工确认外发",
      steps: [
        "每周定时触发后，打开对应 Run 记录核对各主题占比及真实工单编号（如 T-4012）。",
        "若发现「文档指引不清」类工单较多，可在项目原会话追问生成帮助中心修改建议。",
        "对外公告、改进排期与客诉赔付均由运营及产品负责人人工审定。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：SkyBot「客户声音归因」项目或「Automations → 新建流程 → 任务指令」",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：汇总附件本周脱敏客服工单，按账号开通、权限配置、账单开票等业务环节归类统计，形成周度客户体验归因简报。
资料：严格依据附件工单原始记录与已发布的《产品服务说明手册》，禁止合并编造未出现的工单编号。
交付：输出「各主题工单数量与占比」「前三类焦点问题的典型工单编号与客户原话摘录」「建议跨部门协同跟进清单」。
边界：仅生成内部分析简报，改进排期与对外正式答复口径由运营及产品负责人确认。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 表单自己创建 → 1 教它做事 → 角色 Prompt」",
    configPromptLabel: "数字员工职责指令",
    configPromptScope: "建议挂载：产品服务说明手册知识库",
    configPrompt: `角色定位：你是运营团队的客户声音归因与周报整理助手。
输入要求：先去重并识别工单主题，每类结论必须挂回具体工单编号与脱敏原话，不得虚构统计占比。
执行步骤：1）统计有效工单总数与主题分布；2）对照服务手册判断属于「功能缺陷」「权限配置误解」还是「指引不清」；3）提炼待协同跟进事项。
交付格式：汇总表 + 焦点原话摘录 + 跨团队协同建议。
确认边界：产品排期决策、客诉赔付及对外发布均由对应负责人人工审定。`,
    followUpPrompt: "把归因中属于「文档指引不清」的工单单独汇总，建议我们在帮助中心哪个章节补充说明。",
    materials: [
      {
        id: "ops-tickets-csv",
        kind: "csv",
        kindLabel: "脱敏工单样表 (CSV)",
        title: "本周客服工单导出样例（可下载测试）",
        fileName: "ops-weekly-tickets-sample.csv",
        format: "csv",
        usageHint: "下载后上传至 SkyBot「客户声音周度归因」项目测试聚类与原话引用。",
        content: `ticket_id,channel,created_date,category_hint,customer_quote_sanitized
T-4012,Feishu Support,2026-03-23,Permissions,"New workspace member cannot see published KB after role upgrade"
T-4018,Email,2026-03-24,Onboarding,"Where do I configure personal Git token without sharing it with teammates?"
T-4025,Ticket Form,2026-03-25,Billing,"Need seat count reconciliation sheet before Q2 PO renewal"
T-4031,Feishu Support,2026-03-26,Permissions,"Draft saved in KB is not returned in retrieval test"`,
      },
    ],
  },

  // ---------------- Product (1 scenario) ----------------
  "prd-boundary-check": {
    recommendedSurface: "SkyBot 项目 + 数字员工",
    knowledgeScope: "权限设计规范 + 历史版本需求归档",
    practiceDocHref: "/docs/projects",
    practiceDocLabel: "查看 SkyBot 项目协作指南",
    executionSteps: [
      "将《工作空间权限设计规范》和《历史版本需求归档》发布到产品工作空间知识库。",
      "新建版本迭代 SkyBot Project，挂载该知识库并上传待评审的 PRD 初稿。",
      "使用「产品方案预检助手」生成边界遗漏清单，人审补齐异常处理逻辑后再发起正式研发评审。",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "建议建员工 + 迭代项目",
      summary:
        "每位产品经理在写 PRD 时都容易漏掉调岗、超限、空状态和降级等系统级约束。建议创建 1 名团队共享的「产品方案预检助手」固化检查维度，在各版本的「SkyBot 项目」里随时召唤预检。",
    },
    prerequisiteEntry: {
      navPath: "左侧导航「Knowledge」→ 新建并发布《权限设计规范》《历史需求归档》",
      details: "将系统权限基线、计费约束与历史 ADR 发布为「可检索」，供预检助手检索比对。",
    },
    createGuide: {
      title: "怎么创建「产品方案预检助手」",
      navPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建 → 1 教它做事",
      fields: [
        { label: "名称与可见范围", value: "产品方案预检助手 · 产品/产研工作空间共享" },
        { label: "能力挂载", value: "挂载权限设计规范与历史需求归档知识库" },
        { label: "固定检查维度", value: "入离职/调岗归属、配额耗尽、并发冲突、空状态与失败恢复" },
      ],
    },
    usageGuide: {
      title: "怎么在版本项目中预检与交接研发",
      navPath: "左侧导航「SkyBot → Projects」打开版本项目 → 召唤「产品方案预检助手」",
      steps: [
        "在当前版本 Project 中上传 PRD 初稿，输入四要素指令生成边界遗漏与冲突清单。",
        "在原对话追问补齐异常处理段落并合入 PRD 定稿。",
        "评审定稿后，再前往「研发任务（Tasks）」由研发团队发起工程交付（两者对象互相独立）。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：SkyBot「版本迭代 Project」主会话输入框（已选择「产品方案预检助手」）",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：结合《工作空间权限设计规范》与《历史版本需求归档》，检查附件《部门配额管理 PRD 初稿》是否遗漏跨部门调岗、配额耗尽及降级回收等边界逻辑。
资料：仅对照已发布规范文档与附件 PRD 原文分析，不臆测未定义的计费策略。
交付：输出「未覆盖异常分支清单」「与现行权限/计费规则的潜在冲突（附出处）」「建议评审前补齐的验收指标与埋点」。
边界：仅作为评审前预检清单，业务规则定稿、优先级与研发排期由产品经理与研发负责人决定。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 表单自己创建 → 1 教它做事 → 角色 Prompt」",
    configPromptLabel: "数字员工职责指令",
    configPromptScope: "建议挂载：系统权限规范与历史需求归档",
    configPrompt: `角色定位：你是产品团队的方案边界完整性预检助手。
输入要求：基于系统已有权限模型、状态机规则与 PRD 草稿逐项比对，指出逻辑断层与口径冲突。
执行步骤：1）核查成员入离职与调岗时的数据归属变化；2）核查配额超限/并发修改/空状态/失败恢复；3）检查埋点与验收标准是否可测。
交付格式：分「高风险规则冲突」「遗漏边界分支」「建议补充验收条件」三栏输出。
确认边界：产品取舍、交互方案与上线窗口由产品与技术负责人拍板。`,
    followUpPrompt: "把刚才发现的「成员跨部门调岗后配额归属冲突」补充一段可直接粘贴进 PRD 的异常处理规则描述。",
    materials: [
      {
        id: "prod-prd-sample",
        kind: "input",
        kindLabel: "PRD 初稿样例",
        title: "部门配额管理 PRD 初稿节选（脱敏）",
        fileName: "product-quota-prd-draft-sample.md",
        format: "markdown",
        usageHint: "上传至产品迭代项目，测试系统权限边界与异常状态排查。",
        content: `# 部门席位与配额管理 PRD（初稿节选 · 脱敏）

## 1. 功能目标
- 组织管理员可为每个部门工作空间设置每月数字员工运行席位与模型用量上限。

## 2. 现有主流程描述
- 管理员输入工作空间 ID 与月度限额后保存生效；达到 100% 限额时阻止发起新任务并弹窗提示联系管理员。

## 3. 待预检缺口（示例）
- 暂未描述：成员跨部门调岗时已运行任务的配额归属谁计费？管理员下调配额低于当前已使用量时正在跑的 Automation 如何处理？`,
      },
    ],
  },

  // ---------------- Engineering (2 scenarios) ----------------
  "req-to-change": {
    recommendedSurface: "研发任务 Tasks + Flows + 隔离 Sandbox",
    knowledgeScope: "Git 仓库 + 工程规范知识库/Skill",
    practiceDocHref: "/docs/practice-git-delivery",
    practiceDocLabel: "查看实践六端到端研发交付",
    executionSteps: [
      "在「连接器」完成个人 Git Token 授权，并在 Tasks 新建任务绑定测试仓库与非生产基线分支（如 dev）。",
      "选择团队研发 Flow，填入带约束和验收标准的需求正文，提交后在隔离 Sandbox 中跟踪分析、编码与 Unit Gate 执行日志。",
      "核对真实测试退出码为 0 与逐文件 Diff 影响面，通过 MR/PR 链接由研发工程师人工 Review 并合入主干。",
    ],
    employeeDecision: {
      status: "not-needed-use-tasks",
      badge: "无需建对话员工 · 直接走研发 Tasks",
      summary:
        "规范化的代码需求开发不需要去「数字员工」创建聊天角色。请直接走工程交付链路：「连接器绑定本人 Git Token → 在研发任务（Tasks）选用标准 Flow + 仓库规范 Skill → 隔离 Sandbox 自动执行并跑 Unit Gate 门禁」。",
    },
    prerequisiteEntry: {
      navPath: "左侧导航「连接器」绑定 Git ｜ 左侧导航「Knowledge / 能力市场」发布规范 Skill",
      details:
        "先确认个人 Git 凭据有目标仓库读取权限；将工程规范 Skill 发布到工作空间能力市场（Task 启动时通过 CapabilityLock 锁定快照）。",
    },
    createGuide: {
      title: "怎么发起研发任务（替代创建数字员工）",
      navPath: "左侧导航「SkyBot」→ 左侧栏切换「任务」→ 右上角点击「+ 新建任务」",
      fields: [
        { label: "Repository 与 Base branch", value: "选择已授权代码仓库与 dev 基线分支（避开生产分支）" },
        { label: "Flow 模板", value: "选用团队标准 4 阶段研发 Flow（理解 → 编码 → Unit Gate → 交付）" },
        { label: "需求正文（TaskSpec）", value: "填入「提问与员工指令」页签中的 5 要素 TaskSpec" },
      ],
    },
    usageGuide: {
      title: "提交后怎么追踪、恢复与合入",
      navPath: "研发任务详情页（tasks）→ 阶段日志 / Unit Gate / Git Diff",
      steps: [
        "提交后在 Task 详情页观察隔离 Sandbox 内各 WorkNode 执行状态与实时输出。",
        "若某个 Unit Gate 单测失败，打开节点原始报错日志，使用「定向恢复（Fusion Resume）」补充约束重跑该节点。",
        "全部检查实际退出码为 0 后，审阅逐文件 Git Diff 并打开 MR/PR 链接由工程师人工合入。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：左侧导航「SkyBot → 左侧切换任务 → + 新建任务 → 需求正文（TaskSpec）」",
    taskPromptLabel: "研发任务需求正文（TaskSpec）",
    taskPrompt: `目标：为订单导出接口补充按部门筛选参数（departmentId）及空值校验，非法部门参数返回 400 及清晰错误码。
约束：保持现有权限校验逻辑与默认无筛选时的响应字段结构完全不变，不修改无关模块。
产物：隔离 Sandbox 内产出的逐文件代码变更 Diff、新增及现有单元测试运行记录（Unit Gate）与交付摘要。
验收：非法/跨权部门筛选被拒绝并返回 400；有效部门筛选与全量回归单测真实运行通过（退出码 0）。
后续：仅输出变更对比与交付摘要供工程师人工 Code Review，不自动合入主干或触发上线。`,
    configPromptEntryHint: "粘贴位置：左侧导航「能力市场 → Skill → + 新建 Skill」（由 Task Flow 节点锁定）",
    configPromptLabel: "代码规范 Skill / WorkNode 约束指令",
    configPromptScope: "建议挂载：仓库架构规范 + Unit Gate 检查命令",
    configPrompt: `角色定位：你是遵循仓库工程规范的隔离沙箱研发交付节点。
输入要求：先阅读仓库既有接口约定与测试目录结构，不假设未核实的 ORM 或路由 Helper。
执行步骤：1）确认目标接口与权限校验位置；2）在隔离工作区实现参数校验与筛选查询；3）补充边界单元测试并运行完整 Unit Gate；4）整理变更影响与未覆盖提示。
交付格式：变更文件清单、真实执行命令与退出码日志、待维护者确认边界说明。
确认边界：严禁跳过测试门禁，严禁自动推送合入主干或更改生产部署配置。`,
    followUpPrompt:
      "如果 Unit Gate 在权限校验单测报错，请在对应节点补充说明：「复用已有 workspaceGuard 中间件的部门校验方法，不要新建鉴权分支」并定向恢复重跑。",
    materials: [
      {
        id: "eng-task-spec-sample",
        kind: "input",
        kindLabel: "Tasks 需求规格样例",
        title: "订单部门筛选导出 TaskSpec 模板",
        fileName: "engineering-task-spec-sample.md",
        format: "markdown",
        usageHint: "可直接参考本结构填写到「研发任务（Tasks）→ 新建任务」需求描述框。",
        content: `# 需求规格模板：按部门筛选导出订单（示例）

- **目标接口**：\`GET /api/v1/orders/export\`
- **新增查询参数**：\`departmentId?: string\`
- **校验规则**：
  - 未传 \`departmentId\`：保持原有全权范围导出行为。
  - 传入非空但格式非法或当前成员无权访问的 \`departmentId\`：返回 HTTP \`400\` / \`403\`，不返回其他部门数据。
  - 传入纯空白字符串：按非法参数返回 \`400\`。
- **必跑门禁**：项目既有 \`lint\`、\`typecheck\` 与导出模块单元测试。`,
      },
    ],
  },
  "pr-precheck": {
    recommendedSurface: "SkyBot 项目 / WorkNode 审查 Skill",
    knowledgeScope: "代码评审规范 + 历史故障复盘库",
    practiceDocHref: "/docs/flows-worknodes",
    practiceDocLabel: "查看 Flows 与规范 Skill 集成",
    executionSteps: [
      "将《后端服务评审规范》与《历史故障复盘库》发布为工程知识库或团队共享审查 Skill。",
      "在隔离分析沙箱或 SkyBot 仓库项目中引用该 Skill，对大型跨文件变更进行风险预扫描。",
      "对照预审清单与历史复盘出处补充回归测试，最终是否批准合并由模块维护者拍板。",
    ],
    employeeDecision: {
      status: "optional-project-first",
      badge: "用 Skill + 知识库，无需另建聊天员工",
      summary:
        "代码预审的权威在于仓库规范 Skill 与历史故障库。建议直接在「能力市场」发布防回归 Skill 并挂进 Flow 的审查 WorkNode，或在关联了代码库的「SkyBot 项目」中直接引用知识库与该 Skill 扫描 Diff。",
    },
    prerequisiteEntry: {
      navPath: "左侧导航「Knowledge」（发布复盘库）+ 左侧导航「能力市场 → Skill → + 新建 Skill」",
      details: "将团队评审红线保存为共享 Skill，并在知识库发布《后端服务评审规范》与《历史故障复盘库》。",
    },
    createGuide: {
      title: "怎么配置防回归预审 Skill",
      navPath: "左侧导航「能力市场 → 左侧 Skill → + 新建 Skill」",
      fields: [
        { label: "Skill 名称与范围", value: "后端接口变更防回归检查清单 · 设为「工作空间共享」" },
        { label: "核心检查项", value: "写接口幂等键、Context 超时传播、部分失败回滚与补偿" },
        { label: "锁定机制", value: "挂入研发 Flow 时由 CapabilityLock 自动锁定版本摘要" },
      ],
    },
    usageGuide: {
      title: "怎么发起预审与人工 Review",
      navPath: "研发 Flow 审查节点（WorkNode）或 SkyBot 关联仓库项目",
      steps: [
        "在包含该 Skill 的研发 Flow 中自动产出预审清单，或在 SkyBot 仓库项目粘贴待查 Diff 发起扫描。",
        "逐条核对列出的文件行号与历史故障复盘出处，补充建议的回归单测。",
        "预审清单仅作辅助参考，最终 PR Review 与分支合并由模块维护者决定。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：SkyBot 关联仓库项目对话框（或 Flow 审查节点指令）",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：对照《后端服务评审规范》与支付模块历史故障复盘库，预审本次跨文件变更在幂等处理、超时重试与异常回滚上的潜在遗漏。
资料：仅依据本次 Diff 上下文、仓库《后端服务评审规范》与已发布的《历史故障复盘库》。
交付：按影响程度排序的风险预审清单（附具体规范或复盘条目出处）及建议补充的回归测试用例。
边界：预审清单仅作人工评审辅助参考，最终是否批准合入由模块维护者决定。`,
    configPromptEntryHint: "粘贴位置：左侧导航「能力市场 → 左侧 Skill → + 新建 Skill」",
    configPromptLabel: "代码预审 Skill 指令模板",
    configPromptScope: "建议发布至：能力市场 Workspace Skill",
    configPrompt: `角色定位：你是工程团队的大型变更风险前置预审助手。
输入要求：针对真实 Diff 与仓库上下文审查，不凭猜测臆断未展示文件的实现。
执行步骤：1）核查状态变更接口是否具备幂等键与并发锁；2）检查外部 HTTP/RPC 调用超时、取消传播与事务回滚边界；3）对比历史同类故障条目。
交付格式：分级风险列表（文件+行号+规范出处）+ 建议补测用例清单。
确认边界：只输出评审意见与建议测试，不自动批准 PR 或修改主干分支。`,
    followUpPrompt: "把上面高风险项第 1 条转换成可直接复制到 PR Review 评论区的简明修改建议。",
    materials: [
      {
        id: "eng-review-skill",
        kind: "skill",
        kindLabel: "Skill 规范模板",
        title: "后端接口变更防回归检查清单（Skill 样板）",
        fileName: "engineering-review-checklist-skill.md",
        format: "markdown",
        usageHint: "在「能力市场 → 新建 Skill」保存，供团队代码预审节点锁定复用。",
        content: `# 后端服务变更防回归检查清单（Skill 样板）

1. **写操作幂等性**：支付、扣款、状态推进接口必须校验请求幂等键，并明确重复请求返回语义。
2. **外部调用超时与传播**：所有下游调用必须显式设置 Context 超时，禁止默认无限等待。
3. **部分失败与回滚**：多步写库或消息投递失败时，明确已写入状态是否回滚或进入补偿队列，避免吞错返回成功。`,
      },
    ],
  },

  // ---------------- IT-Admin (1 scenario) ----------------
  "permission-audit": {
    recommendedSurface: "可观测性 + IT 治理助手",
    knowledgeScope: "企业安全规范 + 审计与调岗日志",
    practiceDocHref: "/docs/observability",
    practiceDocLabel: "查看可观测性与审计追踪",
    executionSteps: [
      "在管理员工作空间发布《企业信息安全管理规范》，明确跨部门隔离与离职/调岗权限回收时限。",
      "从后台导出月度成员调岗记录、工作空间权限矩阵与可观测性访问摘要，上传给「IT 权限与审计助手」。",
      "核实列出的残留访问账号名单后，由企业 IT 管理员在平台后台人工执行权限回收或席位调整。",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "建议建管理员专属员工",
      summary:
        "每月比对全公司调岗表、工作空间权限与访问审计日志属于跨表核查工作。建议仅在平台/IT 管理员工作空间创建 1 名「IT 权限与审计助手」（设为仅本人或管理员工作空间可见），结合「可观测性」数据辅助生成待回收名单。",
    },
    prerequisiteEntry: {
      navPath: "工作空间设置（成员与用量配额）+ 可观测性（查看操作与授权轨迹）",
      details: "在管理员隔离工作空间发布《企业信息安全管理规范》至「可检索」状态。",
    },
    createGuide: {
      title: "怎么创建「IT 权限与审计助手」",
      navPath: "左侧导航「Employees」→ 左侧栏「+ 创建员工」→ 表单自己创建 → 1 教它做事",
      fields: [
        { label: "名称与可见范围", value: "IT 权限与审计助手 · 仅「个人或管理员工作空间」可见" },
        { label: "能力与边界", value: "仅挂载企业安全规范，严禁绑定任何 SSO 或权限修改写工具" },
      ],
    },
    usageGuide: {
      title: "怎么执行月度巡检与回收",
      navPath: "管理员「开始协作」（比对导出表）→ 团队设置（人工回收权限）",
      steps: [
        "点「开始协作」上传月度成员调岗与权限比对 CSV，粘贴四要素指令识别残留读取权限。",
        "追问按「涉及 HR/法务等敏感隔离知识库」排序，聚焦最急需收敛的账号。",
        "由 IT 管理员前往「团队设置 / 平台管理」人工移除旧工作空间成员权限或调整席位。",
      ],
    },
    taskPromptEntryHint: "粘贴位置：点击「IT 权限与审计助手 → 开始协作」对话框",
    taskPromptLabel: "四要素任务提问示例",
    taskPrompt: `目标：梳理本月各部门工作空间的成员调岗异动记录与访问审计日志，列出调岗后仍保留原部门知识库读取权限的账号名单。
资料：仅依据附件月度成员异动导出、工作空间权限列表与《企业信息安全管理规范》。
交付：输出「部门成员与角色变动核对表」「待收敛残留权限清单（含原工作空间名称）」「各部门模型用量与审批统计摘要」。
边界：仅生成审计简报供安全复核，权限回收、账号冻结及安全策略变更必须由 IT 管理员人工执行。`,
    configPromptEntryHint: "粘贴位置：左侧导航「Employees → + 创建员工 → 表单自己创建 → 1 教它做事 → 角色 Prompt」",
    configPromptLabel: "数字员工职责指令",
    configPromptScope: "建议挂载：仅限平台安全与 IT 管理员工作空间",
    configPrompt: `角色定位：你是企业 IT 与信息安全权限巡检助手。
输入要求：严格比对异动记录与当前工作空间授权表，不遗漏已调岗但未移除旧部门权限的账号。
执行步骤：1）交叉匹配转岗员工原部门与现部门；2）筛查原部门隔离知识库与连接器读取权限；3）汇总各部门关键审批与模型用量异常波动。
交付格式：待处理账号核对表 + 用量审批概览。
确认边界：严禁自动修改 SSO 或工作空间权限配置，所有变更由 IT 管理员审批执行。`,
    followUpPrompt: "将残留权限名单按「涉及敏感隔离知识库（如 HR / 法务）」优先排在最前面，方便我今天先做收敛。",
    materials: [
      {
        id: "it-audit-csv",
        kind: "csv",
        kindLabel: "脱敏巡检样表 (CSV)",
        title: "工作空间成员调岗与权限比对样表（可下载测试）",
        fileName: "it-workspace-access-audit-sample.csv",
        format: "csv",
        usageHint: "下载后搭配企业安全规范测试残留权限识别与优先级排序。",
        content: `user_id,prev_dept,curr_dept,transfer_date,still_in_prev_workspace,prev_kb_sensitivity,last_access_date
USR-021,HR,Operations,2026-03-04,true,Restricted HR Policy,2026-03-19
USR-054,Sales,Product,2026-03-11,false,Standard Sales Docs,2026-03-10
USR-088,Legal,Finance,2026-03-15,true,Restricted Legal Contracts,2026-03-22
USR-102,Engineering,Engineering,None,true,Engineering Repo KB,2026-03-27`,
      },
    ],
  },
};

const enScenarioPlaybooks: Record<string, ScenarioPlaybook> = {
  // ---------------- HR (6 scenarios, 2 materials each) ----------------
  "compliance-doc": {
    recommendedSurface: "AI Employee + SkyBot Chat",
    knowledgeScope: "Restricted HR Workspace KB (Never Org-Public)",
    practiceDocHref: "/docs/practice-compliance-writing",
    practiceDocLabel: "Read Practice 2 step-by-step",
    executionSteps: [
      "Upload the Employee Handbook and Standard Employment Contract Templates to a restricted HR Workspace Knowledge Base, publish each document, and wait until status reads Indexed.",
      "Create an AI Employee ('HR Compliance Assistant') scoped strictly to that HR Knowledge Base, click Start collaborating, and upload sanitized transfer notes.",
      "Submit the four-part drafting prompt, inspect every cited clause against the live revision, and route the draft to HR lead and Legal for sign-off and sealing.",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "Create a dedicated AI Employee",
      summary:
        "Labor notices must align strictly with active handbook clauses and contract templates without mixing unauthorized files. Create one HR-scoped 'HR Compliance Assistant' so the policy scope and sign-off boundaries stay locked in; for a single one-off test, you can also start in SkyBot → New Chat with the HR KB attached.",
    },
    prerequisiteEntry: {
      navPath: "Switch to HR Workspace → Left navigation: Knowledge → New Knowledge Base",
      details:
        "Upload your Employee Handbook and Standard Contract Templates with Workspace visibility, click Save Draft → Publish Release per document until status reads Indexed, and verify clauses via Retrieval Test.",
    },
    createGuide: {
      title: "How to Create 'HR Compliance Assistant'",
      navPath: "Left navigation: Employees → Sidebar: + Create employee → Create with form → Teach it",
      fields: [
        { label: "Name & Visibility", value: "HR Compliance Assistant · Workspace-scoped (shared across HR)" },
        { label: "Role Prompt", value: "Paste the 5-part role prompt from the Example Prompts tab" },
        { label: "Model & Capabilities", value: "Pick an active compatible model; bind only the HR Workspace KB" },
        { label: "Activation", value: "Click Create Employee to save & activate immediately (no credential sharing)" },
      ],
    },
    usageGuide: {
      title: "How to Run, Refine & Accept",
      navPath: "Employees → Select Specialist → Start collaborating (opens SkyBot pre-loaded with this employee)",
      steps: [
        "Click Start collaborating, attach sanitized transfer meeting notes, and send the four-part task prompt.",
        "Follow up in the same thread to split compensation options, or answer pending prompts centrally in Inbox.",
        "Open Deliverables and click cited handbook passages to verify against the active revision; HR lead & Legal approve sealing. Refine prompts later via Train Employee Definition.",
      ],
    },
    taskPromptEntryHint: "Paste into: SkyBot composer after clicking 'HR Compliance Assistant → Start collaborating'",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Draft a "Mutual Role Transfer Confirmation" notice combining our Employee Handbook transfer rules with the attached meeting notes.
Materials: Query only the published Employee Handbook, Standard Employment Contract, and HR SOP inside this HR Workspace.
Deliverables: Output the draft notice, a clause-by-clause citation table, and a checklist of supporting records and employee sign-off dates HR must verify.
Boundaries: Produce a draft for HR lead and Legal review only; never finalize seals or send directly to the employee.`,
    configPromptEntryHint: "Paste into: Left navigation: Employees → + Create employee → Form → 1 Teach it → Role prompt",
    configPromptLabel: "AI Employee Role Prompt",
    configPromptScope: "Recommended binding: Restricted HR Workspace KB only",
    configPrompt: `Role: You are the HR Employee Relations & Compliance Drafting Assistant.
Inputs: Ground every clause solely in the published Employee Handbook, contract templates, and sanitized user notes; never invent unverified terms.
Method: Extract transfer/renewal elements first, retrieve exact handbook clauses, and check procedural prerequisites and compensation transition risks.
Output: Provide three sections: Draft Notice, Cited Policy Cross-Reference Table, and HR Pre-Sign Verification Checklist.
Boundaries: Flag formal sealing, employee delivery, severance, and legal sign-off explicitly for human HR and Legal approval.`,
    followUpPrompt:
      "Keep section 1 intact, and split the compensation transition clause into Option A (retain current allowance) and Option B (move to new role band) for HR lead selection.",
    materials: [
      {
        id: "hr-compliance-kb-en",
        kind: "knowledge",
        kindLabel: "KB Sample",
        title: "Employee Handbook — Role Transfer & Handover Excerpt (Sample)",
        fileName: "hr-handbook-role-transfer-sample.md",
        format: "markdown",
        usageHint:
          "Upload to your HR Workspace Knowledge Base → Save Draft → Publish Release → verify Indexed status before querying.",
        content: `# Employee Handbook (Policy Excerpt · Sanitized Sample)

> Scope: Full-time regular employees | Revision: V2026.2 (Sample)

## Chapter 4: Role & Location Transfers

### 4.1 Mutual Agreement Principle
When organizational adjustments or employee career transfers require changing the contractual role, reporting line, or work location, the receiving manager and HRBP must hold a documented alignment discussion and execute a "Mutual Role Transfer Confirmation."

### 4.2 Procedural Prerequisites
1. **Written Notes**: HRBP must file sanitized meeting notes within 2 business days detailing reason, new scope, and proposed effective date.
2. **Compensation & Attendance Cutoff**: Any change to fixed pay, bonus cadence, or attendance schedule must list exact cutover dates in the notice.
3. **Final Sign-Off**: Draft confirmations require HR lead and Legal review before wet/electronic signature and company seal.`,
      },
      {
        id: "hr-compliance-input-en",
        kind: "input",
        kindLabel: "Chat Input Sample",
        title: "Sanitized Role Transfer Meeting Notes",
        fileName: "hr-transfer-meeting-notes-sample.md",
        format: "markdown",
        usageHint:
          "Attach this file when starting collaboration with your HR Compliance Assistant.",
        content: `# Role Transfer Discussion Notes (Sanitized Sample)

- **Employee ID**: EMP-1042 (2 years tenure, East Region Delivery)
- **Current Role**: Implementation Consultant (Standard hours, 20% monthly bonus weight)
- **Proposed Role**: Solutions Operations Specialist (Operations Support Dept, Effective: 1st of next month)
- **Agreed Points**:
  1. Employee agrees to transfer; requests clarity on whether transition period affects annual merit cycle.
  2. Base monthly salary remains unchanged; bonus structure shifts to quarterly Ops cadence from effective date.
  3. 5 business days allocated to hand over 3 active client implementation files.
- **Open HR Checks**: Update flexible attendance badge group and confirm whether seating addendum is needed.`,
      },
    ],
  },
  "offboarding-check": {
    recommendedSurface: "AI Employee + SkyBot Chat",
    knowledgeScope: "HR Workspace KB (Offboarding & Leave Rules)",
    practiceDocHref: "/docs/practice-compliance-writing",
    practiceDocLabel: "Read compliance checklist guide",
    executionSteps: [
      "Publish your Offboarding Policy and Leave Calculation Rules inside the HR Knowledge Base.",
      "Configure an 'HR Operations Coordinator' employee instructed to tailor handover checklists by job family and show full leave-proration math.",
      "Upload sanitized departure records, verify calculated days, and route release letters and non-compete notices to HRBP and management.",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "Create a dedicated AI Employee",
      summary:
        "Offboarding checklists vary by role family while leave-proration math must follow one strict company formula. Create an 'HR Operations Coordinator' employee so every HRBP generates standardized checklists.",
    },
    prerequisiteEntry: {
      navPath: "Sidebar: Knowledge → HR Workspace → Publish Offboarding & Leave Rules",
      details:
        "Ensure Offboarding Policy and Leave Calculation Rules reach Indexed status inside the restricted HR Workspace.",
    },
    createGuide: {
      title: "How to Create 'HR Operations Coordinator'",
      navPath: "Left navigation: Employees → Sidebar: + Create employee → Form → 1 Teach it",
      fields: [
        { label: "Name & Visibility", value: "HR Operations Coordinator · HR Workspace-scoped" },
        { label: "Prompt Rules", value: "Enforce role-specific access revocations and step-by-step leave math" },
        { label: "Capabilities", value: "Bind only Offboarding & Leave KBs; no IT write connectors" },
      ],
    },
    usageGuide: {
      title: "How to Run & Hand Off",
      navPath: "Employees → Select Specialist → Start collaborating",
      steps: [
        "Click Start collaborating, attach the sanitized departure record, and run the 4-part prompt.",
        "Verify prorated leave math and engineering asset items; follow up to add owner columns.",
        "HRBP & managers approve non-compete or severance decisions before IT executes revocations.",
      ],
    },
    taskPromptEntryHint: "Paste into: SkyBot composer via 'HR Operations Coordinator → Start collaborating'",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Generate an engineering offboarding checklist per our Offboarding Policy and calculate remaining unused annual leave up to the departure date.
Materials: Use only the published Offboarding Policy, Leave Calculation Rules, and attached sanitized employee departure record.
Deliverables: Output three sections: Asset & System Access Revocation Table, Prorated Leave Math Breakdown, and Confidentiality/Non-Compete Reminders.
Boundaries: Draft checklist for HRBP and manager sign-off only; never trigger access revocation, severance terms, or release letters automatically.`,
    configPromptEntryHint: "Paste into: Left navigation: Employees → + Create employee → Form → 1 Teach it → Role prompt",
    configPromptLabel: "AI Employee Role Prompt",
    configPromptScope: "Recommended binding: Offboarding & Leave Policy KB",
    configPrompt: `Role: You are the HR Operations Offboarding Verification Assistant.
Inputs: Base calculations strictly on published leave formulas and provided employee dates; always show step-by-step math.
Method: 1) Map role-specific assets and system access; 2) Compute prorated annual leave minus days already taken; 3) Flag signed NDA/non-compete terms.
Output: Structured checklist table, math breakdown, and pending sign-off flags.
Boundaries: Non-compete activation, severance packages, and IT access freeze execution stay strictly human.`,
    followUpPrompt:
      "Add an Owner column (Manager / IT Admin / HRBP / Workplace) and flag items that must finish before 17:00 on the Last Working Day.",
    materials: [
      {
        id: "hr-offboarding-kb-en",
        kind: "knowledge",
        kindLabel: "KB Sample",
        title: "Offboarding & Leave Proration Policy Sample",
        fileName: "hr-offboarding-leave-rules-sample.md",
        format: "markdown",
        usageHint: "Publish in your HR Workspace Knowledge Base as the calculation baseline.",
        content: `# Offboarding & Leave Calculation Policy (Sample)

## 1. Role-Specific Revocation
- **General**: Badge, laptop, expense settlement, email & IM deactivation.
- **Engineering Add-ons**: Git repo write access, Personal Dev Machine credentials, staging/jumpbox tokens, and active design doc handover.

## 2. Prorated Annual Leave Formula
- Earned leave YTD = \`floor((calendar_days_worked_YTD / 365) × annual_leave_entitlement)\`
- Remaining balance = Earned leave YTD - leave days already taken YTD.

## 3. Confidentiality & Non-Compete Review
- For roles holding a signed Non-Compete Agreement, HRBP must initiate a written activation/waiver review with department and Legal leads 5 business days before departure.`,
      },
      {
        id: "hr-offboarding-input-en",
        kind: "input",
        kindLabel: "Chat Input Sample",
        title: "Sanitized Engineering Departure Record",
        fileName: "hr-offboarding-case-sample.md",
        format: "markdown",
        usageHint: "Attach in chat to verify leave math and engineering handover checklist output.",
        content: `# Departure Record (Sanitized Sample)

- **Employee Code**: EMP-2088
- **Role Family**: Software Engineering (Backend)
- **Hire Date**: 2022-03-14
- **Last Working Day**: 2026-06-30 (181 calendar days elapsed in 2026)
- **Annual Entitlement**: 10 days (5 statutory + 5 company)
- **Leave Taken YTD**: 2 days
- **Active Assets**: MacBook Pro, Git repo access, 1 Personal Dev Machine
- **Agreements on File**: Signed Confidentiality & Non-Compete Agreement`,
      },
    ],
  },
  "resume-screening": {
    recommendedSurface: "SkyBot Project + AI Employee",
    knowledgeScope: "Recruiting KB (JDs & Rubrics) + Shared Project Dir",
    practiceDocHref: "/docs/projects",
    practiceDocLabel: "Read SkyBot Projects guide",
    executionSteps: [
      "Create a SkyBot Project (e.g., 'Q2 Supply Chain Hiring') and upload sanitized candidate resume packs alongside the JD.",
      "Bind your Role Job Description and Interview Rubric Knowledge Base and invoke the Talent Screening Assistant.",
      "Audit verbatim resume evidence and timeline gaps, then decide shortlist invitations manually.",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "Create Employee + SkyBot Project",
      summary:
        "Batch screening pairs fixed evaluation rules with multi-batch resume storage. Create a 'Talent Screening Assistant' to enforce zero-fabrication rules, then summon it inside a SkyBot Project holding each requisition's JD and candidate files.",
    },
    prerequisiteEntry: {
      navPath: "Sidebar: Knowledge (Rubrics) + SkyBot → New Project (Upload Resume Batch)",
      details:
        "Publish general Interview Rubrics in Recruiting Knowledge; place role JDs and sanitized resume batches in a dedicated SkyBot Project directory.",
    },
    createGuide: {
      title: "How to Create 'Talent Screening Assistant'",
      navPath: "Left navigation: Employees → Sidebar: + Create employee → Form → 1 Teach it",
      fields: [
        { label: "Name & Visibility", value: "Talent Screening Assistant · Workspace-scoped" },
        { label: "Guardrail Rules", value: "Mark unstated JD traits 'Not stated in resume'; flag gaps > 3 months" },
        { label: "Capabilities", value: "Attach Recruiting Rubric KB; pass role JDs via Project files" },
      ],
    },
    usageGuide: {
      title: "How to Summon Inside a Hiring Project",
      navPath: "Sidebar: SkyBot → Open Role Project → Select 'Talent Screening Assistant'",
      steps: [
        "Upload the sanitized resume pack and role JD into the Project's shared directory.",
        "Select 'Talent Screening Assistant' in the Project thread and send the 4-part screening prompt.",
        "Review verbatim project excerpts manually; recruiters and hiring managers approve interview shortlists.",
      ],
    },
    taskPromptEntryHint: "Paste into: Your Hiring SkyBot Project thread (with Talent Screening Assistant selected)",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Compare the sanitized candidate resumes in our project folder against the Senior Supply Chain Planner JD, building a structured match matrix and round-one probing questions.
Materials: Use only the uploaded candidate resumes, Role Job Description, and Interview Rubric; never infer unstated skills.
Deliverables: 1) Side-by-side matrix (Must-Haves / Project Evidence / Timeline Gaps); 2) Three tailored round-one verification questions per strong match.
Boundaries: Matching tables serve as screening references only; shortlists and hiring decisions belong strictly to hiring managers and recruiters.`,
    configPromptEntryHint: "Paste into: Left navigation: Employees → + Create employee → Form → 1 Teach it → Role prompt",
    configPromptLabel: "AI Employee Role Prompt",
    configPromptScope: "Recommended binding: Recruiting JD & Rubric KB",
    configPrompt: `Role: You are the Recruiting Screening & Interview Prep Assistant.
Inputs: Extract factual project scale and dates strictly from resumes; mark missing JD criteria explicitly as "Not stated in resume."
Method: 1) Break down must-have vs. preferred JD traits; 2) Map verifiable project history per candidate; 3) Flag timeline gaps > 3 months; 4) Draft probing questions.
Output: Comparison matrix followed by per-candidate evidence excerpts and verification prompts.
Boundaries: Never issue auto-rejections or send candidate emails.`,
    followUpPrompt:
      "Add a column highlighting hands-on multi-plant S&OP modeling experience and note which candidates lack quantified inventory metrics.",
    materials: [
      {
        id: "hr-jd-rubric-en",
        kind: "knowledge",
        kindLabel: "JD & Rubric Sample",
        title: "Senior Supply Chain Planner JD & Screening Rubric",
        fileName: "hr-supply-chain-jd-rubric-sample.md",
        format: "markdown",
        usageHint: "Publish in your Recruiting KB or upload into the SkyBot Project directory.",
        content: `# Senior Supply Chain Planner — JD & Rubric (Sample)

## Must-Have Criteria
- Bachelor's degree or above in Supply Chain, Industrial Engineering, or Operations.
- 5+ years in manufacturing/retail supply chain planning with end-to-end S&OP cycle ownership.
- Hands-on ERP/APS (SAP IBP, Kinaxis, or custom) and SQL/Excel modeling.

## Round-One Probing Focus
- Distinguish routine order entry from leading safety-stock or demand-forecast modeling.
- Probe employment gaps > 3 months or abrupt scope shifts.`,
      },
      {
        id: "hr-resumes-batch-en",
        kind: "input",
        kindLabel: "Batch Input Sample",
        title: "Sanitized Candidate Resume Pack (3 Profiles)",
        fileName: "hr-resumes-batch-sample.md",
        format: "markdown",
        usageHint: "Upload to your SkyBot Project folder to test structured comparison output.",
        content: `# Sanitized Candidate Pack (Sample of 3)

## Candidate C-01
- MS Industrial Engineering | 6 yrs exp
- 2022.05–Present: Senior Planner, Electronics Mfg. Led rolling S&OP across 3 plants and 8 regional warehouses; built safety-stock tiering in Python + SAP APO.

## Candidate C-02
- BS Logistics | 5.5 yrs exp
- 2024.01–Present: Cross-border logistics ops (booking & carrier billing).
- 2020.03–2023.06: Demand planner, food mfg (Excel sales trackers). *(Gap: 2023.07–2023.12 unlisted)*

## Candidate C-03
- BS Supply Chain | 4 yrs exp
- 2022.07–Present: MPS scheduler at auto parts plant using SAP PP; has not led multi-warehouse S&OP modeling.`,
      },
    ],
  },
  "interview-summary": {
    recommendedSurface: "SkyBot Project + AI Employee",
    knowledgeScope: "Competency Guide + Interview Scorecards",
    practiceDocHref: "/docs/projects",
    practiceDocLabel: "Read Project collaboration guide",
    executionSteps: [
      "Publish your Level Competency Guide in Knowledge and attach multi-round interview scorecards inside the hiring Project.",
      "Run the Interview Calibration Assistant to surface aligned strengths, conflicting round signals, and background-check priorities.",
      "Use the brief in calibration meetings; leveling and offer approvals stay strictly with hiring managers and HR.",
    ],
    employeeDecision: {
      status: "optional-project-first",
      badge: "Start in Project; promote when ready",
      summary:
        "For occasional candidates, synthesize scorecards directly inside your hiring SkyBot Project; once your team standardizes calibration across bands, promote the working method via Draft from Experience into an 'Interview Calibration Assistant'.",
    },
    prerequisiteEntry: {
      navPath: "Sidebar: Knowledge (Publish Competency Guide) + SkyBot Hiring Project",
      details: "Publish P5/P6/P7 competency rubrics as Indexed; store candidate scorecards in the Project.",
    },
    createGuide: {
      title: "How to Create 'Interview Calibration Assistant'",
      navPath: "Left navigation: Employees → + Create employee → Create with form / Assistant (Optional)",
      fields: [
        { label: "Recommended Path", value: "Run one clean synthesis in Projects, then click Learn from Work Experience" },
        { label: "Rule Focus", value: "Tag every signal with round source; never override interviewer ratings" },
      ],
    },
    usageGuide: {
      title: "How to Run Debrief Synthesis",
      navPath: "SkyBot Hiring Project thread or Employees → Select Specialist → Start collaborating",
      steps: [
        "Attach all round scorecards for one candidate and send the 4-part synthesis prompt.",
        "Follow up in-thread to distill cross-round disagreements into calibration agenda questions.",
        "Hiring managers and HR leads own leveling, reference-check calls, and final offer approval.",
      ],
    },
    taskPromptEntryHint: "Paste into: Hiring SkyBot Project thread (or Interview Calibration Assistant chat)",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Synthesize all three interview scorecards for Candidate C-01 against our P6 Competency Guide into a calibration brief.
Materials: Cite only the attached interviewer notes and published P6 Competency Guide, preserving each interviewer's exact judgment.
Deliverables: Round-by-round signal comparison, competency alignment summary, and background-check / follow-up verification list.
Boundaries: Do not alter or override interviewer ratings; hiring, leveling and offer approvals remain human.`,
    configPromptEntryHint: "Paste into: Left navigation: Employees → + Create employee → Form → 1 Teach it → Role prompt",
    configPromptLabel: "AI Employee Role Prompt",
    configPromptScope: "Recommended binding: Level Competency Guide KB",
    configPrompt: `Role: You are the Multi-Round Interview Calibration Assistant.
Inputs: Quote interviewer notes faithfully, distinguishing verified strengths from unresolved concerns or cross-round contradictions.
Method: 1) Map feedback to technical depth, cross-team alignment, ownership, and risks; 2) Surface disagreements across rounds; 3) Suggest reference-check probes.
Output: Structured calibration brief citing round tags (e.g., [Round 1 Tech]).
Boundaries: Hiring decisions, leveling, and compensation offers are human-approved only.`,
    followUpPrompt:
      "Distill the disagreement between Round 1 and Cross-Functional Round 2 on stakeholder alignment into 2 agenda questions for our calibration debrief.",
    materials: [
      {
        id: "hr-competency-p6-en",
        kind: "knowledge",
        kindLabel: "KB Sample",
        title: "P6 Level Competency Guide (Sample)",
        fileName: "hr-p6-competency-rubric-sample.md",
        format: "markdown",
        usageHint: "Publish to Recruiting Knowledge Base as the calibration anchor.",
        content: `# P6 Competency Guide (Sanitized Sample)

- **Technical Depth**: Designs end-to-end solutions independently with systematic root-cause modeling rather than trial-and-error.
- **Cross-Team Alignment**: Resolves upstream/downstream metric conflicts (Sales, Ops, Engineering) with repeatable mechanisms.
- **Ownership & Risk Foresight**: Surfaces blockers early and documents fallback plans.`,
      },
      {
        id: "hr-interview-notes-en",
        kind: "input",
        kindLabel: "Chat Input Sample",
        title: "Three-Round Interview Notes (Sanitized)",
        fileName: "hr-interview-notes-sample.md",
        format: "markdown",
        usageHint: "Upload in chat to test conflicting-signal extraction and reference-check prompts.",
        content: `# Candidate C-01 Interview Notes (Sanitized)

- **Round 1 (Hiring Manager — Lean Hire)**: Strong depth on multi-plant safety stock modeling and shortage alerts; however, gave mostly technical answers when probed on resolving sales forecast resistance.
- **Round 2 (Cross-Functional Lead — Mixed)**: Strong systems thinker, quite rigid during expedited-order pushback roleplay; check cross-team flexibility.
- **HR Round (HRBP — Advance to Debrief)**: Clear motivation, salary expectation within P6 mid-band; recommend reference check on cross-functional influence.`,
      },
    ],
  },
  "payroll-audit": {
    recommendedSurface: "AI Employee + Autopilot (Inline Trial)",
    knowledgeScope: "Compensation Policy + Payroll Skill + Sanitized CSV",
    practiceDocHref: "/docs/practice-data-analysis",
    practiceDocLabel: "Read Practice 3 two-step CSV checks",
    executionSteps: [
      "Package proration, mid-month pay split, and attendance exception rules into a Marketplace Skill alongside your published Compensation Policy.",
      "Follow Practice 3's two-step habit: verify CSV column headers and nulls first, then run the full variance audit.",
      "Validate recurring runs via Automations inline trial on sanitized sheets before scheduling; compensation and finance leads approve final payroll.",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "Create Employee + Payroll Skill",
      summary:
        "Monthly payroll checks follow strict recurring rules with zero tolerance for guessed numbers. Create a 'Payroll Verification Assistant' paired with a Marketplace Skill so it can be run ad-hoc or wired into monthly Autopilot Flows.",
    },
    prerequisiteEntry: {
      navPath: "Sidebar: Knowledge (Compensation Policy) + Capabilities (marketplace?type=skill → New Skill)",
      details:
        "Publish Compensation Policy in a restricted HR/Payroll Workspace KB and save the audit checklist as a Workspace Skill.",
    },
    createGuide: {
      title: "How to Create 'Payroll Verification Assistant'",
      navPath: "Left navigation: Employees → Sidebar: + Create employee → Form → 1 Teach it",
      fields: [
        { label: "Name & Visibility", value: "Payroll Verification Assistant · HR/Payroll Workspace-scoped" },
        { label: "Capabilities", value: "Bind Compensation Policy KB + Payroll Audit Skill" },
        { label: "Safety Boundary", value: "Zero disbursement/ERP write connectors; read-only workpapers only" },
      ],
    },
    usageGuide: {
      title: "How to Run Ad-Hoc or via Autopilot",
      navPath: "Employee: Start collaborating ｜ Automations: + New Flow → Inline Trial",
      steps: [
        "Ad-hoc: Click Start collaborating, attach the CSV, and run the 2-step header check before computing totals.",
        "Recurring: Open Automations, attach this employee, validate via the Inline Trial Workbench on sanitized sheets, then set monthly Cron.",
        "Compensation and finance leads review flagged rows and approve tax filings and bank releases manually.",
      ],
    },
    taskPromptEntryHint: "Paste into: Start collaborating chat or Automations → New Flow → Instructions",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Cross-check this month's roster changes and attendance summary CSV against our Compensation Policy and list every variance requiring payroll specialist review.
Materials: Use only the exact numbers in the attached CSV and published Compensation Policy; never interpolate or fill missing attendance fields.
Deliverables: Schema confirmation, itemized proration/pay-split audit table, and flagged attendance exceptions / missing-field list.
Boundaries: Output a review workpaper only; never connect to payroll disbursement APIs or finalize tax/bank releases.`,
    configPromptEntryHint: "Paste into: AI Employees → Prompt (or Capabilities → New Skill)",
    configPromptLabel: "AI Employee / Skill Prompt",
    configPromptScope: "Recommended binding: Compensation Policy KB + Read-only sheet analysis",
    configPrompt: `Role: You are the Monthly Payroll Variance Verification Assistant.
Inputs: Verify column headers, pay-day baseline, and null values before running calculations; mark missing fields explicitly as "Missing — HR check required."
Method: 1) Check hire/departure proration math; 2) Check mid-month salary split dates; 3) Flag >=3 punch supplements, unpaid leave, or >=15% MoM cost swings.
Output: Verified calculation table + flagged exception table with source row IDs.
Boundaries: Final payroll sign-off, tax filing and bank release require human compensation and finance approval.`,
    followUpPrompt:
      "First inspect only the CSV headers and first 5 rows to confirm each column meaning, pay-day denominator, and null fields before running full math.",
    materials: [
      {
        id: "hr-payroll-skill-en",
        kind: "skill",
        kindLabel: "Skill Template",
        title: "Monthly Payroll Audit Rules (Skill Sample)",
        fileName: "hr-payroll-audit-skill-sample.md",
        format: "markdown",
        usageHint: "Save in Capabilities → New Skill for your HR Workspace.",
        content: `# Monthly Payroll Variance Audit Rules (Skill Sample)

1. **Two-Step Guard**: Confirm scheduled pay-day denominator (e.g., 21.75 or actual business days) and list null fields before computing totals.
2. **Proration & Pay Splits**: Show explicit day ratios for mid-month hires, departures, and salary adjustments.
3. **Exception Triggers**: Flag >=3 missed-punch supplements, unpaid leave deductions, or >=15% MoM department cost swings.`,
      },
      {
        id: "hr-payroll-csv-en",
        kind: "csv",
        kindLabel: "Sample CSV",
        title: "Monthly Roster & Attendance Export (Downloadable)",
        fileName: "hr-monthly-payroll-check-sample.csv",
        format: "csv",
        usageHint: "Download and upload directly into SkyBot or an Automations inline trial.",
        content: `employee_code,department,change_type,effective_date,scheduled_workdays,actual_paid_days,unpaid_leave_days,missed_punch_supplements,prev_gross_band,note
EMP-1008,Supply Chain,None,2026-03-01,22,22,0,1,20000,"Normal attendance"
EMP-1091,Engineering,New Hire,2026-03-16,22,12,0,0,0,"Onboarded mid-month; verify prorated base"
EMP-1034,Sales,Salary Adjustment,2026-03-10,22,22,0,0,18000,"Promoted; split pay before/after Mar 10"
EMP-1062,Operations,Unpaid Leave,2026-03-01,22,19,3,4,14000,"3 unpaid leave days and 4 punch supplements"
EMP-1077,Finance,Offboarding,2026-03-20,22,,0,0,16000,"Missing actual_paid_days - flag for HR check"`,
      },
    ],
  },
  "onboarding-qa": {
    recommendedSurface: "Public Knowledge Release + AI Employee",
    knowledgeScope: "Org-Public Release (Onboarding & Benefits Guide)",
    practiceDocHref: "/docs/practice-lark-knowledge",
    practiceDocLabel: "Read Feishu/Lark policy sync guide",
    executionSteps: [
      "Publish your New Hire Onboarding Guide and Workplace & Benefits Policy as Org-Public Knowledge Releases (or sync explicit Docx URLs).",
      "Verify key answers in Knowledge Retrieval Test so every answer links back to the live published revision.",
      "Configure the Employee Policy Assistant to cite exact policy sections and escalate any out-of-policy request to the assigned HRBP.",
    ],
    employeeDecision: {
      status: "public-recommended",
      badge: "Create Org-Public AI Employee",
      summary:
        "Onboarding and general benefits Q&A serves every employee across the company. Publish general policies as Org-Public Releases and create one Org-Public 'Employee Policy Assistant' so new hires can self-serve on Day 1.",
    },
    prerequisiteEntry: {
      navPath: "Sidebar: Knowledge → Publish as Org-Public Release (or Sync Docx URL)",
      details:
        "Only mark general policies Org-Public (keep compensation/disciplinary docs in HR Workspace); verify Section 2.3 recall in Retrieval Test.",
    },
    createGuide: {
      title: "How to Create 'Employee Policy Assistant'",
      navPath: "Left navigation: Employees → Sidebar: + Create employee → Form → 1 Teach it",
      fields: [
        { label: "Name & Visibility", value: "Employee Policy Assistant · Organization-public (admin-approved)" },
        { label: "Capabilities", value: "Bind only Org-Public Onboarding & Benefits Knowledge Releases" },
        { label: "Escalation Rule", value: "Require exact section citations and route exceptions to HRBP" },
      ],
    },
    usageGuide: {
      title: "How Employees Use It Safely",
      navPath: "Employees open AI Employees → Employee Policy Assistant → Start collaborating",
      steps: [
        "New hires select the assistant and enter their department to receive a cited first-week checklist.",
        "Every flex-time or equipment answer links back to the live published policy revision.",
        "Out-of-policy requests (e.g., extended remote work) are declined cleanly with HRBP escalation steps.",
      ],
    },
    taskPromptEntryHint: "Paste into: New hire chat after clicking 'Employee Policy Assistant → Start collaborating'",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Create a first-week onboarding checklist for a new product hire starting this week, answering flex-time and equipment request questions.
Materials: Query only our published New Hire Onboarding Guide and Workplace & Benefits Policy; never promise unlisted perks.
Deliverables: First-week action checklist, cited Q&A with exact section numbers, and HRBP escalation steps for exceptions.
Boundaries: Escalate any out-of-policy request directly to the department HRBP; never approve exceptions automatically.`,
    configPromptEntryHint: "Paste into: Left navigation: Employees → + Create employee → Form → 1 Teach it → Role prompt",
    configPromptLabel: "AI Employee Role Prompt",
    configPromptScope: "Recommended binding: Org-Public Onboarding & Policy KB",
    configPrompt: `Role: You are the Employee Service & Onboarding Policy Assistant.
Inputs: Cite exact document titles and section numbers from published Knowledge; decline to invent unwritten exceptions.
Method: 1) Tailor first-week tasks by department; 2) Answer flex-time, leave, and IT equipment questions with citations; 3) Detect policy exceptions.
Output: Action checklist + cited Q&A + HRBP escalation note.
Boundaries: Remote-work exceptions, special leave, and non-standard hardware approvals must route to HRBP and IT.`,
    followUpPrompt:
      "If the new hire asks to work 100% remotely for the first two months due to family reasons, demonstrate the policy-cited refusal and HRBP escalation path.",
    materials: [
      {
        id: "hr-onboarding-kb-en",
        kind: "knowledge",
        kindLabel: "Public KB Sample",
        title: "New Hire Onboarding & Flex-Time Policy Sample",
        fileName: "hr-onboarding-policy-sample.md",
        format: "markdown",
        usageHint: "Publish as an Org-Public Release (or sync via explicit Docx URL) for read-only employee Q&A.",
        content: `# New Hire Onboarding & Workplace Policy (Sample)

## Section 1: First-Week Checklist (Days 1–5)
1. Activate corporate email, SSO, and workspace access on Day 1.
2. Complete contract verification, payroll setup, and security acknowledgment by Day 3.

## Section 2.3: Flexible Attendance Hours
- Core collaboration hours: **10:00–17:00**; flexible check-in window **09:00–10:30** (8h standard day).
- Temporary remote work beyond 2 days/month falls outside self-service approval and requires written manager + HRBP sign-off.

## Section 3.1: Equipment Requests
- Standard issue: 1 corporate laptop + dock; high-spec GPU/workstation requests require department head + IT procurement approval.`,
      },
      {
        id: "hr-onboarding-tests-en",
        kind: "input",
        kindLabel: "QA Test Suite",
        title: "Policy Citation & Exception Escalation Test Prompts",
        fileName: "hr-onboarding-qa-test-cases.md",
        format: "markdown",
        usageHint: "Run these 3 checks in Retrieval Test and Employee Chat before broad rollout.",
        content: `# Onboarding Q&A Pre-Launch Checks

1. **Exact Citation Check**: Ask about product team flex-time core hours -> must cite Section 2.3.
2. **Cross-Team Boundary Check**: Ask how to request a custom workstation -> must cite Section 3.1 (manager + IT procurement).
3. **Exception Escalation Check**: Ask for 2 months full-time remote work -> must decline auto-approval and point to HRBP escalation.`,
      },
    ],
  },

  // ---------------- Finance (3 scenarios) ----------------
  "channel-reconcile": {
    recommendedSurface: "SkyBot Chat / Autopilot",
    knowledgeScope: "Finance Workspace KB + Sanitized CSVs",
    practiceDocHref: "/docs/practice-data-analysis",
    practiceDocLabel: "Read Practice 3 walkthrough",
    executionSteps: [
      "Publish Revenue Recognition Policy inside your restricted Finance Workspace Knowledge Base.",
      "Upload sanitized settlement and shipment CSVs in SkyBot, confirming Order ID keys and cutoff rules first.",
      "Review row-indexed mismatch groups and record adjustment entries manually inside your ERP.",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "Create a dedicated AI Employee",
      summary:
        "Month-end reconciliation runs every close with strict cutoff, return, and rebate rules. Create a Finance-scoped 'Reconciliation Analyst Assistant' to standardize two-step header checks and row-indexed outputs.",
    },
    prerequisiteEntry: {
      navPath: "Switch to Finance Workspace → Left navigation: Knowledge → Publish Revenue Policy",
      details: "Ensure Revenue Policy is Indexed; strip bank credentials before uploading sample CSVs.",
    },
    createGuide: {
      title: "How to Create 'Reconciliation Analyst Assistant'",
      navPath: "Left navigation: Employees → Sidebar: + Create employee → Form → 1 Teach it",
      fields: [
        { label: "Name & Visibility", value: "Reconciliation Analyst Assistant · Finance Workspace-scoped" },
        { label: "Capabilities", value: "Bind Finance Revenue Policy KB only; no ERP write connectors" },
      ],
    },
    usageGuide: {
      title: "How to Run & Reconcile",
      navPath: "Employees: Start collaborating (or Automations → + New Flow → Inline Trial)",
      steps: [
        "Click Start collaborating, upload both sanitized CSVs, and verify Order ID keys first.",
        "Run the 4-part prompt to group discrepancies with exact row_id indices.",
        "Finance supervisors spot-check rows and post adjustment entries manually in the ERP.",
      ],
    },
    taskPromptEntryHint: "Paste into: SkyBot composer via 'Reconciliation Analyst Assistant → Start collaborating'",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Reconcile the attached channel settlement CSV against our internal shipment ledger per Revenue Policy, grouping all mismatched orders by cause.
Materials: Use only exact figures from both CSVs and the published Revenue Policy; never estimate missing amounts.
Deliverables: Matched totals, row-indexed mismatch schedule, and root-cause grouping (cutoffs, returns, rebates).
Boundaries: Output a review schedule only; never post journal entries or trigger disbursements.`,
    configPromptEntryHint: "Paste into: Left navigation: Employees → + Create employee → Form → 1 Teach it → Role prompt",
    configPromptLabel: "AI Employee Role Prompt",
    configPromptScope: "Recommended binding: Finance Workspace KB",
    configPrompt: `Role: You are the Finance Multi-Channel Reconciliation Assistant.
Inputs: Match strictly by Order ID and keep exact source row numbers for every discrepancy.
Method: 1) Confirm CSV headers and date cutoffs; 2) Sum matched orders; 3) Group mismatches by timing, return, or rebate cause.
Output: Summary totals + row-indexed mismatch schedule + open verification list.
Boundaries: Adjustment entries and sign-off are executed strictly by finance supervisors.`,
    followUpPrompt: "Group timing-cutoff discrepancies by whether order_date falls within the last 3 days of the prior month.",
    materials: [
      {
        id: "fin-reconcile-csv-en",
        kind: "csv",
        kindLabel: "Sample CSV",
        title: "Channel Settlement vs. Shipment Ledger (Downloadable)",
        fileName: "finance-channel-reconcile-sample.csv",
        format: "csv",
        usageHint: "Download and test two-step header confirmation and mismatch grouping in SkyBot.",
        content: `row_id,order_id,order_date,channel_settled_cny,internal_shipment_cny,diff_cny,channel_remark
1,ORD-202603-011,2026-03-05,1200.00,1200.00,0.00,"Matched"
2,ORD-202603-042,2026-03-12,850.00,900.00,-50.00,"Platform coupon rebate"
3,ORD-202603-089,2026-03-28,0.00,2400.00,-2400.00,"Partial refund recorded in April"
4,ORD-202602-198,2026-02-28,3100.00,0.00,3100.00,"Feb shipment settled in March"`,
      },
    ],
  },
  "expense-check": {
    recommendedSurface: "AI Employee + SkyBot Chat",
    knowledgeScope: "Finance Workspace KB (Expense & Contract Ledgers)",
    practiceDocHref: "/docs/practice-compliance-writing",
    practiceDocLabel: "Read policy compliance guide",
    executionSteps: [
      "Publish Travel & Expense Policy and Procurement Contract Ledger inside Finance Knowledge Base.",
      "Invoke the Expense Audit Assistant to check tier limits, cumulative paid ratios, and missing acceptance records.",
      "Finance reviewers verify flagged requests and execute approvals or rejections manually.",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "Create a dedicated AI Employee",
      summary:
        "Voucher pre-audits repeat daily across travel caps and contract milestones. Create an 'Expense Audit Assistant' bound to your Expense Policy and Contract Ledger so reviewers apply uniform gates.",
    },
    prerequisiteEntry: {
      navPath: "Switch to Finance Workspace → Left navigation: Knowledge → Publish Expense & Contract KBs",
      details: "Verify Indexed status inside the restricted Finance Workspace.",
    },
    createGuide: {
      title: "How to Create 'Expense Audit Assistant'",
      navPath: "Left navigation: Employees → Sidebar: + Create employee → Form → 1 Teach it",
      fields: [
        { label: "Name & Visibility", value: "Expense Audit Assistant · Finance Workspace-scoped" },
        { label: "Capabilities", value: "Bind Expense Policy & Contract Ledger KBs only" },
      ],
    },
    usageGuide: {
      title: "How to Run Pre-Audits",
      navPath: "Employees → Select Specialist → Start collaborating",
      steps: [
        "Click Start collaborating and upload sanitized claim/payment batches.",
        "Review flagged missing proofs and over-cap items; follow up to format owner notices.",
        "Finance reviewers execute waivers, rejections, and payments manually.",
      ],
    },
    taskPromptEntryHint: "Paste into: SkyBot composer via 'Expense Audit Assistant → Start collaborating'",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Review this batch of marketing payment requests and travel claims against our Travel & Expense Policy and vendor contract milestones.
Materials: Use only the published policy, contract ledger, and attached sanitized voucher summary.
Deliverables: Itemized compliance check table, cumulative paid percentage check, and list of missing proofs or over-cap items.
Boundaries: Pre-audit checklist only; exception waivers, payment release, and postings remain human.`,
    configPromptEntryHint: "Paste into: Left navigation: Employees → + Create employee → Form → 1 Teach it → Role prompt",
    configPromptLabel: "AI Employee Role Prompt",
    configPromptScope: "Recommended binding: Expense & Contract Ledger KB",
    configPrompt: `Role: You are the Finance Expense & Payment Pre-Audit Assistant.
Inputs: Verify every voucher ID against tier limits, milestones, and acceptance attachments.
Method: 1) Check per-night/meal limits; 2) Compute post-payment contract ratio; 3) Flag missing acceptance proofs.
Output: Compliance table citing exact policy clauses + missing document checklist.
Boundaries: Waivers and disbursements require human finance approval.`,
    followUpPrompt: "Group missing-attachment vouchers into a follow-up checklist for business owners (for my review before sending).",
    materials: [
      {
        id: "fin-expense-sample-en",
        kind: "input",
        kindLabel: "Voucher Sample",
        title: "Sample Payment & Travel Claim Batch",
        fileName: "finance-expense-precheck-sample.md",
        format: "markdown",
        usageHint: "Attach in chat with Expense Audit Assistant to verify milestone checks.",
        content: `# Expense & Payment Batch (Sanitized Sample)

- **Baseline**: Tier-1 hotel cap 600 CNY/night; vendor payments exceeding 60% cumulative require signed acceptance proof.
- **PAY-301**: Spring Summit production payment, requesting 48,000 CNY on a 100,000 CNY contract (30,000 CNY paid previously); invoice attached, acceptance proof missing.
- **EXP-812**: 2 nights Shanghai hotel claiming 1,420 CNY (710 CNY/night), no exception note attached.`,
      },
    ],
  },
  "budget-variance": {
    recommendedSurface: "SkyBot Project / Autopilot",
    knowledgeScope: "Department Budget Baseline + Trial Balance",
    practiceDocHref: "/docs/practice-data-analysis",
    practiceDocLabel: "Read Practice 3 variance walkthrough",
    executionSteps: [
      "Upload sanitized budget baselines and monthly actuals into an FP&A SkyBot Project.",
      "Confirm threshold rules (>10% divergence) and generate workpapers linking overspend lines to project IDs.",
      "FP&A lead reviews commentary and follows up with department owners.",
    ],
    employeeDecision: {
      status: "optional-project-first",
      badge: "Start in Project; promote when ready",
      summary:
        "Account structures shift across quarters. Start in an FP&A SkyBot Project to validate variance table formatting, then click Draft from Experience to save a reusable 'FP&A Commentary Assistant'.",
    },
    prerequisiteEntry: {
      navPath: "Left navigation: SkyBot → Projects (+) ('Budget Variance') → Upload Sanitized CSV",
      details: "Optionally publish accounting classification rules in Finance Knowledge.",
    },
    createGuide: {
      title: "How to Promote an FP&A Assistant",
      navPath: "Left navigation: Employees → + Create employee (or Train from SkyBot History)",
      fields: [
        { label: "Creation Method", value: "Analyze validated Project sessions to generate the role draft" },
        { label: "Key Constraint", value: "Require explicit math and project IDs; forbid guessing causes" },
      ],
    },
    usageGuide: {
      title: "How to Review Workpapers",
      navPath: "SkyBot Project thread (or monthly Automations inline trial)",
      steps: [
        "Upload monthly budget vs. actuals CSV and send the 4-part variance prompt.",
        "Follow up to rank overspend accounts and prepare department owner questions.",
        "FP&A lead validates totals and approves management commentary.",
      ],
    },
    taskPromptEntryHint: "Paste into: Your FP&A SkyBot Project thread",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Compare Q1 R&D and marketing actuals against budget baselines, detailing any line item diverging by more than 10% alongside major spend records.
Materials: Rely strictly on attached budget and trial balance figures; do not guess unstated business causes.
Deliverables: Execution rate table, top variance drill-down with project IDs, and owner follow-up questions.
Boundaries: Workpaper draft only; budget reallocations and final management reports require FP&A lead approval.`,
    configPromptEntryHint: "Paste into: Left navigation: Employees → + Create employee → Form → 1 Teach it → Role prompt",
    configPromptLabel: "AI Employee Role Prompt",
    configPromptScope: "Recommended binding: Budget Baseline & Chart of Accounts KB",
    configPrompt: `Role: You are the FP&A Budget Variance Assistant.
Inputs: Compute variance percentages transparently from real actual vs. budget numbers.
Method: 1) Calculate execution rates; 2) Isolate >10% variances and link major spend items; 3) Draft owner questions.
Output: Summary table + drill-down excerpts + follow-up questions.
Boundaries: Budget shifts and official reporting stay with FP&A leadership.`,
    followUpPrompt: "Sort marketing overspend items above 10% by single-transaction amount descending with project codes.",
    materials: [
      {
        id: "fin-budget-csv-en",
        kind: "csv",
        kindLabel: "Sample CSV",
        title: "Department Q1 Budget vs. Actuals (Downloadable)",
        fileName: "finance-budget-variance-sample.csv",
        format: "csv",
        usageHint: "Download and upload to SkyBot to test variance attribution.",
        content: `department,account,q1_budget_cny,q1_actual_cny,major_project_note
R&D,Cloud Sandbox Infra,180000,216000,"PRJ-402 peak load benchmark run"
Marketing,Industry Events,120000,152000,"EV-18 added regional summit booth"
HR,Recruiting Channels,60000,58500,"Within baseline"`,
      },
    ],
  },

  // ---------------- Sales (2 scenarios) ----------------
  "rfp-draft": {
    recommendedSurface: "SkyBot Project + AI Employee",
    knowledgeScope: "Approved Product Whitepaper + RFP Answer Bank",
    practiceDocHref: "/docs/practice-lark-knowledge",
    practiceDocLabel: "Read doc sync workflow",
    executionSteps: [
      "Verify the latest Product Whitepaper and Approved RFP Answer Bank are Indexed in Knowledge.",
      "Create an RFP Project in SkyBot, upload technical requirements, and invoke the Presales RFP Assistant.",
      "Inspect cited whitepaper passages and escalate flagged custom items to Engineering or Legal.",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "Create Employee + RFP Project",
      summary:
        "RFP responses must never overpromise features. Create one shared 'Presales RFP Assistant' enforcing official whitepaper citations and gap flags, then invoke it inside a per-deal SkyBot Project.",
    },
    prerequisiteEntry: {
      navPath: "Left navigation: Knowledge → Knowledge Sync (Docx URL) → Publish Release",
      details: "Keep official whitepapers Indexed; exclude unannounced internal roadmaps.",
    },
    createGuide: {
      title: "How to Create 'Presales RFP Assistant'",
      navPath: "Left navigation: Employees → Sidebar: + Create employee → Form → 1 Teach it",
      fields: [
        { label: "Name & Visibility", value: "Presales RFP Assistant · Sales Workspace or Org-Public" },
        { label: "Capabilities", value: "Bind Product Whitepaper & Approved RFP Bank KBs" },
      ],
    },
    usageGuide: {
      title: "How to Run Per-Deal RFP Drafting",
      navPath: "Left navigation: SkyBot → Projects (+) ('RFP Name') → Summon Presales RFP Advisor",
      steps: [
        "Upload the RFP technical section into the Project folder and select your assistant.",
        "Run the 4-part prompt, then follow up to package gaps for R&D feasibility review.",
        "Verify whitepaper citations directly; sales leadership signs off on pricing and bids.",
      ],
    },
    taskPromptEntryHint: "Paste into: Your RFP SkyBot Project thread (with Presales RFP Assistant selected)",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Break down Section 3 of the attached RFP and draft point-by-point technical responses citing our Product Whitepaper.
Materials: Cite only our published Product Whitepaper and Approved RFP Answer Bank; never commit to undocumented features.
Deliverables: Mandatory gate & scoring map, cited response matrix, and deviation list for Engineering/Legal review.
Boundaries: Draft only; pricing, SLAs, and final bid submission require sales leadership approval.`,
    configPromptEntryHint: "Paste into: Left navigation: Employees → + Create employee → Form → 1 Teach it → Role prompt",
    configPromptLabel: "AI Employee Role Prompt",
    configPromptScope: "Recommended binding: Approved Whitepaper & RFP Bank",
    configPrompt: `Role: You are the Presales RFP Response Assistant.
Inputs: Ground every technical answer in published whitepapers; flag unverified requirements as "Deviation / R&D Check Needed."
Method: 1) Extract mandatory gates and weighted scoring items; 2) Map point-by-point responses with citations; 3) Isolate gaps.
Output: Scoring breakdown + cited draft matrix + deviation review table.
Boundaries: Pricing and formal commitments remain human-approved.`,
    followUpPrompt: "Convert the 3 flagged deviations into a concise feasibility check request for our solutions architect.",
    materials: [
      {
        id: "sales-rfp-sample-en",
        kind: "input",
        kindLabel: "RFP Sample",
        title: "Sample RFP Section 3 Technical Requirements",
        fileName: "sales-rfp-section3-sample.md",
        format: "markdown",
        usageHint: "Upload into your RFP SkyBot Project to test gap detection and whitepaper citations.",
        content: `# Enterprise RFP — Section 3 Excerpt (Sanitized)

1. **[Mandatory]** Support private Kubernetes deployment with enterprise SSO (OIDC / Lark).
2. **[8 pts]** Knowledge retrieval answers must preserve source document and revision context.
3. **[5 pts]** Provide zero-code bidirectional sync with a custom legacy SOAP OA approval service.`,
      },
    ],
  },
  "account-brief": {
    recommendedSurface: "SkyBot Project + Knowledge",
    knowledgeScope: "Approved Industry Playbooks + Deal Notes",
    practiceDocHref: "/docs/projects",
    practiceDocLabel: "Read SkyBot Projects guide",
    executionSteps: [
      "Create a SkyBot Project for the target account with historical deal notes.",
      "Reference approved industry playbooks to draft a one-page account brief and discovery agenda.",
      "AE reviews external demo boundaries before sharing with the account team.",
    ],
    employeeDecision: {
      status: "optional-project-first",
      badge: "Account Project first; assistant optional",
      summary:
        "Enterprise account context evolves over months—the primary home is a dedicated SkyBot Project. Attach approved industry playbooks right inside the Project, or add an 'Account Research Assistant' if you want standardized one-pagers.",
    },
    prerequisiteEntry: {
      navPath: "Left navigation: SkyBot → Projects (+) (Account Name) + Left navigation: Knowledge",
      details: "Store prior deal notes in the Project folder and bind approved industry playbooks.",
    },
    createGuide: {
      title: "How to Configure Account Prep",
      navPath: "SkyBot Project thread (or AI Employees → Account Research Assistant)",
      fields: [
        { label: "Primary Surface", value: "One persistent SkyBot Project per strategic account" },
        { label: "Rule Focus", value: "Distinguish confirmed deal facts from 'To verify in meeting'" },
      ],
    },
    usageGuide: {
      title: "How to Prep & Update Across Meetings",
      navPath: "SkyBot Account Project main thread",
      steps: [
        "Attach historical notes and run the 4-part prompt before executive meetings.",
        "Drop post-call notes back into the same Project folder for future follow-ups.",
        "AEs approve all external decks and commercial proposals.",
      ],
    },
    taskPromptEntryHint: "Paste into: Your Account SkyBot Project thread",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Combine historical deal notes with our manufacturing playbook to build a one-page account brief and discovery agenda for next week's CIO meeting.
Materials: Use only attached deal logs and approved playbooks; mark unknown budgets or timelines as "To verify in meeting."
Deliverables: Account summary, 3 high-fit use cases, and executive discovery questions.
Boundaries: Internal prep only; external slides and commercial terms require AE sign-off.`,
    configPromptEntryHint: "Paste into: Left navigation: Employees → + Create employee → Form → 1 Teach it → Role prompt",
    configPromptLabel: "AI Employee Role Prompt",
    configPromptScope: "Recommended binding: Approved Industry Playbooks",
    configPrompt: `Role: You are the Enterprise Account Research Assistant.
Inputs: Separate confirmed account facts from open hypotheses.
Method: 1) Summarize prior touchpoints and priorities; 2) Match 3 realistic use cases; 3) Draft discovery questions.
Output: One-page brief + scenario table + discovery agenda.
Boundaries: Commercial terms stay with AEs and leadership.`,
    followUpPrompt: "Add 2 opening technical validation questions focused on private Kubernetes security and data egress.",
    materials: [
      {
        id: "sales-account-notes-en",
        kind: "input",
        kindLabel: "Deal Notes Sample",
        title: "Sanitized Account Touchpoint Notes",
        fileName: "sales-account-brief-sample.md",
        format: "markdown",
        usageHint: "Upload into an Account Project to generate an executive discovery brief.",
        content: `# Account History (Sanitized Sample)

- **Industry**: Precision Manufacturing (2,500 employees, 3 R&D centers)
- **Prior Touchpoints**: Explored engineering tasks and internal SOP retrieval last quarter; prioritized private K8s, Unit Gate evidence, and Lark policy sync.`,
      },
    ],
  },

  // ---------------- Legal (1 scenario) ----------------
  "vendor-contract": {
    recommendedSurface: "AI Employee + Restricted Legal KB",
    knowledgeScope: "Legal Workspace Restricted KB (Never Public)",
    practiceDocHref: "/docs/practice-compliance-writing",
    practiceDocLabel: "Read restricted compliance guide",
    executionSteps: [
      "Publish Standard Contract Templates and Legal Review Playbook inside a Legal-only Workspace Knowledge Base.",
      "Start collaboration with the Contract Review Assistant and upload sanitized counterparty drafts.",
      "Counsel verifies every cited clause and fallback option before issuing final legal redlines or sealing.",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "Create Restricted Legal Employee",
      summary:
        "Contract screening must rely strictly on Legal's own playbook and templates with zero outbound connectors. Create one Legal-Workspace-only 'Contract Review Assistant' so redlines stay private and consistent.",
    },
    prerequisiteEntry: {
      navPath: "Switch to Legal Workspace → Left navigation: Knowledge → Publish Templates & Playbook",
      details: "Verify Workspace-only visibility (never Public) and Indexed status.",
    },
    createGuide: {
      title: "How to Create 'Contract Review Assistant'",
      navPath: "Left navigation: Employees → Sidebar: + Create employee → Form → 1 Teach it",
      fields: [
        { label: "Name & Visibility", value: "Contract Review Assistant · Legal Workspace-only" },
        { label: "Capabilities", value: "Bind Legal Templates & Playbook KBs only; zero outbound tools" },
      ],
    },
    usageGuide: {
      title: "How to Pre-Screen Contracts",
      navPath: "Employees → Select Specialist → Start collaborating",
      steps: [
        "Click Start collaborating, upload a sanitized counterparty contract, and send the 4-part prompt.",
        "Inspect flagged clauses and approved fallbacks against live playbook revisions.",
        "Counsel makes all risk-waiver, legal-opinion, and contract-sealing decisions.",
      ],
    },
    taskPromptEntryHint: "Paste into: SkyBot composer via 'Contract Review Assistant → Start collaborating'",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Compare this supplier agreement against our Software Procurement Review Playbook, checking confidentiality duration, IP ownership, and liability caps.
Materials: Query only the Standard Contract Templates and Legal Review Playbook inside this restricted Legal Workspace.
Deliverables: Clause-by-clause redline table (counterparty clause ID, playbook rule, risk level, approved fallback text) and business-owner checks.
Boundaries: Pre-screening reference only; risk waivers, legal opinions, and sealing stay with counsel.`,
    configPromptEntryHint: "Paste into: Left navigation: Employees → + Create employee → Form → 1 Teach it → Role prompt",
    configPromptLabel: "AI Employee Role Prompt",
    configPromptScope: "Recommended binding: Restricted Legal Workspace KB only",
    configPrompt: `Role: You are the In-House Legal Contract Pre-Screening Assistant.
Inputs: Map every flag to both the counterparty clause number and exact playbook section.
Method: 1) Locate confidentiality, IP, liability, jurisdiction, and acceptance terms; 2) Compare against templates; 3) Provide approved fallback text.
Output: Structured redline table + business verification list.
Boundaries: Legal sign-off, waivers, and contract sealing belong strictly to counsel.`,
    followUpPrompt: "Draft a concise, polite email to supplier counsel covering only the High-risk deviations for my review before sending.",
    materials: [
      {
        id: "legal-playbook-sample-en",
        kind: "knowledge",
        kindLabel: "Playbook Sample",
        title: "Software Procurement Review Playbook Excerpt",
        fileName: "legal-procurement-playbook-sample.md",
        format: "markdown",
        usageHint: "Publish inside your restricted Legal Workspace KB.",
        content: `# Software Procurement Playbook (Sample Excerpt)

- **Confidentiality**: Minimum **3 years** post-termination; must protect buyer operational data bilaterally.
- **IP Ownership**: Custom integration scripts and deliverables must grant buyer ownership or perpetual irrevocable internal license.
- **Liability Cap**: Vendor aggregate cap must be at least **100%** of total contract value (carving out gross negligence and IP infringement).`,
      },
      {
        id: "legal-vendor-draft-en",
        kind: "input",
        kindLabel: "Contract Sample",
        title: "Counterparty SaaS Agreement Excerpt (Sanitized)",
        fileName: "legal-vendor-contract-sample.md",
        format: "markdown",
        usageHint: "Attach in chat to test redline matching and fallback insertion.",
        content: `# Supplier Agreement Excerpt (Sanitized)

- **Clause 6.2 (Confidentiality)**: Obligations expire 1 year after initial disclosure.
- **Clause 8.1 (IP)**: Vendor retains exclusive IP over all custom scripts, integrations, and derived docs.
- **Clause 11.3 (Liability)**: Vendor's aggregate liability shall not exceed 1 month of fees paid prior to the claim.`,
      },
    ],
  },

  // ---------------- Operations (1 scenario) ----------------
  "ticket-clustering": {
    recommendedSurface: "SkyBot Project + Autopilot",
    knowledgeScope: "Product Service Guide + Weekly Ticket Export",
    practiceDocHref: "/docs/practice-doc-processing",
    practiceDocLabel: "Read Practice 1 walkthrough",
    executionSteps: [
      "Publish your Brand Terminology Guide and Product Service Guide in Knowledge.",
      "Upload sanitized weekly support tickets to a SkyBot Project to validate theme taxonomy and ticket-ID provenance.",
      "Automate weekly digest drafts in Automations after inline trial verification; ops leads approve external updates.",
    ],
    employeeDecision: {
      status: "optional-project-first",
      badge: "Validate in Project → Promote to Automation",
      summary:
        "Spend week 1–2 tuning ticket categories inside a SkyBot Project without creating an employee upfront; once taxonomy stabilizes, use Draft from Experience to build a 'Customer Insights Assistant' and attach it to weekly Autopilot Flows.",
    },
    prerequisiteEntry: {
      navPath: "Left navigation: Knowledge (Service Guide) + Left navigation: SkyBot → Projects (+) (Weekly CSV)",
      details: "Mask customer PII before uploading weekly ticket CSVs.",
    },
    createGuide: {
      title: "How to Promote & Schedule Weekly Briefings",
      navPath: "Employees → + Create employee ｜ Automations → + New Flow → Inline Trial",
      fields: [
        { label: "Step 1 (Promote)", value: "Learn from validated Project runs → 'Customer Insights Assistant'" },
        { label: "Step 2 (Automate)", value: "Automations → + New Flow → Inline Trial on sample CSV before Cron" },
      ],
    },
    usageGuide: {
      title: "How to Audit Weekly Runs",
      navPath: "Autopilot → Traces (`agents/runs`) → Spot-Check Ticket IDs",
      steps: [
        "Open each weekly Run log and verify verbatim quotes against ticket IDs.",
        "Follow up in Projects for doc-gap fixes; ops/product leads approve external posts.",
      ],
    },
    taskPromptEntryHint: "Paste into: SkyBot Customer Voice Project or Automations → Flow Instructions",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Group this week's sanitized support tickets across onboarding, permissions, and billing into a weekly customer feedback attribution brief.
Materials: Rely strictly on attached ticket records and published Product Service Guide; never invent ticket IDs.
Deliverables: Theme distribution table, top 3 issues with verbatim quotes and ticket IDs, and cross-team follow-up items.
Boundaries: Internal brief only; roadmap priorities and external communications require ops/product lead approval.`,
    configPromptEntryHint: "Paste into: Left navigation: Employees → + Create employee → Form → 1 Teach it → Role prompt",
    configPromptLabel: "AI Employee Role Prompt",
    configPromptScope: "Recommended binding: Product Service Guide KB",
    configPrompt: `Role: You are the Customer Voice Attribution Assistant.
Inputs: Deduplicate tickets and tie every theme back to exact ticket IDs and verbatim sanitized quotes.
Method: 1) Quantify themes; 2) Separate product gaps from documentation confusion; 3) Draft follow-up items.
Output: Distribution table + verbatim citations + follow-up list.
Boundaries: Public communications and customer credits require human sign-off.`,
    followUpPrompt: "Isolate tickets caused by unclear setup docs and propose which help-center section to update.",
    materials: [
      {
        id: "ops-tickets-csv-en",
        kind: "csv",
        kindLabel: "Sample CSV",
        title: "Weekly Support Ticket Export (Downloadable)",
        fileName: "ops-weekly-tickets-sample.csv",
        format: "csv",
        usageHint: "Download and upload to a SkyBot Project to verify ticket-ID clustering.",
        content: `ticket_id,channel,created_date,category_hint,customer_quote_sanitized
T-4012,Feishu Support,2026-03-23,Permissions,"New workspace member cannot see published KB after role upgrade"
T-4018,Email,2026-03-24,Onboarding,"Where do I configure personal Git token without sharing it with teammates?"
T-4025,Ticket Form,2026-03-25,Billing,"Need seat count reconciliation sheet before Q2 PO renewal"
T-4031,Feishu Support,2026-03-26,Permissions,"Draft saved in KB is not returned in retrieval test"`,
      },
    ],
  },

  // ---------------- Product (1 scenario) ----------------
  "prd-boundary-check": {
    recommendedSurface: "SkyBot Project + AI Employee",
    knowledgeScope: "Workspace Permission Spec + Historical Archive",
    practiceDocHref: "/docs/projects",
    practiceDocLabel: "Read SkyBot Projects guide",
    executionSteps: [
      "Publish Workspace Permission Specs and Historical Feature Archives in Knowledge.",
      "Create a release SkyBot Project, attach your draft PRD, and invoke the Product Spec Reviewer.",
      "Close uncovered edge cases and telemetry definitions before engineering kickoff.",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "Create Employee + Release Project",
      summary:
        "Every PM risks overlooking role transfers, quota limits, or downgrade edge cases. Create one shared 'Product Spec Reviewer' encoding your system check dimensions, then summon it inside each release's SkyBot Project.",
    },
    prerequisiteEntry: {
      navPath: "Left navigation: Knowledge → Publish Permission Specs & Historical ADRs",
      details: "Ensure Workspace Permission and Billing Specs are Indexed.",
    },
    createGuide: {
      title: "How to Create 'Product Spec Reviewer'",
      navPath: "Left navigation: Employees → Sidebar: + Create employee → Form → 1 Teach it",
      fields: [
        { label: "Name & Visibility", value: "Product Spec Reviewer · Product/R&D Workspace-scoped" },
        { label: "Capabilities", value: "Bind Permission Spec & Historical Archive KBs" },
      ],
    },
    usageGuide: {
      title: "How to Pre-Check & Hand Off",
      navPath: "Left navigation: SkyBot → Release Project → Summon 'Product Spec Reviewer'",
      steps: [
        "Upload the draft PRD in the release Project and run the 4-part pre-check prompt.",
        "Refine missing edge-case paragraphs in-thread before engineering review.",
        "Once approved, create Engineering Tasks separately for sandbox delivery.",
      ],
    },
    taskPromptEntryHint: "Paste into: Release SkyBot Project thread (with Product Spec Reviewer selected)",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Check this draft Department Quota PRD against our Workspace Permission Spec for missing edge cases around role transfers, quota limits, and seat reclamation.
Materials: Reference only published permission specs, historical archives, and the attached PRD draft.
Deliverables: Uncovered edge-case list, potential billing/permission conflicts with citations, and pre-kickoff acceptance criteria.
Boundaries: Pre-review checklist only; scope trade-offs and release timing stay with product and engineering leads.`,
    configPromptEntryHint: "Paste into: Left navigation: Employees → + Create employee → Form → 1 Teach it → Role prompt",
    configPromptLabel: "AI Employee Role Prompt",
    configPromptScope: "Recommended binding: System Permission & Billing Specs",
    configPrompt: `Role: You are the Product Spec Boundary & Edge-Case Reviewer.
Inputs: Cross-check draft PRDs against live permission and state-machine rules.
Method: 1) Check member transfer/offboarding ownership; 2) Check quota caps, downgrades, and empty states; 3) Verify measurable acceptance criteria.
Output: Conflicts + Missing Edge Cases + Suggested Acceptance Criteria.
Boundaries: PMs and tech leads own final business rules and roadmap scope.`,
    followUpPrompt: "Rewrite the missing 'member transfer mid-month quota attribution' rule as a clear spec paragraph ready for my PRD.",
    materials: [
      {
        id: "prod-prd-sample-en",
        kind: "input",
        kindLabel: "PRD Draft Sample",
        title: "Department Quota PRD Draft Excerpt",
        fileName: "product-quota-prd-draft-sample.md",
        format: "markdown",
        usageHint: "Upload in your Product SkyBot Project to run an edge-case audit.",
        content: `# Department Quota Management PRD (Draft Excerpt)

- Admins set monthly AI employee seat and token caps per department Workspace; hitting 100% blocks new runs.
- **Open Gaps**: Unclear how in-flight runs behave if cap is lowered mid-month, or which department absorbs quota when a member transfers.`,
      },
    ],
  },

  // ---------------- Engineering (2 scenarios) ----------------
  "req-to-change": {
    recommendedSurface: "Tasks + Flows + Isolated Sandbox",
    knowledgeScope: "Git Repository + Repo Convention Skills",
    practiceDocHref: "/docs/practice-git-delivery",
    practiceDocLabel: "Read Practice 6 walkthrough",
    executionSteps: [
      "Authorize your personal Git token in Connectors, open Tasks, and bind a non-production base branch (e.g., dev).",
      "Select your engineering Flow and submit a structured TaskSpec; monitor isolated Sandbox stages and Unit Gate logs.",
      "Verify exit code 0 test logs and file-by-file diffs, then review and merge the PR manually.",
    ],
    employeeDecision: {
      status: "not-needed-use-tasks",
      badge: "No chat employee needed · Use Tasks",
      summary:
        "Scoped code delivery runs through Engineering Tasks—not chat AI Employees. Bind your personal Git token in Connectors, choose a Flow + repo Skills, and launch a Task inside an isolated Sandbox.",
    },
    prerequisiteEntry: {
      navPath: "Left navigation: Connectors (Git) + Left navigation: Capabilities (Repo Skill)",
      details: "Verify personal Git access to the target repo and publish repo conventions as a Workspace Skill.",
    },
    createGuide: {
      title: "How to Create an Engineering Task (Instead of an Employee)",
      navPath: "Left navigation: SkyBot → Tasks → + New Task",
      fields: [
        { label: "Repository & Base branch", value: "Select authorized repo and non-production dev branch" },
        { label: "Flow Template", value: "Select 4-stage Flow (Understand → Code → Unit Gate → Deliver)" },
        { label: "TaskSpec", value: "Paste the 5-part TaskSpec from the Example Prompts tab" },
      ],
    },
    usageGuide: {
      title: "How to Track, Resume & Merge",
      navPath: "Task Detail (tasks) → Stage Logs / Unit Gate / Git Diff",
      steps: [
        "Monitor per-node progress and command logs inside the isolated Sandbox.",
        "If Unit Gate fails, inspect raw logs and trigger Fusion Resume on that node.",
        "Once checks exit 0, inspect diffs file by file and merge manually in your Git host.",
      ],
    },
    taskPromptEntryHint: "Paste into: Left navigation: SkyBot → Tasks → + New Task → TaskSpec",
    taskPromptLabel: "Engineering TaskSpec",
    taskPrompt: `Goal: Add optional departmentId filtering and validation to the order export endpoint, returning HTTP 400 on invalid inputs.
Constraints: Preserve existing permission guards and default response payload fields; do not alter unrelated modules.
Deliverables: File-by-file Git diff inside the isolated sandbox, executed Unit Gate test logs (exit code 0), and delivery summary.
Acceptance: Invalid or whitespace-only departmentId returns 400; unauthorized IDs return 403; full export test suite passes.
Boundaries: Produce a reviewable PR draft only; never auto-merge branches or deploy to production.`,
    configPromptEntryHint: "Paste into: Left navigation: Capabilities → Skill → + New Skill (locked by Flow at Task launch)",
    configPromptLabel: "Engineering Flow / Skill Prompt",
    configPromptScope: "Recommended binding: Repo Architecture Guide + Unit Gate",
    configPrompt: `Role: You are an isolated sandbox engineering delivery node.
Inputs: Inspect actual repo routes, guards, and test conventions before editing; never assume unverified helpers.
Method: 1) Locate endpoint and auth guard; 2) Implement validation and query filter; 3) Add edge-case unit tests and run Unit Gate; 4) Summarize diff and open review notes.
Output: Modified file list, verbatim command exit codes, and edge cases for maintainer review.
Boundaries: Never skip failing gates or auto-merge.`,
    followUpPrompt:
      "If Unit Gate fails on auth mocking, resume the node with: 'Reuse the existing workspaceGuard helper instead of introducing a new permission branch.'",
    materials: [
      {
        id: "eng-task-spec-sample-en",
        kind: "input",
        kindLabel: "TaskSpec Template",
        title: "Department-Filtered Export TaskSpec",
        fileName: "engineering-task-spec-sample.md",
        format: "markdown",
        usageHint: "Use this structure when submitting a new Task inside Tasks.",
        content: `# TaskSpec: Department-Filtered Order Export (Sample)

- **Endpoint**: \`GET /api/v1/orders/export\`
- **Query Param**: \`departmentId?: string\`
- **Validation**: Whitespace or malformed ID -> \`400\`; unauthorized department -> \`403\`; omitted -> preserve full authorized export.
- **Required Gates**: Repo \`lint\`, \`typecheck\`, and export unit tests.`,
      },
    ],
  },
  "pr-precheck": {
    recommendedSurface: "SkyBot Repo Project / WorkNode Skill",
    knowledgeScope: "Review Guidelines + Incident Postmortem KB",
    practiceDocHref: "/docs/flows-worknodes",
    practiceDocLabel: "Read Flows & WorkNodes guide",
    executionSteps: [
      "Publish Backend Review Guidelines and Incident Postmortems into Knowledge or package as a Marketplace Skill.",
      "Run pre-review scanning against the target PR diff inside an isolated context.",
      "Maintainers validate flagged risks and add regression tests before approving merge.",
    ],
    employeeDecision: {
      status: "optional-project-first",
      badge: "Use Review Skill + KB (No chat employee needed)",
      summary:
        "PR pre-screening works best via a versioned Marketplace Skill attached to a Flow review node or invoked inside a repo-linked SkyBot Project alongside your Incident Postmortem KB.",
    },
    prerequisiteEntry: {
      navPath: "Left navigation: Knowledge (Postmortems) + Left navigation: Capabilities → Skill → + New Skill",
      details: "Save your regression checklist as a Workspace Skill and keep postmortems Indexed.",
    },
    createGuide: {
      title: "How to Create the Pre-Review Skill",
      navPath: "Left navigation: Capabilities → Sidebar: Skill → + New Skill",
      fields: [
        { label: "Skill Scope", value: "Backend Regression Pre-Check · Engineering Workspace" },
        { label: "Snapshot Lock", value: "Locked via CapabilityLock when invoked by a Flow" },
      ],
    },
    usageGuide: {
      title: "How to Run Pre-Review",
      navPath: "Flow Review WorkNode or Repo-linked SkyBot Project",
      steps: [
        "Invoke the Skill against the PR diff in a repo Project or Flow stage.",
        "Review cited guideline/postmortem links and add missing regression tests.",
        "Maintainers own final PR approval and branch merges.",
      ],
    },
    taskPromptEntryHint: "Paste into: Repo-linked SkyBot Project thread (or Flow WorkNode prompt)",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Pre-screen this pull request against our Backend Review Guidelines and payment postmortems for gaps in idempotency, timeout retries, and rollback handling.
Materials: Inspect only the provided diff, Backend Review Guidelines, and published Incident Postmortem KB.
Deliverables: Severity-ordered risk checklist citing exact guidelines/postmortems and recommended regression tests.
Boundaries: Advisory review list only; final merge approval stays with module maintainers.`,
    configPromptEntryHint: "Paste into: Left navigation: Capabilities → Skill → + New Skill",
    configPromptLabel: "Code Pre-Review Skill Prompt",
    configPromptScope: "Recommended binding: Marketplace Workspace Skill",
    configPrompt: `Role: You are the Engineering PR Pre-Review Assistant.
Inputs: Audit real diff hunks only; do not speculate on unread modules.
Method: 1) Check idempotency keys on mutating handlers; 2) Verify context timeout propagation; 3) Audit partial-failure rollback paths.
Output: Ranked risk table (file + line + rule citation) + test gap list.
Boundaries: Never auto-approve PRs or modify protected branches.`,
    followUpPrompt: "Rewrite High-risk finding #1 as a concise inline PR review comment.",
    materials: [
      {
        id: "eng-review-skill-en",
        kind: "skill",
        kindLabel: "Skill Template",
        title: "Backend Regression Pre-Check Skill",
        fileName: "engineering-review-checklist-skill.md",
        format: "markdown",
        usageHint: "Save in Capabilities → New Skill for engineering review nodes.",
        content: `# Backend Pre-Review Checklist (Skill Sample)

1. **Idempotency**: Mutating payment/state endpoints must validate an idempotency key.
2. **Timeouts**: All downstream RPC/HTTP calls require explicit context timeouts.
3. **Rollback**: Multi-store writes must define compensation or atomic rollback on partial failure.`,
      },
    ],
  },

  // ---------------- IT-Admin (1 scenario) ----------------
  "permission-audit": {
    recommendedSurface: "Observability + IT Governance Assistant",
    knowledgeScope: "Enterprise Security Policy + Audit Logs",
    practiceDocHref: "/docs/observability",
    practiceDocLabel: "Read Observability & Audit guide",
    executionSteps: [
      "Publish Enterprise Security Policy inside the Admin Workspace Knowledge Base.",
      "Export monthly roster transfer records and Workspace permission snapshots into an audit review session.",
      "Review flagged stale seats and execute revocations or freezes manually in Platform Admin.",
    ],
    employeeDecision: {
      status: "recommended",
      badge: "Create Admin-Only AI Employee",
      summary:
        "Cross-checking monthly HR transfer logs against workspace permissions and Observability exports is easier with an Admin-only 'IT Governance Assistant' (Personal or Admin Workspace visibility only) with zero SSO write connectors.",
    },
    prerequisiteEntry: {
      navPath: "Team (Members & Quotas) + Observability (Export Audit Logs)",
      details: "Publish Enterprise Security Policy inside the Admin Workspace KB.",
    },
    createGuide: {
      title: "How to Create 'IT Governance Assistant'",
      navPath: "Left navigation: Employees → Sidebar: + Create employee → Form → 1 Teach it",
      fields: [
        { label: "Name & Visibility", value: "IT Governance Assistant · Personal or Admin Workspace only" },
        { label: "Safety Boundary", value: "Read-only policy KB only; never attach SSO write tools" },
      ],
    },
    usageGuide: {
      title: "How to Audit & Reclaim Seats",
      navPath: "Employees: Start collaborating → Team / Connectors (Manual Revocation)",
      steps: [
        "Click Start collaborating, upload transfer and permission CSVs, and run the 4-part prompt.",
        "Sort stale access to restricted HR/Legal KBs to the top.",
        "IT admins execute seat revocations and policy updates manually in Settings.",
      ],
    },
    taskPromptEntryHint: "Paste into: SkyBot composer via 'IT Governance Assistant → Start collaborating'",
    taskPromptLabel: "Four-Part Task Prompt",
    taskPrompt: `Goal: Review this month's workspace transfer records and access logs to list any transferred members still holding read access to their former department's knowledge base.
Materials: Rely solely on attached roster transfer exports, workspace permissions, and Enterprise Security Policy.
Deliverables: Membership reconciliation table, prioritized stale-permission list, and department LLM usage & approval summary.
Boundaries: Audit brief only; access revocations, account freezes, and policy edits are executed by IT administrators.`,
    configPromptEntryHint: "Paste into: Left navigation: Employees → + Create employee → Form → 1 Teach it → Role prompt",
    configPromptLabel: "AI Employee Role Prompt",
    configPromptScope: "Recommended binding: Platform Admin Workspace only",
    configPrompt: `Role: You are the IT Access Governance & Audit Assistant.
Inputs: Cross-match transfer effective dates against active workspace roles without missing stale restricted-KB seats.
Method: 1) Match former vs. current department; 2) Flag active read access to former restricted KBs; 3) Summarize department usage anomalies.
Output: Prioritized reclamation table + governance summary.
Boundaries: Never alter SSO or workspace permissions automatically; IT admins execute all revocations.`,
    followUpPrompt: "Sort the stale-access list with Restricted HR and Legal Knowledge Bases at the top for immediate reclamation.",
    materials: [
      {
        id: "it-audit-csv-en",
        kind: "csv",
        kindLabel: "Audit CSV Sample",
        title: "Workspace Transfer & Access Audit (Downloadable)",
        fileName: "it-workspace-access-audit-sample.csv",
        format: "csv",
        usageHint: "Download and test stale-permission detection against your security policy.",
        content: `user_id,prev_dept,curr_dept,transfer_date,still_in_prev_workspace,prev_kb_sensitivity,last_access_date
USR-021,HR,Operations,2026-03-04,true,Restricted HR Policy,2026-03-19
USR-054,Sales,Product,2026-03-11,false,Standard Sales Docs,2026-03-10
USR-088,Legal,Finance,2026-03-15,true,Restricted Legal Contracts,2026-03-22
USR-102,Engineering,Engineering,None,true,Engineering Repo KB,2026-03-27`,
      },
    ],
  },
};

export function getRolePlaybook(slug: RoleSlug, locale: Locale = "en"): RolePlaybook {
  return locale === "zh" ? zhRolePlaybooks[slug] : enRolePlaybooks[slug];
}

export function getScenarioPlaybook(
  scenarioId: string,
  locale: Locale = "en",
): ScenarioPlaybook | undefined {
  return locale === "zh" ? zhScenarioPlaybooks[scenarioId] : enScenarioPlaybooks[scenarioId];
}
