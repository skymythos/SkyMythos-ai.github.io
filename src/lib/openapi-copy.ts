export const zhText: Record<string, string> = {
  "Managed Agents": "托管智能体",
  Automation: "自动化",
  Knowledge: "知识",
  Platform: "平台",
  Members: "成员",
  Credentials: "凭据",
  OIDC: "OIDC",

  "Reference subset of native Harness APIs that accept workspace OpenAPI keys. Version 1.0.0 identifies the source API contract. Keys are scoped to a workspace and to authorized resources. The installed edition and configuration determine availability.":
    "本规范列出支持工作区 OpenAPI 密钥的部分 Harness 原生接口。版本 1.0.0 标识源 API 契约。密钥受工作区和资源授权范围限制。接口可用性取决于所安装的版本和配置。",
  "Example URL. Replace it with the URL of your Harness deployment.":
    "示例地址，请替换为你的 Harness 部署地址。",
  "Request and inspect Automation Flow runs.": "发起并查询自动化流程运行。",
  "Import, search, and read knowledge.": "导入、检索和读取知识。",
  "Create sessions and exchange events with Managed Agents.": "创建会话并与托管智能体交换事件。",
  "Request an Automation Flow run": "触发自动化流程",
  "Requires automation:runs:create for the published Flow. A 202 response acknowledges an asynchronous request. Check the receipt for progress. Reusing the same idempotency key with the same request returns the existing receipt.":
    "需要已发布流程的 automation:runs:create 权限。HTTP 202 表示异步请求已受理。请查询回执了解进度。对相同请求复用同一幂等键会返回已有回执。",
  "Request accepted. A replay returns Idempotency-Replayed as true.":
    "请求已受理。重放时返回 Idempotency-Replayed: true。",
  "Get a Flow run request receipt": "查询流程请求回执",
  "Requires automation:runs:create for the Flow. requestId is the idempotency key used to create the request.":
    "需要该流程的 automation:runs:create 权限。requestId 是创建请求时使用的幂等键。",
  "Current request receipt.": "当前请求的回执。",
  "Get an Automation run": "查询自动化运行",
  "Requires automation:runs:read for the Flow.": "需要该流程的 automation:runs:read 权限。",
  "Run state and output.": "运行状态与输出。",
  "List Automation runs": "列出自动化运行",
  "Requires automation:runs:read for the returned Flows. Use the returned nextCursor as before to request the next page.":
    "需要返回结果中各流程的 automation:runs:read 权限。将返回的 nextCursor 作为 before 请求下一页。",
  "Repeat to select multiple statuses.": "重复传入以选择多个状态。",
  "Page size. The server default is 200.": "每页数量，服务端默认为 200。",
  "Page of runs.": "分页返回的运行记录。",
  "Import a document into a knowledge sync task": "导入文档到同步任务",
  "Requires knowledge:sync:import for an existing API-type knowledge sync task. Knowledge sync tasks require the Enterprise edition and must be configured and active. externalDocumentId identifies the source document across updates. Idempotency keys are isolated by API key.":
    "需要已有 API 类型知识同步任务的 knowledge:sync:import 权限。知识同步任务需要企业版，且须已配置并启用。externalDocumentId 在更新时标识源文档。幂等键按 API Key 隔离。",
  "Import run result.": "导入运行结果。",
  "Search knowledge": "检索知识",
  "Requires knowledge:bases:search for the target knowledge base. Results are limited to the governed top-100 result window.":
    "需要目标知识库的 knowledge:bases:search 权限。结果限制在受控的前 100 条窗口内。",
  "Search results and exact total within the result window.": "结果窗口内的检索结果和准确总数。",
  "List authorized knowledge bases": "列出已授权知识库",
  "Requires knowledge:bases:search. Returns the authorized knowledge bases.":
    "需要 knowledge:bases:search 权限，返回已授权的知识库。",
  "Knowledge bases and total.": "知识库及总数。",
  "List published documents": "列出已发布文档",
  "Requires knowledge:documents:read for the knowledge base.":
    "需要该知识库的 knowledge:documents:read 权限。",
  "Published documents and total.": "已发布文档及总数。",
  "Get a published document": "查询已发布文档",
  "Published document detail.": "已发布文档详情。",
  "Download a published non-text file": "下载已发布非文本文件",
  "Requires knowledge:documents:read for the knowledge base. If supplied, revisionId must match the current published revision. For text files use knowledgeDocumentGet and read data.content.":
    "需要该知识库的 knowledge:documents:read 权限。若传入 revisionId，必须匹配当前已发布版本。文本文件请使用 knowledgeDocumentGet 并读取 data.content。",
  "Raw file bytes. The Content-Type header identifies the file's media type.":
    "原始文件字节。Content-Type 响应头标识文件的媒体类型。",
  "Text file, missing document or unavailable published revision.":
    "文件为文本、文档不存在或已发布版本不可用。",
  "Create a Managed Agent session": "创建智能体会话",
  "Requires autopilot:sessions:invoke for the published Managed Agent. If workspaceId is omitted, the key's workspace is used.":
    "需要已发布托管智能体的 autopilot:sessions:invoke 权限。省略 workspaceId 时使用密钥所属工作区。",
  "Reuse the same key and input to recover the original session creation receipt for this caller and agent.":
    "对同一调用方和智能体，复用相同幂等键与输入可恢复原始会话创建回执。",
  "Created session.": "创建的会话。",
  "List Managed Agent sessions": "列出智能体会话",
  "Requires autopilot:sessions:read for the Managed Agents. If workspaceId is omitted, the key's workspace is used.":
    "需要托管智能体的 autopilot:sessions:read 权限。省略 workspaceId 时使用密钥所属工作区。",
  "Authorized sessions.": "已授权的会话。",
  "Get a Managed Agent session and events": "查询会话与事件",
  "Requires autopilot:sessions:read for the Managed Agent.":
    "需要该托管智能体的 autopilot:sessions:read 权限。",
  "Session detail and event history.": "会话详情与事件历史。",
  "Send a session event": "发送会话事件",
  "Requires autopilot:sessions:invoke for the Managed Agent.":
    "需要该托管智能体的 autopilot:sessions:invoke 权限。",
  "Updated session.": "更新后的会话。",
  "Stream session events": "订阅会话事件流",
  "Requires autopilot:sessions:read for the Managed Agent. The response is a Server-Sent Events stream.":
    "需要该托管智能体的 autopilot:sessions:read 权限。响应为服务器发送事件（SSE）流。",
  "Session snapshot followed by live events.": "先返回会话快照，再返回实时事件。",
  "Workspace OpenAPI key with the required scope and resource grants.":
    "拥有所需 Scope 和资源授权的工作区 OpenAPI 密钥。",
  "Authentication is required or the supplied key is invalid.": "需要身份认证，或提供的密钥无效。",
  "The key lacks a required scope or resource grant, or its owner is inactive.":
    "密钥缺少所需 Scope 或资源授权，或其所有者已停用。",
  "Request failed. Examples include 401 auth.unauthenticated, 403 openapikey.insufficient_scope, and 409 agent_flows.idempotency_conflict.":
    "请求失败。例如 401 auth.unauthenticated、403 openapikey.insufficient_scope 和 409 agent_flows.idempotency_conflict。",
  "Selected run fields. Additional run details may be returned.": "此处列出部分运行字段，响应可能包含更多运行详情。",
  "Selected published document fields. Additional details may be returned.":
    "此处列出部分已发布文档字段，响应可能包含更多详情。",
  "Selected session fields. Additional details may be returned.": "此处列出部分会话字段，响应可能包含更多详情。",

  "Installation-scoped identity provisioning and recoverable credential delivery. OIDC authenticates people; this API token never authorizes inference.":
    "按安装实例隔离的身份分配与可恢复凭据交付。OIDC 用于用户身份认证。此 API Token 不能授权模型推理。",
  "Supported contract and operation names.": "支持的契约及操作名称。",
  "Requires an active managed administrator. Uses a dedicated project per installation, separate from all personal keys.":
    "需要活跃的受管管理员。每个安装实例使用专属项目，与所有个人 Key 分离。",
  "Public login availability without secrets.": "公开登录可用状态，不包含密钥。",
  "Sets a browser-bound HttpOnly transaction cookie and redirects to the configured provider.":
    "设置与浏览器绑定的 HttpOnly 事务 Cookie，并重定向到已配置的身份提供方。",
  "Creates the ordinary native refresh session and redirects to the console; never returns tokens in URLs.":
    "创建原生刷新会话并重定向到控制台。不会在 URL 中返回 Token。",
  "A distinct integration token scoped to one configured installation and issuer.":
    "独立的集成 Token，限定于一个已配置的安装实例和 issuer。",
  "Must equal subject.": "必须等于 subject。",
  "Must exactly match the configured issuer.": "必须与配置的 issuer 完全一致。",
  "Opaque native account identifier.": "不透明的原生账号标识符。",
  "Sensitive recoverable delivery; never log or expose to a browser.":
    "敏感凭据可再次交付。不要写入日志或暴露给浏览器。",
  "Stable identifier of the currently delivered key.": "当前交付密钥的稳定标识符。",
  "The installation-bound member; an email collision rejects automatic linking.":
    "绑定到安装实例的成员。邮箱冲突时拒绝自动关联。",
  "Same current key after a lost response; ensure never invokes key rotation. Cache-Control is no-store.":
    "响应丢失后返回相同的当前 Key。ensure 不会轮换密钥。Cache-Control 为 no-store。",
  "Permission or validation failure, missing binding, or unavailable dependency. HTTP 503 means propagation is pending after a committed mutation; repeat the same ensure.":
    "权限或校验失败、绑定缺失，或依赖不可用。HTTP 503 表示变更已提交但同步待完成。请重试相同的 ensure 请求。",

  "Get integration capabilities": "查询集成能力",
  "Return the integration contract version, catalog version, and available operation names for the configured installation.":
    "返回已配置安装实例的集成契约版本、目录版本和可用操作名称。",
  "Create or update a member": "创建或更新成员",
  "Create or update an installation-bound member. The external_id must equal subject, and issuer must match the configured issuer.":
    "创建或更新绑定到安装实例的成员。external_id 必须等于 subject，issuer 必须与配置值一致。",
  "Get a member": "查询成员",
  "Look up an installation-bound member by external_id.": "按 external_id 查询绑定到安装实例的成员。",
  "Deliver member key": "交付成员密钥",
  "Deliver the current personal API key for a member identified by external_id. Retrying does not rotate the key.":
    "交付 external_id 指定成员当前的个人 API Key。重试不会轮换密钥。",
  "Create or reuse project key": "创建或复用项目密钥",
  "Get OIDC login status": "查询 OIDC 登录状态",
  "Return whether OIDC login is enabled and its login URL without exposing secrets.":
    "返回 OIDC 登录是否启用及登录地址，不暴露密钥。",
  "Start OIDC login": "开始 OIDC 登录",
  "Start OIDC browser login, set a browser-bound HttpOnly transaction cookie, and redirect to the configured identity provider.":
    "启动 OIDC 浏览器登录，设置与浏览器绑定的 HttpOnly 事务 Cookie，然后重定向到已配置的身份提供方。",
  "Complete OIDC login": "完成 OIDC 登录",
  "Complete OIDC browser login using state and code, create a native session, and redirect to the console.":
    "使用 state 和 code 完成 OIDC 浏览器登录，创建原生会话并重定向到控制台。",
};

