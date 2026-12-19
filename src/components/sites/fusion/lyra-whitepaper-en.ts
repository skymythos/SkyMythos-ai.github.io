import type { LyraWhitepaperData } from "./lyra-whitepaper-types";

export const enLyraWhitepaperData: LyraWhitepaperData = {
  locale: "en",
  cover: {
    brandLabel: "SkyMythos.ai · Lyra Gateway",
    title: "Lyra Gateway Product Whitepaper",
    subtitle: "Unified Multi-Model Access, Smart Orchestration & Real-Time Spend Governance",
    tagline:
      "Open-Source (AGPL-3.0-only) · Maintained by SkyMythos.ai · Eliminate Key Sprawl and Vendor Lock-In with Deterministic Budget Control",
    publisherLabel: "Maintained by",
    publisherValue: "SkyMythos.ai Product & Architecture Team",
    dateLabel: "Edition / Date",
    dateValue: "v1.0 Product Whitepaper · December 2026",
    audienceLabel: "Audience",
    audienceValue: "CTOs, VP Engineering, AI Product Leaders, Platform Architects, IT Security & FinOps",
    copyright: "© 2026 SkyMythos.ai · Lyra Gateway Product Whitepaper (AGPL-3.0-only)",
    domainBadge: "skymythos.ai/ai-gateway/whitepaper · 16-Page Product Edition",
  },
  toc: {
    eyebrow: "CONTENTS",
    title: "Table of Contents",
    chapters: [
      {
        chapterNum: "01",
        title: "Chapter 01 · Multi-Model Challenges & Product Philosophy",
        page: 3,
        items: [
          { label: "1.1 Five Business & Governance Friction Points of Direct Vendor Calls", page: 3 },
          { label: "1.2 Product Positioning, Value Equation & Five Design Principles", page: 3 },
          { label: "1.3 Direct Multi-SDK Integrations vs. Lyra Gateway Comparison", page: 4 },
          { label: "1.4 Unified Console Overview & Five-Step Team Onboarding (Figure 1)", page: 4 },
        ],
      },
      {
        chapterNum: "02",
        title: "Chapter 02 · Product Architecture, Trust Design & Supplier Ledgers",
        page: 5,
        items: [
          { label: "2.1 Gateway × Orchestration Engine × Control Plane Synergy (Figure 2)", page: 5 },
          { label: "2.2 Four Enterprise IT Assurance Principles", page: 5 },
          { label: "2.3 Streamlined Onboarding Across Leading Foundation Model Vendors", page: 6 },
          { label: "2.4 Positive-Balance Procurement Gate & Console Ledger (Figure 3)", page: 6 },
        ],
      },
      {
        chapterNum: "03",
        title: "Chapter 03 · Cross-Protocol Freedom & Standardized Model Catalog",
        page: 7,
        items: [
          { label: "3.1 One Key Across Major AI Dialects—Preserving Framework Choice", page: 7 },
          { label: "3.2 Self-Describing Model Catalog for Apps & Teams", page: 7 },
          { label: "3.3 Granular Context-Cache Tiering & Zero Privilege Escalation", page: 8 },
          { label: "3.4 Model Catalog Console & Transparent Pricing View (Figure 4)", page: 8 },
        ],
      },
      {
        chapterNum: "04",
        title: "Chapter 04 · Lyra Orchestration: From Single Calls to Compound Intelligence",
        page: 9,
        items: [
          { label: "4.1 No-Code Model Authoring, Version Traceability & Live Rollouts (Figure 5)", page: 9 },
          { label: "4.2 Two Core Modes: Composition Synthesis vs. Auto Smart Routing", page: 9 },
          { label: "4.3 Cost Transparency Guarantees (Zero Double-Billing & Audit Logs)", page: 10 },
          { label: "4.4 Lyra Execution Detail & Full-Path Trace Replay Console (Figure 6)", page: 10 },
        ],
      },
      {
        chapterNum: "05",
        title: "Chapter 05 · Real-Time Spend Control, Billing & Enterprise SSO",
        page: 11,
        items: [
          { label: "5.1 Synchronous Usage Commits & Hard USD Caps Before Overspend", page: 11 },
          { label: "5.2 Personal & Project-Scoped Key Governance (Figure 7)", page: 11 },
          { label: "5.3 FinOps Day/Month Billing Reports & Role-Scoped Privacy (Figure 8)", page: 12 },
          { label: "5.4 Enterprise SSO Federation & Seamless Harness / Solir Synergy", page: 12 },
        ],
      },
      {
        chapterNum: "06",
        title: "Chapter 06 · Enterprise Scenarios, Rollout Roadmap & Honest Boundaries",
        page: 13,
        items: [
          { label: "6.1 Playbooks I: R&D Key Consolidation & Lyra Security Synthesis (Cases 01–02)", page: 13 },
          { label: "6.2 Playbooks II: Harness SSO Federation & Zero-Rewrite Migration (Cases 03–04)", page: 14 },
          { label: "6.3 Deployment Options, 4-Stage Rollout & 6 Business Acceptance Gates", page: 15 },
          { label: "6.4 Three Honest Product Boundaries & SkyMythos.ai Ecosystem Channels", page: 16 },
        ],
      },
    ],
    readingGuideTitle: "Recommended Reading Paths by Role",
    readingPaths: [
      {
        role: "CTO / Engineering VP",
        focusPages: "Focus on P03–P05, P13–P15",
        summary: "Evaluate enterprise value, four cross-industry case studies, and the 4-stage rollout blueprint.",
      },
      {
        role: "AI Product & App Leads",
        focusPages: "Focus on P06–P10, P14",
        summary: "Explore protocol translation freedom, standardized catalog discovery, and Lyra Composition/Auto modes.",
      },
      {
        role: "IT Security & FinOps",
        focusPages: "Focus on P05, P11–P12, P15–P16",
        summary: "Inspect synchronous billing accuracy, USD caps, SSO isolation, go-live gates, and honest product scope.",
      },
    ],
  },
  chapter1: {
    headerLabel: "CHAPTER 01 · Multi-Model Challenges & Product Philosophy",
    sec1Title: "1.1 Five Business & Governance Friction Points of Direct Vendor Calls",
    sec1Intro:
      "Modern product teams rarely standardize on one model alone: coding demands top reasoning models, long-doc summaries reward cost-efficient tiers, and regulated teams require private clusters. Without a unified gateway foundation, direct multi-vendor wiring breaks across five operational areas (Table 1):",
    chaosTable: {
      headers: ["Governance Gap", "Real Symptom in Direct Calling", "Tangible Impact on Teams & Finance"],
      rows: [
        [
          "1. Vendor Secret Sprawl",
          "Raw provider keys live inside developer laptops, repository .env files, and CI pipelines.",
          "Zero visibility into who ran which request; any staff departure triggers emergency company-wide key rotation.",
        ],
        [
          "2. Siloed SDK & Protocol Lock-In",
          "IDE plugins and agent tools split across OpenAI Chat Completions, Responses, and Anthropic Messages.",
          "Pre-paid vendor supply sits idle behind incompatible API dialects while engineers rewrite SDK shims repeatedly.",
        ],
        [
          "3. Late Alerts & Inaccurate Accounting",
          "Async fire-and-forget log pipelines drop records on restarts or early disconnects.",
          "Monthly supplier invoices fail to reconcile internally, and runaway scripts burn thousands before alerts arrive.",
        ],
        [
          "4. Conflating Makers & Supply Channels",
          "Teams confuse a foundation model's creator with whichever direct or aggregator channel supplies it.",
          "When one supplier account depletes funds or degrades, workflows stall until admins manually rewrite configs.",
        ],
        [
          "5. Consumer Billing Bloat",
          "Generic gateways pack public signup, retail wallets, coupons, and consumer checkout flows into internal tools.",
          "Expanded attack surfaces and cluttered billing tables create friction during enterprise InfoSec reviews.",
        ],
      ],
    },
    sec2Title: "1.2 Product Positioning, Value Equation & Five Design Principles",
    sec2Intro:
      "Maintained as an AGPL-3.0-only open-source project by SkyMythos.ai, Lyra Gateway is purpose-built as self-hosted internal team infrastructure—unified multi-model routing, smart orchestration, and synchronous budget governance in one focused platform:",
    positioningFormulaLabel: "PRODUCT VALUE EQUATION",
    positioningFormulaText:
      "Governed Enterprise AI = (Unified sk-lyra-... Access × Cross-Protocol Asset Reuse × Lyra Synthesis) ÷ (Billing Drift + Secret Exposure)",
    principles: [
      {
        num: "01",
        title: "End-to-End Clarity from Setup to Spend",
        detail: "Keep the workflow unmistakable: connect vendor -> record operational funds -> publish models -> call via managed key -> audit exact spend.",
      },
      {
        num: "02",
        title: "Clean Separation of Admin & Member Scopes",
        detail: "Admins control suppliers, offers, members, and platform totals; members browse approved models, chat, and view strictly their own logs and bills.",
      },
      {
        num: "03",
        title: "Distinct Makers, Supply Channels & Operational Funds",
        detail: "The catalog distinguishes original model creators (owned_by) from runtime procurement suppliers; supplier credits track internal ops funding only.",
      },
      {
        num: "04",
        title: "Real Operational Truth Over Guesswork",
        detail: "Missing price or capacity fields remain explicitly unknown rather than guessed from model names; synchronous commits confirm usage upfront.",
      },
      {
        num: "05",
        title: "Restrained Internal Scope Without Storefront Clutter",
        detail: "Deliberately free of public self-registration, retail user wallets, payment gateways, subscriptions, or consumer invoice storefronts.",
      },
    ],
    sec3Title: "1.3 Direct Multi-SDK Integrations vs. Lyra Gateway Comparison",
    sec3Intro:
      "Table 2 highlights how unifying behind Lyra Gateway (maintained by SkyMythos.ai) elevates security, portability, output quality, and financial discipline:",
    comparisonTable: {
      headers: ["Product Dimension", "Scattered Direct Vendor SDKs", "Lyra Gateway (by SkyMythos.ai)"],
      rows: [
        [
          "Key Custody & Offboarding",
          "Raw vendor secrets sit on employee devices and inside repo configs.",
          "Vendor keys stay encrypted centrally; callers hold fixed sk-lyra-... keys revoked in one click.",
        ],
        [
          "Multi-Tool Compatibility",
          "Apps built for Responses, Chat Completions, or Messages stay siloed.",
          "One key works across all major protocols plus built-in streaming cross-protocol conversion.",
        ],
        [
          "Multi-Model Enhancement",
          "Hand-coded fan-out, failover, and fusion glue inside application repos.",
          "Console-configured Lyra Composition & Auto virtual models accessed transparently by model name.",
        ],
        [
          "Spend Guards & Sync Billing",
          "No upstream credit gating; async logs drop rows during restarts.",
          "Positive supplier credit gating + hard member/key USD limits + synchronous commit confirmation.",
        ],
        [
          "SSO & Stack Readiness",
          "Custom login shims and manual onboarding spreadsheets per tool.",
          "Enterprise SSO ready and natively integrated with SkyMythos Harness and the open-source Solir workbench.",
        ],
      ],
    },
    sec4Title: "1.4 Unified Console Overview & Five-Step Team Onboarding",
    sec4Intro:
      "Lyra Gateway includes an intuitive bilingual (EN/ZH) web console supporting Light, Dark, and System themes. With zero hard-coded default passwords, teams launch securely in five steps: (1) complete one-time unskippable admin setup; (2) add suppliers from built-in presets and log operational credits; (3) import desired models into the shared catalog; (4) issue personal or project sk-lyra-... keys; and (5) review request trends, model cost share, and member spend in the overview (Figure 1):",
    overviewFigure: {
      title: "Console Overview: Spend, Keys & Request Trends",
      paragraphs: [],
      figureFile: "console-overview.png",
      figureAlt: "Lyra Gateway Console Overview Dashboard with enterprise demo data",
      figureCaption: "Figure 1 — Console overview (example data: monthly spend, API keys, and 24-hour request trend)",
      specCards: [
        {
          title: "Turnkey Single-Package Console",
          detail: "The web console ships bundled directly with the gateway control plane—zero separate frontend cluster or hosting setup needed.",
        },
        {
          title: "Secure Unskippable Initialization",
          detail: "Fresh deployments enforce immediate admin creation on first visit rather than shipping vulnerable default credentials.",
        },
        {
          title: "Single-Source Reconciled Metrics",
          detail: "Dashboard curves and breakdowns read straight from settled usage records so executive charts always match billing tables.",
        },
        {
          title: "Role-Adaptive Workspace Experience",
          detail: "Admins manage organization-wide supply and ledgers, while members enjoy a clean workspace with chat, model catalog, and personal stats.",
        },
      ],
    },
    page3Footnotes: [
      "Note 1: Lyra Gateway is an AGPL-3.0-only open-source project actively maintained by SkyMythos.ai.",
      "Note 2: Supplier balances track administrator procurement funding exclusively—distinct from personal quotas or consumer retail wallets.",
    ],
  },
  chapter2: {
    headerLabel: "CHAPTER 02 · Product Architecture, Trust Design & Supplier Ledgers",
    sec1Title: "2.1 Gateway × Orchestration Engine × Control Plane Synergy",
    sec1Intro:
      "To pair low-latency streaming UX with strict financial accuracy, Lyra Gateway separates responsibilities across three cleanly coordinated planes (Figure 2 & Table 3). The high-throughput Gateway routes inference and settles usage synchronously; the standalone Lyra Engine orchestrates multi-model workflows; and the Admin Console owns authoritative accounts, supply ledgers, and billing—keeping routing lookups fast and isolated from database writes:",
    archDiagramCaption: "Figure 2 — Lyra Gateway Product Architecture (High-Speed Gateway × Standalone Lyra Engine × Admin Console)",
    componentsTable: {
      headers: ["Product Plane", "Audience & Primary Focus", "Guarantees Delivered to Organizations"],
      rows: [
        [
          "Unified Inference Gateway",
          "Serves every IDE plugin, CLI, internal app & AI agent framework.",
          "Fast weighted routing, real-time protocol translation, instant USD cap checks & synchronous spend confirmation.",
        ],
        [
          "Lyra Orchestration Engine",
          "Standalone multi-model intelligence engine executing Composition & Auto flows.",
          "Isolated execution keeps main gateway latency predictable while durably recording step-by-step audit reports.",
        ],
        [
          "Admin & Member Console",
          "Unified web portal for platform admins, IT & team members.",
          "Manages members, fixed API keys, vendor procurement balances, model pricing, enterprise SSO & day/month billing.",
        ],
        [
          "Authoritative Store & Hot Cache",
          "Isolated internal state and fast permission projection layer.",
          "Primary records safeguard accounts and finances; cached projections accelerate hot-path checks without widening privileges.",
        ],
      ],
    },
    sec2Title: "2.2 Four Enterprise IT Assurance Principles",
    sec2Intro:
      "Beyond rich features, Lyra Gateway embeds four foundational design assurances that streamline architecture and InfoSec sign-offs:",
    trustCards: [
      {
        badge: "OPEN & AUDITABLE MONOREPO",
        title: "Clean Single-Repo Architecture Without Legacy Bloat",
        detail: "Gateway, orchestration, and admin UI live transparently in one AGPL-3.0-only repository free of unnecessary third-party commerce engines.",
      },
      {
        badge: "FAIL-CLOSED READINESS",
        title: "Self-Protecting Readiness When Configs or Funds Lack",
        detail: "Uninitialized orchestration links or zeroed supplier balances cleanly stop traffic before misrouted calls waste compute or leak half-configured state.",
      },
      {
        badge: "PRIVATE NETWORK ISOLATION",
        title: "Internal Management Planes Never Exposed Publicly",
        detail: "Internal settlement endpoints, databases, and telemetry stay confined to private VPC subnets—only controlled ingress and SSO console routes face users.",
      },
      {
        badge: "OFFLINE-FRIENDLY DELIVERY",
        title: "Reproducible Air-Gapped Builds & Least Privilege",
        detail: "Supports verifiable offline builds for regulated clusters and executes container workloads as non-privileged users.",
      },
    ],
    sec3Title: "2.3 Streamlined Onboarding Across Leading Foundation Model Vendors",
    sec3Intro:
      "Based on systematic evaluation across major AI labs and multi-model aggregators, no upstream requires per-model URL setup—every provider groups endpoints by protocol family under a shared API key. Lyra Gateway models each vendor cleanly with one upstream key and up to three protocol-family base URLs (Table 4):",
    providersTable: {
      headers: ["Supported Vendors / Aggregators", "Onboarding Experience & Protocol Support", "Operational Benefit for Platform Teams"],
      rows: [
        [
          "OpenAI / Anthropic / Google Gemini",
          "Built-in official preset templates pre-populate endpoints and capability schemas.",
          "Paste one upstream API key, sync remote model lists, and import desired offers in seconds.",
        ],
        [
          "DeepSeek / Kimi (Moonshot)",
          "One upstream credential automatically enables both OpenAI & Anthropic protocol endpoints.",
          "Lets Anthropic-native tools (like Claude SDK clients) leverage high-efficiency models effortlessly.",
        ],
        [
          "GLM / MiniMax / StepFun / SiliconFlow",
          "Dedicated presets account for regional and versioned endpoint variants cleanly.",
          "Consolidate fragmented departmental accounts into one governed corporate supply pool.",
        ],
        [
          "Volcengine Ark / Alibaba Bailian / OpenRouter",
          "Unified setup by region, workspace endpoint, or aggregator namespace.",
          "Onboard hundreds of catalog models under a single supplier entry with zero per-model URL sprawl.",
        ],
      ],
    },
    sec4Title: "2.4 Positive-Balance Procurement Gate & Console Ledger",
    sec4Intro:
      "Inside Providers, administrators can poll supported upstream balances with one click or top up operational credit ledgers manually. Offers enter active routing only while the supplier is enabled, credentialed, weighted > 0, and holds a positive credit balance (Figure 3):",
    providersFigure: {
      title: "Providers & Operational Ledgers (Positive-Balance Gate & One-Click Model Import)",
      paragraphs: [],
      figureFile: "providers-ledger.png",
      figureAlt: "Lyra Gateway Providers and Procurement Balance Management View",
      figureCaption: "Figure 3 — Providers (example data: protocols, model counts, balances, and status)",
      specCards: [
        {
          title: "Operational Ledger ≠ Retail Wallet",
          detail: "Strictly reflects remaining vendor operational budgets managed by admins—kept completely separate from consumer deposits or checkout UIs.",
        },
        {
          title: "Automatic Zero-Balance Isolation",
          detail: "Once an upstream supplier depletes its operational balance, routing excludes it automatically to prevent cascading user errors.",
        },
        {
          title: "Selective Import & Transparent Pricing",
          detail: "Inspect upstream model catalogs inside provider details and publish only approved models with clear procurement and internal charge rates.",
        },
        {
          title: "Weighted Multi-Vendor Failover",
          detail: "Back a single logical model slug with multiple funded suppliers weighted for cost control and automated resilience.",
        },
      ],
    },
    page5Footnotes: [
      "Note 3: Weighting and availability adjustments take effect cleanly across logical models via the admin supply catalog.",
    ],
  },
  chapter3: {
    headerLabel: "CHAPTER 03 · Cross-Protocol Freedom & Standardized Model Catalog",
    sec1Title: "3.1 One Key Across Major AI Dialects—Preserving Framework Choice",
    sec1Intro:
      "Teams rarely use identical SDKs: coding tools speak Anthropic Messages, next-gen workflows adopt OpenAI Responses, and internal microservices rely on Chat Completions. Lyra Gateway lets admins expose desired protocol families per model so a single sk-lyra-... key powers four native dialects, Decision routing, managed Web Search, and three seamless streaming converters (Table 5):",
    translationTable: {
      headers: ["Protocol & Conversion Capability", "Value Delivered to Product Teams", "Explicit Operational Boundaries"],
      rows: [
        [
          "Unified Native Proxy (Chat / Responses / Messages / Gemini)",
          "Every tool points at one gateway endpoint with managed personal or project keys.",
          "Gemini routes natively; Decision endpoints activate when explicitly enabled on qualifying offers.",
        ],
        [
          "OpenAI Responses -> Anthropic Messages",
          "Applications built on OpenAI's newest Responses spec tap Anthropic Claude supply seamlessly.",
          "Translates plain-text streaming events on the fly without duplicating client-side offers.",
        ],
        [
          "OpenAI Responses -> Chat Completions",
          "Modern stateful frameworks consume standard Chat Completions supply effortlessly.",
          "Live gateway conversion requires zero changes inside downstream business codebases.",
        ],
        [
          "Anthropic Messages -> Chat Completions",
          "Lets Claude SDKs and coding workflows consume OpenAI-compatible corporate models.",
          "Honest note: buffers upstream output prior to delivering the converted stream; converted streams do not fail over to secondary suppliers.",
        ],
      ],
    },
    sec2Title: "3.2 Self-Describing Model Catalog for Apps & Teams",
    sec2Intro:
      "Downstream apps and workbenches such as Solir and SkyMythos Harness query the standard model list with an authorized API key to discover capabilities, limits, and rates dynamically across any private hostname (Table 6):",
    catalogTable: {
      headers: ["Catalog Attribute", "Product & User Benefit", "Anti-Ambiguity Safety Rule"],
      rows: [
        [
          "Model Creator Provenance (owned_by)",
          "Identifies original model creator (e.g., openai / anthropic / deepseek) separately from procurement channel.",
          "Shows imported creator first, then catalog family, or unknown—never disguising resellers as makers.",
        ],
        [
          "Explicit Protocol Flags (capabilities)",
          "Returns concrete booleans signaling Chat Completions, Responses, or Messages readiness.",
          "Omitted flags signify unknown rather than assumed support; adapter validation remains strict.",
        ],
        [
          "Verified Token Bounds",
          "Aggregates real context_window, max_input_tokens & max_output_tokens across active funded supply.",
          "Unknown or zero limits omit gracefully rather than guessing capacities from model string patterns.",
        ],
        [
          "Clear Rates & Off-Peak Pricing",
          "Publishes per-1M USD headlines, pricing items & optional timezone-aware time-of-day windows.",
          "Missing rates stay distinct from explicit zero-price entries; off-peak deals never masquerade as flat rates.",
        ],
      ],
    },
    sec3Title: "3.3 Granular Context-Cache Tiering & Zero Privilege Escalation",
    sec3Intro:
      "As long-context coding and RAG surge, prompt-cache pricing swings unit costs dramatically. Lyra Gateway protects billing accuracy and access boundaries through four catalog rules:",
    cacheTierCards: [
      {
        badge: "PROTOCOL-SPECIFIC CACHE TIERS",
        title: "Matches Vendor Cache TTL Windows by Executed Dialect",
        detail: "Supports flat cache-write prices or exact TTL tiers—5m & 1h for Anthropic Messages versus 30m & 12h for OpenAI Responses (keeping $0 distinct from unconfigured).",
      },
      {
        badge: "RECONCILIATION INTEGRITY",
        title: "Holds Ambiguous Tier Details Pending Rather Than Guessing",
        detail: "When upstream responses lack consistent TTL breakdown evidence, records remain pending reconciliation instead of fabricating speculative fee splits.",
      },
      {
        badge: "STRICT ACCESS BOUNDARIES",
        title: "Catalog Descriptions Never Widen Key Permissions",
        detail: "Extended metadata enriches authorized discovery only; hidden or unpermitted models remain completely invisible regardless of client query parameters.",
      },
      {
        badge: "CLEAN EMPTY DISCOVERY",
        title: "Empty Model Lists Are Clean and Safe Before Funding",
        detail: "New deployments with zero funded providers—or restricted keys without grants—return a clean empty catalog rather than leaking default global models.",
      },
    ],
    sec4Title: "3.4 Model Catalog Console & Transparent Pricing View",
    sec4Intro:
      "Inside Model List, members filter approved assets effortlessly by vendor, modality (text/image/audio/video), context capacity, and protocol capability alongside clear per-1M token pricing (Figure 4):",
    catalogFigure: {
      title: "Model Catalog (Filters, Providers & Pricing)",
      paragraphs: [],
      figureFile: "model-catalog-v1.png",
      figureAlt: "Lyra Gateway Model Catalog Console with pricing and capability badges",
      figureCaption: "Figure 4 — Model list (example data: filters, providers, and model prices)",
      specCards: [],
    },
    page7Footnotes: [
      "Note 4: Setting empty exposed protocols hides experimental models from team discovery cleanly until supply is production-ready.",
    ],
  },
  chapter4: {
    headerLabel: "CHAPTER 04 · Lyra Orchestration: From Single Calls to Compound Intelligence",
    sec1Title: "4.1 No-Code Model Authoring, Version Traceability & Live Rollouts",
    sec1Intro:
      "High-stakes code reviews, compliance checks, and cost-sensitive pipelines demand more than single-model luck. Lyra Gateway embeds the Lyra Orchestration Engine (Figure 5), enabling admins to author virtual lyra/<slug> models directly in the console so apps unlock compound intelligence without touching SDK code (Table 7):",
    lyraDiagramCaption: "Figure 5 — Lyra Multi-Model Orchestration Flow (Parallel Candidate Synthesis & Adaptive Smart Routing)",
    orchestrationBenefitsTable: {
      headers: ["Product Advantage", "Pain Point Solved", "Experience for Admins & App Teams"],
      rows: [
        [
          "Stable Virtual Model Slugs",
          "Tuning prompts or swapping upstream candidates forced cascading releases across microservices.",
          "Callers pin one clean lyra/<slug> name while admins evolve underlying topologies dynamically.",
        ],
        [
          "Immutable Revision History",
          "Output quality shifted week to week with zero audit trail of active model ensembles.",
          "Every console save stamps a new definition revision so any historical run traces back unambiguously.",
        ],
        [
          "Built-In Console Chat Testing",
          "Testing orchestrated workflows required writing custom CLI scripts before rollout.",
          "Admins and authorized members select lyra/<slug> right in Console Chat and inspect trace hops live.",
        ],
        [
          "Multi-Protocol Text Generation",
          "Different internal clients expect Chat Completions, Responses, or Messages.",
          "Lyra serves synchronous JSON and streaming SSE across all three major text protocols cleanly.",
        ],
      ],
    },
    sec2Title: "4.2 Two Core Modes: Composition Synthesis vs. Auto Smart Routing",
    sec2Intro:
      "Admins select between two complementary orchestration strategies per interface inside the Lyra Models workspace:",
    modesCards: [
      {
        badge: "COMPOSITION MODE · MULTI-MODEL CONSENSUS",
        title: "1 Synthesizer + Up to 4 Concurrent Candidate Models",
        detail: "Built for low-tolerance tasks like architecture audits and compliance checks. Fans requests concurrently to up to four diverse models before one Synthesizer resolves blind spots and merges a higher-confidence final answer (Responses Composition cleanly excludes function tools).",
      },
      {
        badge: "AUTO MODE · COST-PERFORMANCE ROUTING",
        title: "1 Fast Router + Snapshot Supply Pool with Healthy Skip",
        detail: "Ideal for high-volume operational Q&A. Captures eligible funded offerings on save (re-save to include newly added supply), dynamically picks optimal models per prompt, and gracefully skips temporarily unhealthy upstreams.",
      },
    ],
    sec3Title: "4.3 Cost Transparency Guarantees (Zero Double-Billing & Audit Logs)",
    sec3Intro:
      "Finance and engineering leads rightly ask whether multi-model orchestration hides surprise markups or lets callers override budget caps. Lyra establishes four rock-solid assurances:",
    outboxNoticeLabel: "BILLING TRANSPARENCY · ZERO DOUBLE-BILLING COMMITMENT",
    outboxNoticeText:
      "Lyra adds zero hidden surcharge and never charges twice: every candidate and synthesizer hop simply settles once as a standard Gateway model request, while Execution Detail presents a unified cost summary.",
    outboxSpecs: [
      {
        badge: "EXACT SINGLE-SETTLEMENT MATH",
        title: "Pay Strictly for Actual Underlying Model Calls—Once",
        detail: "A 3-candidate + 1-synthesizer run records four itemized usage rows through the gateway; execution reports summarize linked settled spend (showing 0 only while linked billing commits complete).",
      },
      {
        badge: "RESILIENT EXECUTION ARCHIVING",
        title: "Execution Reports Persist Across Restarts Without Loss",
        detail: "Summary traces spool locally to durable storage prior to delivery so brief hiccups replay cleanly without losing step-by-step audit history.",
      },
      {
        badge: "ADMIN BUDGET SUPREMACY",
        title: "Rejects Unauthorized Client Budget Overrides",
        detail: "Client payloads attempting to pass custom per-request hard cost cap parameters are rejected upfront—only console member and key caps govern spending.",
      },
      {
        badge: "CLEAR CONVERSATION BOUNDARIES",
        title: "Caller-Managed History & Live Upstream Visibility",
        detail: "Supports explicit caller-managed conversation history on Responses; catalog presence respects live vendor credit health so outages surface clearly.",
      },
    ],
    sec4Title: "4.4 Lyra Execution Detail & Full-Path Trace Replay Console",
    sec4Intro:
      "After an orchestration, authorized members can review its model, mode, status, start and finish times, token counts, and settled cost; administrators can also inspect platform-wide executions (Figure 6):",
    lyraFigure: {
      title: "Lyra Execution Detail (Status, Tokens & Settled Cost)",
      paragraphs: [],
      figureFile: "lyra-orchestration-detail.png",
      figureAlt: "Lyra Gateway Orchestration Execution Detail Console View",
      figureCaption: "Figure 6 — Lyra execution detail (example data: lyra/code-review-pro status, tokens, and cost)",
      specCards: [],
    },
  },
  chapter5: {
    headerLabel: "CHAPTER 05 · Real-Time Spend Control, Billing & Enterprise SSO",
    sec1Title: "5.1 Synchronous Usage Commits & Hard USD Caps Before Overspend",
    sec1Intro:
      "Budget blowouts almost always start with relaxed 'answer now, log later' queues. Lyra Gateway treats financial accuracy as a primary product contract—completing synchronous usage acknowledgement alongside real-time USD caps (Table 8):",
    settlementTable: {
      headers: ["Usage Scenario", "Synchronous Protection Mechanism", "Guarantee for Engineering & FinOps"],
      rows: [
        [
          "Standard Non-Streaming Calls",
          "Completes response handling and awaits authoritative control-plane billing commit before returning success.",
          "Eliminates async queue losses; reporting failures fail transparently rather than faking unbilled completions.",
        ],
        [
          "Real-Time Streaming (SSE)",
          "Streams body chunks with zero buffer lag for crisp UX, holding only final completion signals until billing commits.",
          "Preserves fast time-to-first-token while locking accurate spend; warns honestly that chunks already sent cannot be unsent if final reporting errors.",
        ],
        [
          "Transient Jitter & Early Drops",
          "Performs bounded idempotent retries against hiccups; drains upstream usage gracefully even when callers disconnect mid-stream.",
          "Prevents unbilled leakage from abandoned sessions while stating clearly that sudden pod crashes have no local replay queue.",
        ],
        [
          "Multi-Tier Hard USD Caps",
          "Enforces positive vendor balances alongside member-level and key-level USD hard spend ceilings upfront.",
          "Stops runaway loops in milliseconds before upstream vendors ever bill over-budget requests.",
        ],
      ],
    },
    sec2Title: "5.2 Personal & Project-Scoped Key Governance",
    sec2Intro:
      "Every team member (including initial admins) and every integrated project owns deterministic, revocable sk-lyra-... keys whose daily, 7-day, and 30-day USD burn tracks live against configured limits (Figure 7):",
    keysFigure: {
      title: "API Keys Governance (Personal vs. Project-Isolated Quota Visibility)",
      paragraphs: [],
      figureFile: "api-keys-quotas.png",
      figureAlt: "Lyra Gateway API Keys and Spend Caps Management Screen",
      figureCaption: "Figure 7 — API keys (example data: key status and daily, 7-day, and 30-day spend limits)",
      specCards: [],
    },
    sec3Title: "5.3 FinOps Day/Month Billing Reports & Role-Scoped Privacy",
    sec3Intro:
      "Inside Usage Billing—or via the paginated billing API—totals roll up by the enterprise's configured IANA timezone (e.g., Asia/Shanghai) on a daily or monthly basis with request counts, token totals, and exact decimal USD spend. Admins oversee company-wide spend while members see only their own records (Figure 8):",
    billingFigure: {
      title: "Usage Billing (Platform Timezone Rollups)",
      paragraphs: [],
      figureFile: "billing-audit-health.png",
      figureAlt: "Lyra Gateway usage billing console",
      figureCaption: "Figure 8 — Usage billing (example data: requests, tokens, and spend in Asia/Shanghai)",
      specCards: [],
    },
    sec4Title: "5.4 Enterprise SSO Federation & Seamless Harness / Solir Synergy",
    sec4Intro:
      "Connecting an AI gateway to an enterprise agent workspace should never force two products to share databases or mix login cookies. Lyra Gateway keeps databases and codebases decoupled from upstream platforms while enforcing strict three-way credential separation (Table 9):",
    tokenIsolationTable: {
      headers: ["Credential Type", "Dedicated Product Scope", "Zero-Trust Boundary Protection"],
      rows: [
        [
          "Platform Management Token",
          "Strictly scoped to automated provisioning and installation setup from trusted upstream platforms.",
          "Blocked from launching inference requests or browsing team discovery lists.",
        ],
        [
          "Enterprise SSO Session (OIDC)",
          "Strictly handles employee browser sign-on into the Console via modern PKCE security.",
          "Binds 1:1 by verified corporate subject—never merging local accounts merely by email match—and cannot invoke model APIs.",
        ],
        [
          "Model API Keys (sk-lyra-...)",
          "Strictly powers IDE/CLI/app model calls and catalog discovery, isolated per user or project.",
          "Suspending an employee invalidates their personal key cleanly without interrupting shared Harness installation keys.",
        ],
      ],
    },
    oidcCards: [
      {
        badge: "HARNESS DROP-IN READY",
        title: "One Endpoint & Key Powers All of SkyMythos Harness",
        detail: "Register Lyra Gateway once inside SkyMythos Harness Settings, and SkyBot workspaces, Cloud Dev Environments, Tasks, and Autopilot workflows inherit unified orchestration and USD budgets automatically.",
      },
      {
        badge: "SOLIR CLIENT WORKBENCH READY",
        title: "Ideal Inference Hub for Open-Source Solir Users",
        detail: "Engineers configure their Solir desktop and mobile apps against Lyra Gateway—eliminating raw vendor keys on personal machines completely.",
      },
    ],
  },
  chapter6: {
    headerLabel: "CHAPTER 06 · Enterprise Scenarios, Rollout Roadmap & Honest Boundaries",
    sec1Title: "6.1 Playbooks I: R&D Key Consolidation & Lyra Security Synthesis",
    sec1Intro:
      "These first two playbooks show how engineering and InfoSec teams establish immediate governance and reliability wins:",
    sec2Title: "6.2 Playbooks II: Harness SSO Federation & Zero-Rewrite Migration",
    sec2Intro:
      "For organizations connecting multi-product AI platforms or bridging disparate SDKs, playbooks three and four outline frictionless rollouts:",
    cases: [
      {
        code: "CASE 01 · UNIFIED R&D KEY & BUDGET GOVERNANCE",
        title: "90-Engineer Org: Ending Key Sprawl & Stopping Overnight Budget Burn",
        subtitle: "Managed sk-lyra-... Keys × Positive Supplier Ledgers × Daily/Monthly USD Hard Caps",
        roleTag: "Teams: Software R&D & Data Science · Value: Instant Revocation + Spend Guardrails",
        background: "Ninety engineers and dozens of CI scripts connected directly to four LLM providers across laptops and servers, causing painful rotation fire-drills on attrition and occasional infinite-loop test runs burning thousands overnight.",
        dilemmas: [
          "Rotating raw provider keys across individual developer workstations halted sprints every turnover cycle;",
          "Finance received a single opaque monthly invoice with zero per-project attribution.",
        ],
        harnessSolution: "Platform Ops stood up self-hosted Lyra Gateway unifying all four vendor ledgers, enforced $30/day caps per engineer alongside $1,500/month CI project caps, and rolled out managed sk-lyra-... keys across every workstation.",
        deliverablesContract: "Zero raw upstream keys touch developer machines; runaway CI scripts halt in milliseconds at cap thresholds; Finance closes books effortlessly with IANA-timezone usage tables.",
        takeaway: "Replaces fragile 'please monitor your own spend' requests with automated infrastructure guardrails.",
      },
      {
        code: "CASE 02 · LYRA COMPOSITION HIGH-TRUST REVIEW",
        title: "Architecture & Security Audits: Eliminating Single-Model Blind Spots",
        subtitle: "lyra/security-review-v2 combining 3 frontier models with transparent single billing",
        roleTag: "Teams: AppSec & Architecture Review Boards · Value: Consensus Quality Without Markup",
        background: "Security leads introduced automated pre-merge code audits, yet discovered individual models carried blind spots—occasionally missing concurrency races or subtle authorization bugs.",
        dilemmas: [
          "Maintaining parallel fan-out and reconciliation glue in CI scripts locked teams to brittle code;",
          "Finance worried synthesis middleware would double-charge or tack on hidden percentage fees.",
        ],
        harnessSolution: "Admins authored lyra/security-review-v2 visually in the console: dispatching prompts across three distinct reasoning candidates while an appointed Synthesizer merges verified findings—requiring only a one-line model name change in CI.",
        deliverablesContract: "Higher detection consistency across languages; underlying calls bill cleanly once per attempt with full itemized transparency in Execution Detail.",
        takeaway: "Elevates custom multi-model scripts into versioned, auditable platform capabilities.",
      },
      {
        code: "CASE 03 · SKYMYTHOS HARNESS & SSO FEDERATION",
        title: "Zero-Trust Platform Union: Harness Workspace SSO Meets Lyra Budgets",
        subtitle: "Independent Data Planes × Automated Key Provisioning × Safe Employee Offboarding",
        roleTag: "Teams: Enterprise IT & Platform Engineering · Value: Decoupled High-Security Federation",
        background: "An enterprise running both SkyMythos Harness and Lyra Gateway wanted SSO users provisioned smoothly with working model access while keeping both systems independently upgradeable and security-audited.",
        dilemmas: [
          "Sharing PostgreSQL tables or signing secrets across platforms widens blast radius dramatically;",
          "Retrying failed automation calls risked spawning stale orphan keys or breaking live team tokens.",
        ],
        harnessSolution: "IT configured scoped platform integration tokens plus 1:1 enterprise OIDC subject mapping; Harness provisions installation-scoped project keys idempotently while members inspect personal usage via SSO.",
        deliverablesContract: "Complete DB and session independence; offboarding revokes personal credentials cleanly without disrupting shared Harness team spaces.",
        takeaway: "Proves enterprise federation requires clean contracts—never shared databases or email-merge shortcuts.",
      },
      {
        code: "CASE 04 · ZERO-REWRITE PROTOCOL BRIDGE",
        title: "Bridging Modern Responses / Messages Agent Frameworks to Regional Supply",
        subtitle: "Multi-Protocol Streaming Translation + Standardized Capability Discovery",
        roleTag: "Teams: AI App Engineering · Value: Weeks of SDK Rewrites Avoided",
        background: "Internal R&D squads adopted cutting-edge OpenAI Responses and Anthropic Messages agent frameworks, while compliant regional compute clusters only offered standard Chat Completions APIs.",
        dilemmas: [
          "Forking open-source agent toolkits created weekly rebase debt across teams;",
          "Ad-hoc regex proxies corrupted SSE streaming chunks and cache metrics.",
        ],
        harnessSolution: "Platform admins flipped on multi-protocol exposure inside Lyra Gateway's model catalog, activating built-in streaming text conversion and standardized client discovery.",
        deliverablesContract: "Agent teams retain vanilla upstream SDKs completely unchanged while routing seamlessly across diverse corporate compute.",
        takeaway: "Push protocol translation down into gateway infrastructure so product teams ship features—not adapters.",
      },
    ],
    sec3Title: "6.3 Deployment Options, 4-Stage Rollout & Business Acceptance Gates",
    sec3Intro:
      "Lyra Gateway adapts smoothly from fast pilot evaluation to high-availability private enterprise clusters (Tables 10 & 11):",
    deploymentOptionsTable: {
      headers: ["Deployment Path", "Best-Fit Stage & Topology", "Security & Continuity Highlights"],
      rows: [
        [
          "Single-Node Container Stack",
          "Rapid pilots, 10–100 developers, or POC validation with built-in unbuffered auto-HTTPS.",
          "Loopback-safe defaults keep databases internal and stream responses smoothly without reverse-proxy stalls.",
        ],
        [
          "Private Enterprise Kubernetes",
          "Multi-department production scale backed by managed PostgreSQL, Redis & Cluster NetworkPolicy.",
          "Strict internal subnet isolation for billing planes plus persistent storage safeguarding Lyra audit logs across upgrades.",
        ],
      ],
    },
    roadmapTable: {
      headers: ["Rollout Phase", "Core Actions & Adoption Focus", "Gate to Advance"],
      rows: [
        [
          "Phase 1: Eliminate Stray Keys",
          "Launch private gateway across 2–3 core vendors, apply starter USD caps, and onboard IDE, Solir & CLI users onto sk-lyra-....",
          "Zero raw vendor keys remain on laptops; daily traffic runs smoothly.",
        ],
        [
          "Phase 2: Unify Protocols & FinOps",
          "Enable cross-protocol streaming compatibility and connect Finance to daily/monthly IANA-timezone billing reports.",
          "Zero unattributed model spend; supplier ledgers match internal totals.",
        ],
        [
          "Phase 3: Scale Lyra Orchestration",
          "Publish first Composition and Auto virtual models for security/architecture reviews and routine Q&A optimization.",
          "Measurable quality consistency and automated fallback across outages.",
        ],
        [
          "Phase 4: Enterprise SSO Federation",
          "Roll out on HA Kubernetes integrated with company SSO, SkyMythos Harness & scheduled snapshot restore drills.",
          "Organization-wide governed AI model bus operating under continuous auditability.",
        ],
      ],
    },
    sec4Title: "6.4 Six Recommended Business Go-Live Acceptance Checks",
    sec4Intro:
      "Never mistake local mock demos for production readiness. Verify these six operational outcomes in your live target environment before broad rollout:",
    pocSteps: [
      {
        num: "01",
        title: "Live SSO & Role Isolation",
        standard: "Log in with real corporate SSO accounts and verify members cannot view peers' keys or platform-wide bills.",
        evidence: "Check: SSO flow & scoped UI screenshots",
      },
      {
        num: "02",
        title: "Paid Call Reconciliation",
        standard: "Execute small live native and translated requests and match gateway billing totals directly against vendor statements.",
        evidence: "Check: Billing table vs. vendor statement",
      },
      {
        num: "03",
        title: "Smooth Streaming & Cap Halt",
        standard: "Confirm crisp unbuffered SSE streaming alongside instant request blocking when a test key hits its USD cap.",
        evidence: "Check: TTFT observation & cap-denial response",
      },
      {
        num: "04",
        title: "Lyra Trace & Single Billing",
        standard: "Run a test Composition call and inspect Execution Detail to confirm clear stage latency and single per-call billing.",
        evidence: "Check: Lyra Execution Detail & bill match",
      },
      {
        num: "05",
        title: "Public TLS & Closed Core",
        standard: "Confirm valid HTTPS on console/gateway edges while verifying DB, Redis & internal billing ports remain unreachable externally.",
        evidence: "Check: TLS cert & external port audit",
      },
      {
        num: "06",
        title: "Key Backup & DR Restore",
        standard: "Test restoring a database snapshot paired with master encryption key backups to verify stored vendor credentials decrypt.",
        evidence: "Check: Encryption custody & restore drill",
      },
    ],
  },
  closing: {
    headerLabel: "CLOSING · Honest Boundaries & SkyMythos.ai Ecosystem Channels",
    eyebrow: "HONEST BOUNDARIES & OFFICIAL RESOURCES",
    title: "Clear-Eyed, Predictable & Open-Source Model Infrastructure",
    sec5Title: "6.5 Three Honest Product Boundary Commitments",
    boundaries: [
      {
        badge: "BOUNDARY 01 · TEAM INFRA ≠ RETAIL STOREFRONT",
        title: "Focused on Internal Access & Budgets—No Retail Billing UI",
        detail: "Supplier credits track admin operational funds; public self-signup, user wallets, checkout payments, and retail invoices are intentionally omitted to keep governance crisp.",
      },
      {
        badge: "BOUNDARY 02 · HEALTH PROBES ≠ LIVE CERTIFICATION",
        title: "Passing Local Health Checks Does Not Replace Cluster Verification",
        detail: "Green health probes validate service readiness only; real vendor generation quality, public TLS certificates, and peak throughput require validation inside your target cluster.",
      },
      {
        badge: "BOUNDARY 03 · SYNC SETTLEMENT EDGE BOUNDARIES",
        title: "Prioritizes Real-Time Billing Accuracy Over Local Crash Queues",
        detail: "Synchronous billing prevents async leaks during normal runs (and Lyra summary reports persist cleanly), yet an abrupt pod crash leaves no local disk replay queue on the proxy.",
      },
    ],
    paragraphs: [
      "As foundation models graduate from individual experiments into mission-critical infrastructure, enterprises need software with unmistakable ownership boundaries, synchronous spend enforcement, and open-source transparency free of bloated commercial distractions.",
      "Open-source Lyra Gateway (AGPL-3.0-only), maintained continuously by SkyMythos.ai, unifies fast cross-protocol routing, real-time USD controls, and no-code Lyra multi-model orchestration—ready to run cleanly standalone or form the complete enterprise AI stack alongside Solir and SkyMythos Harness.",
    ],
    manifestoBox:
      "Lyra Gateway Conviction: Never leak an upstream vendor secret, never let a runaway bill slip past budgets, and power every enterprise model call inside clear, auditable boundaries.",
    ctaHeading: "Deploy Lyra Gateway or Connect with SkyMythos.ai",
    ctaLead:
      "Explore the product overview and installation guides—or book a session with the SkyMythos.ai architecture team for private cluster planning and full-stack integration.",
    ctaPrimary: "Book Architecture Evaluation / POC",
    ctaDocs: "Read Lyra Gateway Docs",
    ctaFullWhitepaper: "Read 24-Page Full-Stack Whitepaper",
    contacts: [
      { label: "Maintainer Organization", value: "SkyMythos.ai", href: "/" },
      { label: "Lyra Gateway Product", value: "skymythos.ai/ai-gateway", href: "/ai-gateway" },
      { label: "Full Product Docs", value: "skymythos.ai/docs/lyra", href: "/docs/lyra" },
      { label: "Official Support", value: "support@skymythos.ai", href: "mailto:support@skymythos.ai" },
      { label: "Discord Community", value: "discord.gg/4wza2cWFA", href: "https://discord.gg/4wza2cWFA" },
      { label: "X (Twitter)", value: "@skymythos", href: "https://x.com/skymythos" },
    ],
    backNote:
      "Print or save cleanly as an A4 PDF via your browser dialog (the floating toolbar hides automatically across all 16 sheets).",
  },
};