export const lyraOperations: Record<string, { tag: string; summary: string; description: string }> = {
  integrationCapabilities: {
    tag: "Platform",
    summary: "Get integration capabilities",
    description: "Return the integration contract version, catalog version, and available operation names for the configured installation.",
  },
  ensureIntegrationMember: {
    tag: "Members",
    summary: "Create or update a member",
    description: "Create or update an installation-bound member. The external_id must equal subject, and issuer must match the configured issuer.",
  },
  getIntegrationMember: {
    tag: "Members",
    summary: "Get a member",
    description: "Look up an installation-bound member by external_id.",
  },
  ensureIntegrationCredential: {
    tag: "Credentials",
    summary: "Deliver member key",
    description: "Deliver the current personal API key for a member identified by external_id. Retrying does not rotate the key.",
  },
  ensureIntegrationPlatformCredential: {
    tag: "Credentials",
    summary: "Create or reuse project key",
    description: "Requires an active managed administrator. Uses a dedicated project per installation, separate from all personal keys.",
  },
  oidcConfiguration: {
    tag: "OIDC",
    summary: "Get OIDC login status",
    description: "Return whether OIDC login is enabled and its login URL without exposing secrets.",
  },
  beginOIDCLogin: {
    tag: "OIDC",
    summary: "Start OIDC login",
    description: "Start OIDC browser login, set a browser-bound HttpOnly transaction cookie, and redirect to the configured identity provider.",
  },
  completeOIDCLogin: {
    tag: "OIDC",
    summary: "Complete OIDC login",
    description: "Complete OIDC browser login using state and code, create a native session, and redirect to the console.",
  },
};

export const schemaTitles: Record<string, [string, string]> = {
  ErrorEnvelope: ["Error response", "错误响应"],
  FlowReceiptEnvelope: ["Flow receipt response", "流程回执响应"],
  FlowReceipt: ["Flow request receipt", "流程请求回执"],
  Run: ["Automation run", "自动化运行"],
  RunEnvelope: ["Automation run response", "自动化运行响应"],
  RunListEnvelope: ["Automation runs response", "自动化运行列表响应"],
  SyncRunEnvelope: ["Knowledge import response", "知识导入响应"],
  KnowledgeListEnvelope: ["Knowledge list response", "知识列表响应"],
  Document: ["Published document", "已发布文档"],
  DocumentEnvelope: ["Published document response", "已发布文档响应"],
  DocumentListEnvelope: ["Published documents response", "已发布文档列表响应"],
  Session: ["Managed Agent session", "托管智能体会话"],
  SessionEnvelope: ["Session response", "会话响应"],
  SessionListEnvelope: ["Session list response", "会话列表响应"],
  SessionDetailEnvelope: ["Session and events response", "会话与事件响应"],
  Envelope: ["Integration response", "集成响应"],
  MemberInput: ["Member input", "成员输入"],
  Member: ["Member", "成员"],
  Credential: ["Delivered credential", "已交付凭据"],
};
