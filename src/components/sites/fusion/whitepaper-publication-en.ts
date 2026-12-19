import type { WhitepaperPublicationData } from "./whitepaper-publication-types";

export const enWhitepaperData: WhitepaperPublicationData = {
  locale: "en",
  cover: {
    brandLabel: "SkyMythos.ai",
    title: "SkyMythos Enterprise AI Engineering Whitepaper",
    subtitle: "AI Completes the Work. Capabilities Stay in the Enterprise.",
    tagline:
      "Solir (Open-Source Multi-Agent ADE) · AI-Gateway / Lyra (Open-Source Rust Inference Gateway) · SkyMythos Harness (Enterprise Private Platform)",
    publisherLabel: "Published by",
    publisherValue: "SkyMythos.ai Product & Systems Architecture Team",
    dateLabel: "Edition / Date",
    dateValue: "v2.0 Full-Stack Edition · December 2026",
    audienceLabel: "Audience",
    audienceValue: "CTOs, VPs of Engineering, Enterprise Architects, Security & Operations Leaders",
    copyright: "© 2026 SkyMythos.ai · Enterprise AI Engineering Whitepaper",
    domainBadge: "skymythos.ai/whitepaper · 24-Page Full-Stack Edition",
  },
  toc: {
    eyebrow: "CONTENTS",
    title: "Table of Contents",
    chapters: [
      {
        chapterNum: "01",
        title: "Chapter 01 · Macro Shift & Enterprise AI Engineering Bottlenecks",
        page: 3,
        items: [
          { label: "1.1 Four Generations: From Chat Demos to a Full-Stack AI Harness", page: 3 },
          { label: "1.2 Core Engineering Productivity Formula & Breakdown", page: 3 },
          { label: "1.3 Six Structural Bottlenecks in Enterprise AI Adoption", page: 4 },
          { label: "1.4 Why Point Tools Fail: Client × Gateway × Governed Control Plane", page: 4 },
        ],
      },
      {
        chapterNum: "02",
        title: "Chapter 02 · Full-Stack Portfolio, Closed Loop & 4-Layer Domain Model",
        page: 5,
        items: [
          { label: "2.1 Three-Product Synergy Matrix (Solir · AI-Gateway/Lyra · Harness)", page: 5 },
          { label: "2.2 Five-Stage Governance Closed Loop & Five Non-Negotiable Principles", page: 5 },
          { label: "2.3 Four-Layer Strict Domain Model: Scope · Surface · Capability · Runtime", page: 6 },
          { label: "2.4 State Semantics: Five Distinct Meanings of 'Done'", page: 6 },
        ],
      },
      {
        chapterNum: "03",
        title: "Chapter 03 · Solir: Open-Source Multi-Agent Development Environment (ADE)",
        page: 7,
        items: [
          { label: "3.1 Stave × Clef Architecture & 1-Core · 4-Native Client Topology", page: 7 },
          { label: "3.2 Clef 5-Byte Binary Wire Protocol, Zero-Port Stdin & Zero-SQLite Store", page: 7 },
          { label: "3.3 OS Dual-Boundary Sandbox (Seatbelt/bwrap) & INV-09 Dual-Signing", page: 8 },
          { label: "3.4 INV-01–INV-13 Invariants, Post-Quantum Crypto & TLA+ Formal Verification", page: 8 },
        ],
      },
      {
        chapterNum: "04",
        title: "Chapter 04 · AI-Gateway & Lyra: Rust Gateway & Multi-Model Orchestration",
        page: 9,
        items: [
          { label: "4.1 Rust Data Plane × Go Control Plane Separation & Redis Projection", page: 9 },
          { label: "4.2 Unified Multi-Protocol Routing, Streaming Translation & ai-gateway.v1", page: 9 },
          { label: "4.3 Lyra Engine: Composition Synthesis & Auto Routing Modes", page: 10 },
          { label: "4.4 64 MiB / SSE Tail Synchronous Settlement, OIDC & Harness Integration", page: 10 },
        ],
      },
      {
        chapterNum: "05",
        title: "Chapter 05 · Six Core Working Surfaces of SkyMythos Harness",
        page: 11,
        items: [
          { label: "5.1 SkyBot Project Workspace: Shared Files, Project Memory & OIDC Scope", page: 11 },
          { label: "5.2 Tasks & Flows: TaskSpec Freeze, CapabilityLock & Deterministic Unit Gate", page: 12 },
          { label: "5.3 Autopilot: Automations, smart_approval & Durable RunJournal v2", page: 13 },
          { label: "5.4 AI Employees & Evidence-Backed Human-Confirmed Skill Evolution", page: 14 },
          { label: "5.5 Enterprise Knowledge: LightRAG Graph & Memory Candidate Isolation", page: 15 },
          { label: "5.6 Vault Zero-Plaintext Egress Gateway & Cross-Workspace Inbox Approvals", page: 16 },
        ],
      },
      {
        chapterNum: "06",
        title: "Chapter 06 · Cloud-Native Topology, Enterprise IM & Observability Governance",
        page: 17,
        items: [
          { label: "6.1 Five-Layer Architecture & OCI / gVisor / OpenKruise Cloud E2B Runtimes", page: 17 },
          { label: "6.2 Four Platform Security Defenses Beyond Prompt Discipline", page: 17 },
          { label: "6.3 Five-Channel IM Matrix (Feishu / Lark / Slack / WeCom / DingTalk) & Rules", page: 18 },
          { label: "6.4 OpenTelemetry Four-View Drilldown, Ecosystem Matrix & Honest Boundaries", page: 19 },
        ],
      },
      {
        chapterNum: "07",
        title: "Chapter 07 · Eight Enterprise Roles & Six In-Depth Playbooks",
        page: 20,
        items: [
          { label: "7.1 Role Panorama: Engineering, Product, IT, HR, Finance, Legal, Ops & Sales", page: 20 },
          { label: "7.2 Case 01: Multi-Repo Git Delivery with Blocking Unit Gates", page: 20 },
          { label: "7.3 Cases 02–03: 24/7 IM SRE Triage & Finance Reconciliation", page: 21 },
          { label: "7.4 Cases 04–06: Legal/HR Compliance, Lark Briefings & Compounding", page: 22 },
        ],
      },
      {
        chapterNum: "08",
        title: "Chapter 08 · Private Deployment, POC Verification & Conclusion",
        page: 23,
        items: [
          { label: "8.1 Onboarding Matrix, True Egress Audit & Six-Step POC Evidence Checklist", page: 23 },
          { label: "8.2 Conclusion, Official Channels & Full-Stack Documentation Navigation", page: 24 },
        ],
      },
    ],
    readingGuideTitle: "Recommended Reading Paths by Role",
    readingPaths: [
      {
        role: "CTO / Systems Architects",
        focusPages: "Focus on P03–P10, P17",
        summary: "Inspect the 3-product synergy, Solir Stave×Clef, AI-Gateway/Lyra CQRS design, and 5-layer K8s stack.",
      },
      {
        role: "Security / Compliance / SRE",
        focusPages: "Focus on P08, P16–P19, P23",
        summary: "Audit OS sandboxes, Vault Gateway, IM identity boundaries, OTel tracing, and full outbound egress checks.",
      },
      {
        role: "Engineering & Business Leads",
        focusPages: "Focus on P05–P06, P11–P15, P20–P22",
        summary: "Master the 6 Harness modules, 8 departmental adoption boundaries, and 6 end-to-end playbooks.",
      },
    ],
  },
  chapter1: {
    headerLabel: "CHAPTER 01 · Macro Shift & Enterprise AI Engineering Bottlenecks",
    sec1Title: "1.1 Four Generations: From Chat Demos to a Full-Stack AI Harness",
    sec1Intro:
      "Between 2023 and 2026, competitive advantage in enterprise AI shifted decisively from model access to deterministic engineering governance. Teams no longer stall because models lack raw capability; they stall because client tools, inference gateways, credentials, and team knowledge remain fragmented.",
    evolutionTable: {
      headers: ["Generation", "Typical Form Factor", "Primary Focus", "Best-Fit Scenarios", "Enterprise Scaling Limit"],
      rows: [
        [
          "Gen 1: Chat Window",
          "Standalone Web Chat / Ad-hoc Prompt Box",
          "Prompt engineering & single-turn Q&A",
          "Individual copywriting, concept lookup, isolated snippets",
          "No repo/knowledge grounding, no RBAC, completely non-reproducible",
        ],
        [
          "Gen 2: Personal Copilot",
          "IDE Inline Autocomplete / Doc Sidebars",
          "Local context completion & quick edits",
          "Individual coding velocity, email and spreadsheet drafts",
          "Playbooks stay locked on personal laptops; cannot compound across teams",
        ],
        [
          "Gen 3: Point Automation",
          "Static Workflow Builders (Dify / n8n style)",
          "Fixed DAG chaining of prompts & webhooks",
          "Rigid payload transforms and simple ticket triage",
          "Breaks under dynamic debugging or multi-repo edits; no real sandbox/gates",
        ],
        [
          "Gen 4: Full-Stack AI Harness",
          "Solir × AI-Gateway/Lyra × SkyMythos Harness",
          "Native client sovereignty, sync billing, sandboxes & compounding",
          "Scoped engineering delivery, managed agents, cross-team governance",
          "Requires structured POC with verified egress and explicit acceptance gates",
        ],
      ],
    },
    sec2Title: "1.2 Core Engineering Productivity Formula & Breakdown",
    sec2Paragraphs: [
      "Across dozens of enterprise evaluations, the biggest hidden cost in AI adoption is rarely token unit price—it is silent context drift, leaked or over-shared credentials, unverified outputs, and double human rework.",
      "SkyMythos anchors its entire product stack on one engineering productivity equation:",
    ],
    formulaLabel: "CORE PRODUCTIVITY EQUATION",
    formulaText:
      "Enterprise AI Output = (Input Freeze × Sandboxed Execution × Deterministic Gate × Institutional Compounding) ÷ (Privilege Drift + Human Rework)",
    formulaBreakdown: [
      {
        label: "Input Freeze",
        desc: "Locks goal criteria, baseline branches, published Knowledge releases, Skill digests, and user context into an immutable TaskSpec prior to execution.",
      },
      {
        label: "Sandboxed Execution",
        desc: "Runs desktop work inside native OS sandboxes (Seatbelt/bubblewrap) and cloud workloads inside Kubernetes agent-sandbox / gVisor / E2B pools with zero plaintext secrets.",
      },
      {
        label: "Deterministic Gate",
        desc: "Replaces vague LLM self-attestation with non-zero exit-code Unit Gates, dual-signed high-risk approvals, and synchronous usage settlement.",
      },
      {
        label: "Institutional Compounding",
        desc: "Promotes human-reviewed findings into versioned AI Employee definitions and verified LightRAG knowledge releases.",
      },
    ],
    page3Footnotes: [
      "Note 1: Solir is open-source (Apache-2.0) for local/mobile ADE; AI-Gateway/Lyra is open-source (AGPL-3.0-only) for unified inference routing; SkyMythos Harness provides the private enterprise platform.",
      "Note 2: 'Privilege Drift' captures unauthorized credential inheritance, draft policy contamination, and silent outbound network calls.",
    ],
    sec3Title: "1.3 Six Structural Bottlenecks in Enterprise AI Adoption",
    sec3Intro:
      "Without a governed engineering harness, growing AI usage repeatedly hits six structural walls regardless of how skilled individual developers are:",
    bottlenecksTable: {
      headers: ["Structural Bottleneck", "Observable Symptom", "Direct Business Cost", "SkyMythos Full-Stack Resolution"],
      rows: [
        [
          "01. Unreproducible Runs",
          "Prompts, model routing, reference files, and MCP setups shift silently between chats.",
          "Working procedures stay tied to individual heuristics and fail QA audits.",
          "Immutable TaskSpec + CapabilityLock digests + causal event logs ({epoch, seq}).",
        ],
        [
          "02. Unbounded Chat Sprawl",
          "Discovery, design, coding, logs, and errors pile into one bloated thread.",
          "Token budgets balloon while failure boundaries disappear.",
          "SkyBot separates Quick Chat vs. Project Threads; Flows isolate per-node WorkNodes.",
        ],
        [
          "03. Text Generation ≠ Delivery",
          "Model claims checks passed when build tools never ran or cited draft policies.",
          "Reviewers spend double time fact-checking prose instead of shipping.",
          "Mandatory exit-code Unit Gates + click-to-verify LightRAG version citations.",
        ],
        [
          "04. Institutional Knowledge Loss",
          "Troubleshooting insights stay trapped in personal histories when engineers rotate.",
          "Teams repeatedly pay compute rent instead of building permanent assets.",
          "Async Memory Candidate distillation + human-approved AI Employee upgrades.",
        ],
        [
          "05. Prompt-Only Security",
          "Raw API keys or Git tokens sit in shell env while prompts ask models not to leak.",
          "A single prompt injection or typo can exfiltrate secrets or mutate prod state.",
          "Solir dual-signing + ProtectedPaths; Cloud Vault allowedHosts + strict token isolation.",
        ],
        [
          "06. Opaque Cost & Failures",
          "No clarity on which tool hung, why retries looped, or who burned budget.",
          "SREs struggle to triage stalls and Finance cannot attribute ROI.",
          "AI-Gateway synchronous billing confirmation + Harness OTel Trace/Span drilldowns.",
        ],
      ],
    },
    sec4Title: "1.4 Why Point Tools Fail: Client × Gateway × Governed Control Plane",
    sec4Intro:
      "Organizations that stitch together single-point utilities encounter hard architectural seams. Only unifying the client execution surface, inference gateway, and enterprise governance plane solves end-to-end delivery:",
    fullStackContrastBoxes: [
      {
        badge: "LOCAL CLI ALONE",
        title: "Strong on disk edits, blind to team governance",
        detail: "Standalone coding CLIs operate on local files well, yet lack enterprise SSO, shared knowledge graphs, background managed agents, and hard dollar caps—often exposing raw secrets in local shells.",
      },
      {
        badge: "API PROXY ALONE",
        title: "Good at forwarding keys, powerless over execution",
        detail: "Basic LLM proxies forward requests and log asynchronously, but offer zero sandboxed runtimes, multi-model synthesis, or structured human acceptance workflows.",
      },
      {
        badge: "ENTERPRISE CHATBOT ALONE",
        title: "Good at policy Q&A, unable to ship scoped artifacts",
        detail: "Q&A portals lack persistent developer workspaces, deterministic test gates, and per-user vaulted Git authorization needed for real delivery.",
      },
    ],
    sec4Takeaway:
      "Thesis: Solir anchors local & mobile sovereignty, AI-Gateway/Lyra governs multi-protocol inference and synchronous settlement, and SkyMythos Harness compounds people, knowledge, sandboxes, and approvals into durable capability.",
    page4Footnotes: [
      "Note 3: AI-Gateway buffers non-streaming responses (up to 64 MiB) and holds the final SSE frame until internal billing commits, preventing asynchronous accounting loss.",
    ],
  },
  chapter2: {
    headerLabel: "CHAPTER 02 · Full-Stack Portfolio, Closed Loop & 4-Layer Domain Model",
    sec1Title: "2.1 Three-Product Synergy Matrix",
    sec1Intro:
      "SkyMythos pairs open-core foundations with a private-deployable enterprise governance platform so infrastructure and engineering teams can adopt components incrementally or deploy the complete stack together:",
    portfolioTable: {
      headers: ["Product & License", "Role & Execution Surface", "Core Stack", "Protocols & Key Primitives", "Cross-Stack Integration"],
      rows: [
        [
          "Solir (Apache-2.0 Open Source)",
          "Native desktop (macOS/Win/Linux) & mobile (iOS/Android) multi-agent ADE; zero web wrapper or control port.",
          "Go 1.26+ (solird, zero SQLite/CGO) + Rust 5 Crates + pure TS @solir/stave + SwiftUI / Tauri 2 / Compose.",
          "Clef 5-byte binary wire (16 MiB cap), stdin handshake, OS sandbox, INV-09 dual-signing, iroh 1.x P2P.",
          "Connects directly to AI-Gateway/Lyra endpoints and integrates signed Enterprise IM webhooks (Feishu/Lark/Slack/WeCom/DingTalk).",
        ],
        [
          "AI-Gateway & Lyra (AGPL-3.0-only)",
          "High-concurrency Rust LLM gateway, multi-model Lyra engine & Go console; hosted MaaS available at apigo.ai.",
          "Rust 1.94 (tclaw-gateway & lyra-engine) + Go 1.26 control plane + embedded React/Vite UI + PG + Redis.",
          "OpenAI/Anthropic/Gemini/Decisions translation, Composition & Auto orchestration, synchronous billing.",
          "Connects to Harness via OIDC PKCE S256 & idempotent /api/v1/integrations/* endpoints using scoped sk-apg-... keys.",
        ],
        [
          "SkyMythos Harness (Enterprise Platform)",
          "Private-first enterprise AI-Native Harness: SkyBot, Tasks/Flows, Autopilot, AI Employees & LightRAG.",
          "Next.js Console + Go/TS control plane + agent-sandbox / gVisor / E2B + OTel/GreptimeDB + PG + Mem0.",
          "Immutable TaskSpec, CapabilityLock, Vault allowedHosts egress proxy, autopilotim Managed Agents.",
          "Consumes AI-Gateway / apigo.ai catalogs and billing records uniformly across chats, dev machines, tasks, and IM bots.",
        ],
      ],
    },
    sec2Title: "2.2 Five-Stage Governance Closed Loop & Five Non-Negotiable Principles",
    sec2Intro:
      "A production-grade agent run does not end when tokens stop streaming. Every workflow executes across five explicit stages enforced by five non-negotiable engineering invariants (Figure 1):",
    closedLoopCaption: "Figure 1 — SkyMythos AI-Native Harness Five-Stage Engineering Closed Loop",
    principles: [
      {
        num: "01",
        title: "Freeze Inputs Before Execution",
        detail: "Lock goals, baseline code refs, published knowledge snapshots, capability digests, and operator permissions before any sandbox spins up.",
      },
      {
        num: "02",
        title: "Deterministic Gates Before Human Review",
        detail: "Mandate machine-verifiable build, lint, schema, or unit checks with non-zero failure blocking so reviewers inspect verified diffs rather than broken drafts.",
      },
      {
        num: "03",
        title: "Scope Identity & Secrets Before Sharing Assets",
        detail: "AI Employees, Skills, and Flows travel across teams cleanly while personal API keys, Git tokens, and OIDC privileges stay bound strictly to the active operator.",
      },
      {
        num: "04",
        title: "Human Review Before Knowledge or Skill Compounding",
        detail: "Memory distillation and employee training only produce inspectable proposals; nothing overwrites canonical instructions or live indexes without explicit human approval.",
      },
      {
        num: "05",
        title: "Prompt Discipline Is Never a Security Boundary",
        detail: "Enforcement lives in OS sandboxes, NetworkPolicy, Vault allowedHosts proxies, dual-signed hardware keys, and synchronous spend caps.",
      },
    ],
    sec3Title: "2.3 Four-Layer Strict Domain Model: Scope · Surface · Capability · Runtime",
    sec3Intro:
      "To prevent ephemeral chat logs, unverified drafts, and private credentials from bleeding into authoritative corporate assets, SkyMythos enforces four domain layers (Figure 2):",
    domainDiagramCaption: "Figure 2 — SkyMythos Four-Layer Enterprise Domain Model & Ownership Boundaries",
    domainLayers: [
      {
        badge: "LAYER 01 · GOVERNANCE SCOPE",
        title: "Organization, Workspace & Explicit IdentityLink",
        detail: "Each deployment maps to one Organization with a shared Public Workspace plus private/team Workspaces. Dual-layer RBAC separates Organization roles (Admin/Operations/Member) from Workspace roles (Admin/Member/Viewer). External identities bind via explicit IdentityLink—never merged implicitly by matching email—and admins cannot silently browse private sessions.",
      },
      {
        badge: "LAYER 02 · EXECUTION SURFACES",
        title: "Four Complementary Working & Scheduling Objects",
        detail: "SkyBot (resumable async Agent Turns), Project (shared directory, AGENTS.md, and cited Project Memory without polluting formal tasks), Task & TaskSpec (frozen deterministic engineering run inside an isolated sandbox), and Automation (strictly separating versioned Automation Definition from immutable Automation Runs).",
      },
      {
        badge: "LAYER 03 · REUSABLE CAPABILITIES",
        title: "Versioned, Secret-Free Organizational Assets",
        detail: "AI Employees package role instructions and least-privilege tools; Knowledge progresses from Draft to Published Release before LightRAG indexing; Memory Candidates assist preference recall without polluting canonical Knowledge; YAML Flow Templates & WorkNodes lock via CapabilityLock.",
      },
      {
        badge: "LAYER 04 · RUNTIME & CREDENTIALS",
        title: "Persistent Dev Environments, Task Sandboxes & Split Vaults",
        detail: "One global Personal Development Environment per user backed by Kubernetes PVCs (/workspace & /home/fusion) survives restarts; Task Sandboxes isolate single jobs; LLM Gateway and Embedding Gateway track independent health; Platform vs. User credentials stay physically isolated.",
      },
    ],
    sec4Title: "2.4 State Semantics: Five Distinct Meanings of 'Done'",
    sec4Intro:
      "During real deployments and operational handoffs, teams must never conflate upstream readiness or machine exit codes with business sign-off (Table 4):",
    fiveStatesTable: {
      headers: ["Objective State", "Exact System Meaning", "What It Must Never Substitute For"],
      rows: [
        [
          "1. Accepted / Running",
          "Control plane validated payloads and persisted an execution record.",
          "Does not prove the runtime environment is healthy or the goal is met.",
        ],
        [
          "2. Runtime Ready / Healthy",
          "Dev PVC pod, Task Sandbox, or LLM Gateway health probe passed.",
          "Does not guarantee model quota availability or valid deliverable output.",
        ],
        [
          "3. Exited / Unit Gate Passed",
          "Agent finished execution and automated unit/lint gates exited with code 0.",
          "Does not guarantee business accuracy or source compliance; human review required.",
        ],
        [
          "4. Human Business Accepted",
          "Accountable owner verified artifacts, cited sources, and scope, and accepted.",
          "In software workflows, still does not equal code merged into protected branches.",
        ],
        [
          "5. Merged & Production Released",
          "Engineering completed Code Review, protected-branch merge, and CI/CD rollout.",
          "SkyMythos delivers inspectable diffs and evidence; production release stays human-controlled.",
        ],
      ],
    },
    page6Footnotes: [
      "Note 4: When troubleshooting in Observability, always locate the origin business object first (SkyBot Turn, Managed Session, Task Attempt, or Automation Run) before drilling into OpenTelemetry Traces and Spans.",
    ],
  },
  chapter3: {
    headerLabel: "CHAPTER 03 · Solir: Open-Source Multi-Agent ADE",
    sec1Title: "3.1 Stave × Clef Architecture & 1-Core · 4-Native Client Topology",
    sec1Intro:
      "Solir (Apache-2.0) unifies high-frequency local and mobile developer collaboration across macOS (Tier 1 flagship), Windows/Linux, iOS, and Android. Refusing Electron browser bloat and exposed local HTTP servers, Solir splits cleanly between a framework-agnostic TypeScript client core (Stave) and a Protobuf binary daemon (Clef), as shown in Figure 3:",
    archDiagramCaption: "Figure 3 — Solir Stave × Clef 1-Core · 4-Native Topology Across Desktop & Mobile",
    topologyTable: {
      headers: ["Architecture Layer", "Stack & Module Scope", "Hard Boundaries & Core Responsibilities"],
      rows: [
        [
          "Go Control Plane (solird / slr)",
          "Go 1.26+ (zero SQLite, zero CGO): internal/auth, bus, sessionlog, supervisor, sandbox, isolation, im, mcp.",
          "Append-only sharded JSONL causal logs, rebuildable bbolt search index, 7-day Zstd cold archive, Bearer+PQC pairing, approval pause/resume, signed IM webhooks & .solir/tasks.json MCP board.",
        ],
        [
          "Shared Native Core (crates/)",
          "Rust Workspace (5 Crates): native-modules, pqc-updater, terminal-host, fs-watcher.",
          "redb secondary storage, iroh 1.x decentralized P2P, X25519 + NIST FIPS 203 ML-KEM-1024 + AES-256-GCM encryption, TUF + ML-DSA-87 updater, 4 MiB zero-drop PTY.",
        ],
        [
          "Client Core (packages/stave)",
          "Pure TS @solir/stave + React 19 (packages/ui-react).",
          "IntentDispatcher, multi-instance StaveObjectGraph (zustand/vanilla), atomic useBlock(id) subscriptions, @hey-api/openapi-ts schemas & NativeComponentRegistry.",
        ],
        [
          "Native Shells (apps/)",
          "SwiftUI (macOS/iOS), Tauri 2 (Win/Linux), Jetpack Compose (Android).",
          "Implements strictly 18 zero-business device primitives (INV-03) with zero duplicate business state; native Liquid Glass, Vibrancy/Mica & biometric approval prompts.",
        ],
      ],
    },
    sec2Title: "3.2 Clef Binary Wire Protocol, Zero-Port Stdin & Zero-SQLite Store",
    sec2Intro:
      "Every local transport and storage choice in Solir eliminates port exposure, SQLite lock contention, and UI rendering stalls:",
    clefSpecCards: [
      {
        badge: "5-BYTE WIRE PROTOCOL",
        title: "Clef Full-Duplex Binary Framing (16 MiB Cap)",
        detail: "Every frame uses a 5-byte big-endian header [u8 kind][u32 len][payload]: 0x05 HEARTBEAT; 0x10/0x11 bidirectional RPC (including server-pushed APPROVAL_REQUEST); 0x20–0x22 monotonic SYNC_HELLO/DELTA/SNAPSHOT hydration; 0x30 BLOB_CHUNK and 0x31 PTY_CHUNK raw streams.",
      },
      {
        badge: "ZERO-PORT HANDSHAKE",
        title: "Stdin Secret Handshake & ExitWithParent",
        detail: "solird binds zero HTTP/WS ports (--socket <path> --handshake-stdin). The native host writes { bootSecret, devicePubKey, hostName } over stdin; the socket locks to 0600 permissions; on normal exit or kill -9, stdin EOF terminates child agents and cleans up the socket automatically.",
      },
      {
        badge: "CAUSAL LOG STORE",
        title: "~/.solir/ Sharded JSONL, bbolt Index & Zstd Cold Archive",
        detail: "Each session stores summary.json for instant sidebar loads, events.0001.jsonl ordered monotonically by {epoch, seq} with idempotency keys, and periodic snapshot.json checkpoints. index/sessions.bbolt rebuilds deterministically; sessions older than 7 days compress via pure Go Zstd.",
      },
      {
        badge: "ZERO-COPY OFFLOAD",
        title: "64 KiB Blob Offloading (solir://) & Ephemeral Runs",
        detail: "Payloads exceeding 64 KiB offload to content-addressed attachments/<sha256> via solir:// handles using zero-copy ArrayBuffer IPC (INV-08). Every run isolates config inside runs/<run-id>/ephemeral/, leaving host dotfiles untouched (INV-12).",
      },
    ],
    sec3Title: "3.3 OS Dual-Boundary Sandbox & INV-09 Non-Optimistic Dual-Signing",
    sec3Intro:
      "Local agents with shell and network rights pose acute risks if governed only by prompts. Solir enforces OS-native confinement plus cryptographic non-optimistic approval (Figure 4):",
    sandboxDiagramCaption: "Figure 4 — Solir INV-12 Relocatable OS Sandbox, NetworkProxy & INV-09 Dual-Signing Flow",
    sandboxPillars: [
      {
        badge: "RELOCATABLE SANDBOX ROOT",
        title: "Three-Tier <SandboxRoot> Across macOS, Linux & Windows",
        detail: "Managed CLIs (bin/), isolated virtual HOME profiles (profiles/<name>/home/), and session artifacts relocate on demand via CLEF_OP_SANDBOX_MOVE_ROOT. Enforced natively through macOS Seatbelt (sandbox-exec), Linux bubblewrap, and Windows Restricted Tokens.",
      },
      {
        badge: "PROTECTED PATHS",
        title: "Immutable Credential Redlines & Opt-In Discovery",
        detail: "Authorized project repos mount R/W and references mount R/O. Sensitive trees (~/.ssh, ~/.aws, ~/.kube, ~/.gnupg, Keychains, ~/Desktop/Documents, .env, *.pem, ~/.claude, ~/.codex) stay blocked and verified in TLA+. Silent host scanning waits for explicit DiscoveryAccess.",
      },
      {
        badge: "NETWORK PROXY & INV-09",
        title: "In-Flight Egress Pause + Hardware Keychain Dual-Signing",
        detail: "Direct raw sockets are blocked. Built-in NetworkProxy suspends unknown outbound domains cleanly inside the CONNECT coroutine without killing the agent until the user selects ONCE, PROJECT, or DENY. High-risk operations require Layer 2 device Keychain Ed25519 + Nonce signature followed by solird ServerApprovedStamp.",
      },
    ],
    sec4Title: "3.4 INV-01–INV-13 Invariants, Post-Quantum Crypto & Formal Verification",
    sec4Intro:
      "To stop multi-language sprawl across TypeScript, Go, Rust, and Swift/Kotlin, Solir compiles 13 engineering promises into automated CI gates and TLA+ proofs (Table 6):",
    invariantsTable: {
      headers: ["Governance Domain", "Invariant & Threshold", "Automated CI & Cryptographic Enforcement"],
      rows: [
        [
          "UI & State Determinism (INV-01/02/06/07)",
          "Business React components forbid useEffect, timers, and switch; zero global singletons; atomic useBlock(id) gives 0 re-renders on prior blocks; complexity <= 10.",
          ".dependency-cruiser.cjs, custom oxlint plugin (stave/no-switch), React.Profiler assertions & Go AST complexity gate (<= 12 / <= 95 lines).",
        ],
        [
          "Primitive Boundary (INV-03/04/10)",
          "Strict serializable AppIntent taxonomy; 16 shared + 2 desktop primitives synced 1:1 across 4 OSes; 0 KB dev simulator in production Canvas bundle; Fail-Closed offline guard.",
          "scripts/check-native-spec.mjs, scripts/check-prod-no-dev-glass.mjs & full pnpm check:stave pipeline.",
        ],
        [
          "Post-Quantum Crypto & P2P (INV-11/13)",
          "Zero-cloud LAN mDNS + iroh 1.x P2P sync with optional enterprise BYO Relay; anti-rollback, anti-freeze & exact byte-length verification on every bundle.",
          "X25519 + NIST FIPS 203 ML-KEM-1024 + AES-256-GCM transport; TUF 4-role + Ed25519 + NIST FIPS 204 ML-DSA-87 dual signatures (cargo test -p pqc-updater).",
        ],
        [
          "TLA+ Protocol Specification",
          "Mathematically checks CausalMonotonicity, NoUnsignedApproval (INV-09), ProtectedPathsBlocked (INV-12) & EventualSync recovery.",
          "TLC model checker executed against formal/clef/ClefSync.tla alongside go test ./... and cargo test --workspace.",
        ],
      ],
    },
    page8Footnotes: [
      "Note 5: Solir preserves complete local & mobile autonomy; enterprises requiring team-wide LightRAG releases, shared PVCs, and OIDC billing connect Solir seamlessly to AI-Gateway and SkyMythos Harness.",
    ],
  },
  chapter4: {
    headerLabel: "CHAPTER 04 · AI-Gateway & Lyra: Rust Gateway & Multi-Model Orchestration",
    sec1Title: "4.1 Rust Data Plane × Go Control Plane Separation & Redis Projection",
    sec1Intro:
      "AI-Gateway (AGPL-3.0-only, apigo-labs/ai-gateway, with managed SaaS MaaS available at apigo.ai) unifies a high-throughput Rust inference gateway, the standalone Lyra multi-model orchestrator, and a Go control plane with embedded React console. As Figure 5 illustrates, only the Go control plane reads and writes PostgreSQL; Rust proxies serve hot paths from Redis route/key projections and settle usage via internal endpoints (18889):",
    gatewayDiagramCaption: "Figure 5 — AI-Gateway & Lyra CQRS Architecture (Rust Data Plane × Lyra Engine × Go Control Plane)",
    componentsTable: {
      headers: ["Repository Component", "Technology Stack", "Exact Responsibilities & Boundaries"],
      rows: [
        [
          "gateway/ (tclaw-gateway)",
          "Rust 1.94",
          "Handles OpenAI Chat Completions / Responses, Anthropic Messages, Gemini & Decisions traffic; weighted upstream routing, plain-text SSE cross-protocol translation & synchronous usage commits.",
        ],
        [
          "crates/lyra-engine/",
          "Rust Workspace (Standalone)",
          "Shares container image with tclaw-gateway but runs as an isolated process (combined mode disabled); executes Composition & Auto models and writes reports to lyra-data Outbox.",
        ],
        [
          "control-plane/ (18889 / 18888)",
          "Go 1.26 + Embedded React UI",
          "Manages members, fixed sk-apg-... keys, supplier procurement ledgers, logical models & pricing, Lyra releases, authoritative usage_records, OIDC SSO & /api/v1/integrations/*.",
        ],
        [
          "deploy/ (Compose / Helm Chart)",
          "5-Service Compose + deploy/helm/ai-gateway",
          "Provides Caddy auto-HTTPS Docker Compose, incremental SQL migrations (003–012), mock-llm-provider conformance upstream & immutable-tag Helm charts.",
        ],
      ],
    },
    sec2Title: "4.2 Unified Multi-Protocol Routing, Cross-Translation & Enterprise MaaS",
    sec2Intro:
      "Enterprise developer tools and SaaS pipelines speak incompatible SDK dialects. AI-Gateway eliminates key sprawl and SDK lock-in behind four core guarantees:",
    protocolCards: [
      {
        badge: "SINGLE KEY · FOUR DIALECTS",
        title: "One Fixed sk-apg-... Key Across Major LLM Protocols",
        detail: "Call OpenAI Chat Completions, OpenAI Responses, Anthropic Messages, Gemini, and Decisions from one key, backed by three plain-text streaming cross-protocol translators and tiered/cache-write pricing.",
      },
      {
        badge: "DISCOVERY CONTRACT",
        title: "Versioned Catalog Discovery (ai-gateway.v1)",
        detail: "Exposes authoritative logical model capabilities, weights, and protocol flags cleanly via GET /v1/models without exposing upstream provider secrets.",
      },
      {
        badge: "SELF-HOSTED OR APIGO.AI",
        title: "Open-Source Self-Hosting or Managed Enterprise MaaS",
        detail: "Security-strict teams run the full stack inside private VPCs/K8s clusters; teams preferring zero infrastructure overhead consume identical contracts directly via apigo.ai.",
      },
      {
        badge: "OPERATIONAL FOCUS",
        title: "Zero Consumer Billing Clutter",
        detail: "Supplier procurement ledgers strictly govern upstream runtime funds—never bloated with consumer wallets, public signups, coupons, or SaaS invoice widgets.",
      },
    ],
    sec3Title: "4.3 Lyra Engine: Composition Synthesis & Auto Routing Modes",
    sec3Intro:
      "For high-stakes architecture reviews, compliance checks, or cost-performance tuning, administrators publish virtual lyra/<slug> models directly in the console (Figure 6). Every edit creates a versioned definition for exact execution traceability:",
    lyraDiagramCaption: "Figure 6 — Lyra Multi-Model Orchestration Flow (Composition Synthesis & Auto Routing)",
    lyraModes: [
      {
        badge: "COMPOSITION MODE",
        title: "1 Synthesizer + Up to 4 Parallel Candidate Models",
        detail: "Per protocol (/v1/chat/completions, /v1/responses, /v1/messages), fans requests out across up to four candidate models before a designated Synthesizer reconciles discrepancies into one higher-reliability answer (Responses Composition explicitly rejects function tools).",
      },
      {
        badge: "AUTO ROUTING MODE",
        title: "1 Router Model with Dynamic Availability Failover",
        detail: "Snapshots eligible weighted offerings upon save; at runtime, the Router picks the optimal candidate per request complexity while automatically bypassing temporarily unhealthy providers.",
      },
    ],
    sec4Title: "4.4 64 MiB / SSE Tail Synchronous Settlement, OIDC & Harness Integration",
    sec4Intro:
      "Async message queues drop usage rows on process crashes, while naive OIDC scripts mix user logins with model API tokens. AI-Gateway enforces strict enterprise correctness across four controls:",
    settlementTable: {
      headers: ["Control Dimension", "Concrete Engineering Mechanism", "Enterprise Compliance & Cost Impact"],
      rows: [
        [
          "Synchronous Idempotent Settlement",
          "Buffers non-streaming payloads (up to 64 MiB) and holds the final SSE frame until internal billing commits (up to 3 finite-backoff retries within 10s budget).",
          "No unrecorded free responses after crashes; positive supplier ledger balance plus per-member/key USD hard caps reject overspend upfront.",
        ],
        [
          "Zero Double-Billing & lyra-data Outbox",
          "Each real upstream attempt bills cleanly once via Gateway; Lyra reports persist to LYRA_REPORT_OUTBOX_DIR (lyra-data PVC) for replay. Client lyra.hard_cost_cap_usd overrides are rejected.",
          "Eliminates duplicate charges on multi-model runs while guaranteeing audit report recovery across container restarts.",
        ],
        [
          "Scoped Billing Query API",
          "GET /api/v1/billing/records aggregates daily or monthly totals in configured IANA timezones with request counts, token breakdown, and exact USD decimals.",
          "Admins inspect platform-wide spend; members are strictly scoped to their own consumption records.",
        ],
        [
          "PKCE OIDC & Harness Auto-Provisioning",
          "OIDC (PKCE S256 + RS256) binds strictly by (issuer, subject)—never merging local accounts by email; /api/v1/integrations/* provisions installation-scoped project keys (Cache-Control: no-store).",
          "Physically separates X-Platform-Authorization, OIDC Cookies, and sk-apg-... keys; returns HTTP 503 on Redis projection errors for safe idempotent retries.",
        ],
      ],
    },
    outboxNoticeLabel: "DROP-IN HARNESS INTEGRATION",
    outboxNoticeText:
      "Register your self-hosted AI-Gateway URL or apigo.ai MaaS endpoint under Settings -> LLM Gateways inside SkyMythos Harness. Instantly, SkyBot threads, persistent Dev Environments, Task Sandboxes, and Autopilot bots inherit unified multi-protocol routing, Lyra orchestration, and synchronous USD governance.",
  },
  chapter5: {
    headerLabel: "CHAPTER 05 · Six Core Working Surfaces of SkyMythos Harness",
    modules: [
      {
        code: "01",
        title: "5.1 SkyBot: Structuring Conversations into Project Workspaces",
        subtitle: "Quick Chat vs. Project Threads · Shared Workspace Files · Cited Memory · OIDC Pass-Through",
        paragraphs: [
          "Standard AI chat tools dump ad-hoc lookups, long-term file exploration, and formal team deliverables into one flat sidebar. Inside SkyBot, lightweight Quick Chats remain distinct from persistent Project workspaces organized around shared team goals.",
          "Within a Project, multiple independent conversation threads share one project directory, AGENTS.md conventions, and source-cited Project Memory without contaminating the formal engineering Tasks queue with exploratory scratchpads.",
        ],
        bullets: [
          "Slash & Mention Composition: Invoke published Skills, authorized MCP connectors, or specialized AI Employees inline without copy-pasting boilerplate.",
          "Live Transparent Right Rail: Watch real-time tool trajectories, Knowledge citations, artifact tree diffs, and pending human confirmations side by side.",
        ],
        figureCaption: "Figure 7 — SkyBot project workspace with a rollout checklist, policy references and files for handoff (sample data)",
        figureAlt: "SkyBot conversation with a checklist and citations beside the list of project files",
        figureFile: "skybot-project-workspace.png",
        specCards: [
          {
            title: "Quick Chat vs. Project Isolation",
            detail: "Exploratory Q&A stays lightweight while Projects attach shared working trees and durable conventions automatically.",
          },
          {
            title: "Project AGENTS.md & Cited Memory",
            detail: "Every project rule and historical decision carries provenance links so new threads ramp up with zero drift.",
          },
          {
            title: "Strict Operator OIDC Pass-Through",
            detail: "When teammates collaborate inside one Project, every query executes strictly under the active speaker's own Workspace permissions.",
          },
          {
            title: "One-Click Promotion to Task or Skill",
            detail: "Convert validated exploratory threads directly into immutable TaskSpecs or team-wide AI Employee drafts.",
          },
        ],
      },
      {
        code: "02",
        title: "5.2 Tasks & Flows: Deterministic DAG Orchestration for Engineering Delivery",
        subtitle: "Immutable TaskSpec · YAML Flow Templates / WorkNodes · CapabilityLock · Deterministic Unit Gates",
        paragraphs: [
          "Asking a single unbounded agent loop to read, code, test, and verify an enterprise change leads to silent spec drift and skipped checks. Tasks & Flows transforms multi-step delivery into inspectable YAML-defined Flows projected visually as dependency DAGs (Figure 8 & Figure 9).",
          "Each stage executes as an isolated WorkNode (or Flow-local Inline WorkNode) inside a dedicated Task Sandbox with explicit upstream artifact contracts, culminating in a machine-verified Unit Gate returning exit code 0 before human engineers ever review the Diff.",
        ],
        bullets: [],
        diagramCaption: "Figure 8 — SkyMythos Tasks & Flows Multi-Stage Execution Pipeline & Gate Progression",
        figureCaption: "Figure 9 — Engineering workflow with dependencies between analysis, implementation and unit tests (sample data)",
        figureAlt: "Workflow canvas with the Understand node selected and its settings on the right",
        figureFile: "tasks-execution-dag.png",
        specCards: [
          {
            title: "Immutable TaskSpec Freeze",
            detail: "Locks target repo, base branch, Flow version, and user preferences into a secret-free specification before launch.",
          },
          {
            title: "CapabilityLock Digest Pinning",
            detail: "Cryptographically pins Skill and MCP versions per run so upstream edits never break in-flight pipelines.",
          },
          {
            title: "Blocking Deterministic Unit Gates",
            detail: "Runs real lint, typecheck, and unit suites inside the sandbox; any non-zero exit blocks delivery cleanly.",
          },
          {
            title: "Human-Controlled Branch Merges",
            detail: "Presents clean PR Drafts, test logs, and provenance—final merge into protected branches stays strictly human-approved.",
          },
        ],
      },
      {
        code: "03",
        title: "5.3 Autopilot: Managed Agents, Automations & Tiered Durable Approvals",
        subtitle: "Definition vs. Run Separation · smart_approval Classifier · Allow/Ask/Deny Policy · RunJournal v2",
        paragraphs: [
          "Production AI cannot rely on employees clicking 'Continue' inside browser tabs all day. Autopilot powers scheduled Automations and persistent Managed Agent Sessions directly connected to enterprise IM channels.",
          "The platform cleanly separates versioned Automation Definitions from immutable Automation Runs for clean auditability. Before high-impact tool calls run, the smart_approval classifier and tool-level Allow / Ask / Deny rules pause Ask-tier actions inside RunJournal v2, releasing sandbox compute until an accountable reviewer approves resumption.",
        ],
        bullets: [
          "Four Trigger Modes: Manual launch, Cron schedules (e.g., daily ops briefings), signed Webhook endpoints, and external Connector events.",
          "autopilotim Runtime Supervision: Dedicated runtime monitors Managed Agent IM connectivity, token spend waterfalls, and instant escalation cards.",
        ],
        figureCaption: "Figure 10 — Managed agent session with an MCP tool call awaiting approval (sample data)",
        figureAlt: "Session details with parameters and approval controls for sentry.issue.resolve",
        figureFile: "autopilot-mcp-approval.png",
        specCards: [
          {
            title: "Definition vs. Run Audit Split",
            detail: "Editing future schedules or prompts never mutates historical Automation Run logs used for compliance traceability.",
          },
          {
            title: "smart_approval Risk Classification",
            detail: "Read-only diagnostics flow smoothly under Allow policies; writes, external messages, and infra mutators pause cleanly under Ask.",
          },
          {
            title: "Durable RunJournal v2 Checkpoints",
            detail: "Paused approvals consume zero active GPU/CPU slots while waiting hours or days for sign-off, resuming mid-step on confirmation.",
          },
          {
            title: "Unified Trace Waterfall Oversight",
            detail: "Autopilot Usage dashboards correlate IM chats, automation triggers, and OTel traces in one diagnostic view.",
          },
        ],
      },
      {
        code: "04",
        title: "5.4 AI Employees: Reusable Digital Staff with Human-Confirmed Evolution",
        subtitle: "Role Contracts · Least-Privilege Bindings · Evidence-Backed Proposals · Historical Snapshot Safety",
        paragraphs: [
          "Once a senior engineer or finance analyst perfects a rigorous checklist, AI Employees turn that playbook into a discoverable catalog asset comprising Role Name, Visibility, Description, structured Prompt, default compatible Model, and least-privilege Skill/MCP bindings.",
          "Rejection of unsafe self-modifying agents sits at the core of SkyMythos: running experience analysis or employee training generates an inspectable Skill Upgrade Proposal backed by verified source evidence. New instructions save only after explicit human review and never overwrite active historical task snapshots.",
        ],
        bullets: [
          "Two Creation Workflows: Author structured definitions from scratch or distill reusable drafts automatically from high-performing historical sessions.",
          "Zero-Leak Asset Sharing: Catalog visibility grants discovery—never borrowed credentials; runtime always validates the caller's own connector authorization.",
        ],
        figureCaption: "Figure 11 — Employee training with source materials, coaching feedback and a proposed change to responsibilities (sample data)",
        figureAlt: "Training view for the Customer Feedback Analyst with a suggested change awaiting review",
        figureFile: "employees-skill-upgrade.png",
        specCards: [
          {
            title: "Direct Authoring or Experience Distillation",
            detail: "Build standard employees cleanly from templates or extract verified workflows from completed SkyBot sessions.",
          },
          {
            title: "Zero Personal Secrets Attached",
            detail: "Shared employees carry instructions and required tool slots—never the creator's private Git tokens or API keys.",
          },
          {
            title: "Side-by-Side Diff Proposal Review",
            detail: "Shows validity status of candidate source evidence alongside clear prompt diffs before any rule update commits.",
          },
          {
            title: "In-Flight Task Snapshot Isolation",
            detail: "Upgrading an employee affects only future runs; active sandboxes finish safely against their frozen launch snapshot.",
          },
        ],
      },
      {
        code: "05",
        title: "5.5 Enterprise Knowledge: LightRAG Graph & Stratified Memory Governance",
        subtitle: "Draft-to-Release Lifecycle · Hybrid Vector + Knowledge Graph · Exact-Version Citation · Memory Separation",
        paragraphs: [
          "Dumping raw chat logs and unreviewed drafts into one flat vector bucket breaks enterprise trust. Harness Knowledge separates Personal, Workspace, Shared, and Public Release scopes behind a strict Draft -> Single-Doc Published Release -> Indexed pipeline (Figure 12), guaranteeing stale or unapproved drafts never enter live answers.",
          "LightRAG indexes passages and connects related entities across sections. Direct chunk retrieval ranks passages by relevance. In the network egress example in Figure 13, a reviewer can check the document revision and open the original text to confirm where the policy applies.",
        ],
        bullets: [],
        diagramCaption: "Figure 12 — LightRAG Enterprise Knowledge Lifecycle & Same-Version Source Provenance",
        figureCaption: "Figure 13 — Knowledge search results with relevance scores, document revisions and links to the original text (sample data)",
        figureAlt: "Ranked passages about network egress with source versions and links",
        figureFile: "knowledge-lightrag-citation.png",
        specCards: [
          {
            title: "Strict Boundary: Knowledge vs. Memory",
            detail: "Knowledge holds verified SOPs indexed only upon Release; Memory Candidates distill user preferences and project clues asynchronously without polluting policy RAG.",
          },
          {
            title: "Three Scoped Memory Buckets",
            detail: "Personal Memory, source-cited Project Memory, and Employee Memory stay cleanly isolated by owner and frozen cleanly into Engineering Tasks.",
          },
          {
            title: "Feishu & Lark Docx URL Sync",
            detail: "Pull authorized updates from designated cloud Docx URLs into Knowledge drafts for fast review and one-click re-indexing.",
          },
          {
            title: "Transactional Memory Index Outbox",
            detail: "Confirmed memories commit atomically to PostgreSQL before same-transaction Outbox jobs refresh bounded Mem0 retrieval projections.",
          },
        ],
      },
      {
        code: "06",
        title: "5.6 Vault & Inbox: Zero-Plaintext Credentials & Unified Governance Queue",
        subtitle: "Admin Catalog vs. User Auth · Vault Gateway allowedHosts · Zero Env Secrets · ActionProposal Queue",
        paragraphs: [
          "Platform security fails in two classic places: dropping raw upstream credentials inside container environments, and scattering approval requests across dozens of isolated chats until delivery stalls.",
          "SkyMythos separates Admin-maintained Connector Catalogs from User-owned personal OAuth/Git tokens. Every container outbound call passes through a Vault Gateway validating allowedHosts per task—meaning sandboxes never touch plaintext secrets—while cross-workspace ActionProposals, sensitive MCP confirmations, and skill updates converge into one unified Inbox.",
        ],
        bullets: [
          "Missing Connector Fail-Closed Guidance: When a shared Skill requires an unconnected tool, Harness halts cleanly and prompts the operator to authorize their own account rather than borrowing someone else's token.",
          "Instant Revocation Cut-Off: Revoking a personal credential or connector immediately blocks all subsequent outbound proxy requests with full audit logging.",
        ],
        figureCaption: "Figure 14 — Inbox with questions, authorization requests and deliverables for review (sample data)",
        figureAlt: "Questions, authorization requests and deliverables in the Harness inbox",
        figureFile: "vault-inbox-governance.png",
        specCards: [
          {
            title: "Two-Layer Connector Governance",
            detail: "Admins register approved endpoints and OAuth apps; members authenticate individual accounts so credentials never follow shared templates.",
          },
          {
            title: "Vault Gateway allowedHosts Enforcement",
            detail: "Zero API keys or PATs enter container ENV; authorized proxy injection rejects unexpected external domains with EGRESS_DENY.",
          },
          {
            title: "Centralized Inbox Decision Hub",
            detail: "Review pending writes, outbound message drafts, and upgrade diffs across Workspaces from one prioritized approval queue.",
          },
          {
            title: "Immutable Compliance Audit Trail",
            detail: "Every approval grant, operator IdentityLink, and proxied call writes timestamped records ready for internal audit reviews.",
          },
        ],
      },
    ],
  },
  chapter6: {
    headerLabel: "CHAPTER 06 · Cloud-Native Topology, Enterprise IM & Observability Governance",
    sec1Title: "6.1 Five-Layer Architecture & OCI / gVisor / OpenKruise Cloud E2B Runtimes",
    sec1Intro:
      "Inside private data centers and enterprise Kubernetes clusters, SkyMythos Harness deploys across five cleanly decoupled tiers (Figure 15) with three progressive container isolation options matched to organizational risk profiles:",
    archDiagramCaption: "Figure 15 — SkyMythos Harness Five-Layer Cloud-Native Architecture & Sandbox Runtime Options",
    layersTable: {
      headers: ["Platform Layer / Runtime", "Core Infrastructure Components", "High-Availability & Isolation Guarantees"],
      rows: [
        [
          "1. Access & Collaboration Plane",
          "Next.js Web Console, Enterprise IM Gateway (autopilotim), OpenAPI v1 & Enterprise OIDC/SSO.",
          "Unifies Web and chat streams onto one dual-layer RBAC engine with consistent identity checks.",
        ],
        [
          "2. Control Plane & Asset Catalog",
          "Workspace RBAC, TaskSpec compiler, Flow engine, Knowledge publisher, Connectors & RunJournal v2.",
          "Maintains authoritative business state in PostgreSQL with write-only encrypted secret storage.",
        ],
        [
          "3. Model & Knowledge Fabric",
          "AI-Gateway / Lyra (or apigo.ai), LightRAG hybrid PGVector + graph store, Mem0 retrieval projections.",
          "Separates LLM Gateway and Embedding Gateway health monitors across private and compliant external endpoints.",
        ],
        [
          "4. Isolated Compute & 3 Runtimes",
          "Per-user Persistent Dev Env PVC (/workspace & /home/fusion) + 3 Task Sandbox runtime tiers:",
          "(1) Built-in K8s agent-sandbox OCI default; (2) Hardened gVisor runsc kernel isolation; (3) Stateless cloud E2B pools powered by OpenKruise Agents 0.6.0 (e2bpool).",
        ],
        [
          "5. Telemetry & Durable Storage",
          "PostgreSQL, S3-compatible object store, OpenTelemetry Collector & GreptimeDB time-series ledger.",
          "Persists full Traces, Spans, state transitions, and usage totals for production audits and disaster recovery.",
        ],
      ],
    },
    sec2Title: "6.2 Four Platform Security Defenses Beyond Prompt Discipline",
    sec2Intro:
      "Telling a model inside a system prompt not to leak keys or wipe tables is not engineering security. SkyMythos enforces four structural defenses across identity, egress, compute, and execution (Table 10):",
    securityTable: {
      headers: ["Defense Layer", "Underlying Enforcement Mechanism", "Concrete Risk Eliminated"],
      rows: [
        [
          "Layer 1: Dual RBAC & IdentityLink",
          "Organization (Admin/Operations/Member) & Workspace (Admin/Member/Viewer) scopes plus explicit external IM IdentityLink.",
          "Blocks cross-team reading, silent email-based account hijacking, and admin snooping on private sessions.",
        ],
        [
          "Layer 2: Zero-Plaintext Vault Gateway",
          "Secret-free TaskSpecs, zero container env keys, and allowedHosts proxy injection at the egress boundary.",
          "Neutralizes prompt-injection attempts trying to print shell secrets or exfiltrate tokens to arbitrary URLs.",
        ],
        [
          "Layer 3: Sandboxes & NetworkPolicy",
          "OCI / gVisor runsc / OpenKruise E2B sandboxes paired with cluster NetworkPolicy egress rules.",
          "Prevents lateral East-West movement across internal VPC services and restricts unexpected outbound traffic.",
        ],
        [
          "Layer 4: Ask Approvals & RunJournal v2",
          "smart_approval classification, Allow/Ask/Deny tool policies & durable ActionProposal queues.",
          "Smoothly automates read-only checks while halting merges, sends, and production edits until humans sign off.",
        ],
      ],
    },
    sec3Title: "6.3 Five-Channel IM Matrix (Feishu / Lark / Slack / WeCom / DingTalk) & Rules",
    sec3Intro:
      "SkyMythos brings workspace and Managed Agent capabilities directly into the chat apps employees open every morning (Figure 16 & Table 11), governed by strict credential and identity boundaries:",
    imDiagramCaption: "Figure 16 — Five Enterprise IM Channels: SSO, Shared Platform Bot & autopilotim Managed Agent Topology",
    imMatrixTable: {
      headers: ["Enterprise IM Channel", "Enterprise SSO", "Platform Shared Bot", "Managed Agent Independent Bot", "Document sync and MCP access"],
      rows: [
        [
          "Feishu (open.feishu.cn)",
          "Supported (auto-provision policy)",
          "Supported (WebSocket long-conn)",
          "Supported (WebSocket: App ID + App Secret)",
          "Docx sync and built-in MCP",
        ],
        [
          "Lark Global (open.larksuite.com)",
          "Supported (auto-provision policy)",
          "Supported (WebSocket long-conn)",
          "Supported (WebSocket: App ID + App Secret)",
          "Docx sync and built-in MCP",
        ],
        [
          "Slack (api.slack.com/apps)",
          "Supported (auto-provision policy)",
          "N/A (uses Managed Agent)",
          "Supported (HTTP Events API: App ID + Bot Token + Signing Secret)",
          "Personal Auth & Canvas MCP",
        ],
        [
          "WeCom (Admin Console)",
          "Not Supported (IM collaboration)",
          "N/A (uses Managed Agent)",
          "Supported (Smart Bot WebSocket: Bot ID + Secret)",
          "N/A",
        ],
        [
          "DingTalk (open.dingtalk.com)",
          "Not Supported (IM collaboration)",
          "N/A (uses Managed Agent)",
          "Supported (Stream API: AppKey + AppSecret + RobotCode)",
          "N/A",
        ],
      ],
    },
    sec4Title: "6.4 Four Hard Governance Rules for Enterprise Identity & IM",
    imRules: [
      {
        title: "One Active Organization Channel & PostgreSQL Required",
        detail: "IM connectors require persistent PostgreSQL mode. Multiple configs may exist, but only one activates per Organization; switching from Feishu/Slack to IM-only channels (WeCom/DingTalk) immediately disables legacy SSO & bots while preserving local passwords.",
      },
      {
        title: "Write-Only Encrypted App & Signing Secrets",
        detail: "Every Bot Token, App Secret, and Signing Secret encrypts on write—console pages and RPC endpoints never echo plaintext back.",
      },
      {
        title: "1:1 IdentityLink & Zero Implicit Email Merging",
        detail: "Auto-provisioning places first-time SSO logins strictly as Members in Public Workspace; existing local users link 1:1 explicitly via Profile -> Login Methods and must hold a local password before unlinking.",
      },
      {
        title: "Per-Speaker Permissions in Group Chats",
        detail: "Whether replying in DMs or busy channels, bots resolve the exact current speaker's IdentityLink to enforce their personal RBAC scope—unbound participants cannot borrow the group owner's rights.",
      },
    ],
    sec5Title: "6.5 OpenTelemetry Four-View Drilldown, Ecosystem Matrix & Honest Boundaries",
    sec5Intro:
      "Rather than dumping raw container IDs on operators, Observability organizes four synchronized views alongside the Autopilot Usage dashboard (Table 12):",
    observabilityTable: {
      headers: ["Observability View & Route", "Primary Telemetry Signals", "Three-Step Root-Cause Workflow"],
      rows: [
        [
          "Overview (observability)",
          "Workspace-wide execution activity, pass/fail breakdown & high-latency hotspots.",
          "Step 1: Pinpoint the origin business object first (SkyBot Turn, Managed Session, Task Attempt, or Automation Run).",
        ],
        [
          "Executions (?scope=runs)",
          "Filterable execution records (including scope=managed_agent) showing Context & Knowledge hits.",
          "Step 2: Audit exact mounted Knowledge releases and tool arguments to spot oversized raw bindings.",
        ],
        [
          "Usage & Cost / Autopilot Usage (cowork/dashboard)",
          "Input/output/cache token spend by model and entry point with embedded Trace waterfalls.",
          "Step 3: Inspect OpenTelemetry Trace & Span trees down to individual LLM calls, sandbox commands, and gate retries.",
        ],
        [
          "Collection Health (?scope=collection)",
          "Live telemetry ingestion pipeline check across OTel Collector, GreptimeDB & gateway rate cards.",
          "Invariant: Unknown or missing dashboard cost rows never mean zero-cost inference—always verify pricing tables and Collector health.",
        ],
      ],
    },
    diagnosticSignals: [
      {
        badge: "SIGNAL 01",
        title: "Context Bloat Signal",
        detail: "Multi-turn input tokens spiking alongside tiny outputs indicate unbounded raw logs in prompts; switch to named outputs and on-demand LightRAG queries.",
      },
      {
        badge: "SIGNAL 02",
        title: "Gate Retry Loop Signal",
        detail: "Repeated WorkNode attempts hitting identical test errors require inspecting the failing Span log and tightening constraints rather than blind retries.",
      },
      {
        badge: "SIGNAL 03",
        title: "Collection & Pricing Check",
        detail: "Empty charts trigger immediate checks on OTel Collector ingestion and AI-Gateway logical model pricing metadata.",
      },
    ],
    sec6Title: "6.6 Full-Stack Comparison & Three Honest Engineering Boundaries",
    comparisonTable: {
      headers: ["Capability Dimension", "Generic AI Chat", "Personal Coding CLI", "Static RPA / Workflows", "SkyMythos Full-Stack"],
      rows: [
        [
          "Endpoint Execution & OS Isolation",
          "None",
          "Strong local edits, weak policy fences",
          "Scripted UI selectors",
          "Solir 4-OS native + Seatbelt/bwrap/Token + INV-09 dual-sign",
        ],
        [
          "Multi-Protocol Routing & Billing",
          "Single vendor or seat pricing",
          "Scattered personal API keys",
          "Async logging drops rows",
          "AI-Gateway/Lyra (64 MiB/SSE sync commit + USD caps)",
        ],
        [
          "Asset Reuse Without Secret Leaks",
          "Copy-pasted text prompts",
          "Local dotfiles don't scale",
          "No Knowledge Graph grounding",
          "AI Employees + LightRAG Releases + Zero-Plaintext Vault",
        ],
        [
          "Deterministic Gates & Full Traces",
          "Manual visual proofreading",
          "Terminal scrollback only",
          "Node HTTP status only",
          "TaskSpec + Unit Gate + RunJournal v2 + OTel/GreptimeDB",
        ],
      ],
    },
    boundaries: [
      {
        badge: "BOUNDARY 01 · PRIVATE DEPLOY ≠ ZERO EGRESS",
        title: "Hosting inside your cluster does not stop configured outbound calls",
        detail: "Prompts and tool payloads still leave your VPC whenever LLM Gateways, Git hosts, or IM connectors point to external endpoints; every egress rule must pass security sign-off.",
      },
      {
        badge: "BOUNDARY 02 · TASK FINISHED ≠ AUTO-MERGED",
        title: "Harness delivers verified diffs; humans retain merge & release authority",
        detail: "Automated Unit Gates prove build and test health inside sandboxes, but protected-branch merges and production deployments always remain under engineering CI/CD control.",
      },
      {
        badge: "BOUNDARY 03 · DEMO VIEWS ≠ CLUSTER ACCEPTANCE",
        title: "Interactive docs and sample decks illustrate workflows only",
        detail: "Production scale rollouts require validating gVisor/E2B runtimes, PVC persistence, backups, and high availability directly inside the enterprise target cluster.",
      },
    ],
  },
  chapter7: {
    headerLabel: "CHAPTER 07 · Eight Enterprise Roles & Six In-Depth Playbooks",
    sec1Title: "7.1 Departmental Panorama Across R&D, IT & Five Core Business Functions",
    sec1Intro:
      "Deploying SkyMythos means engineering and business units share one security perimeter, one Knowledge base, and one governed gateway rather than maintaining disconnected AI silos (Table 14):",
    rolesTable: {
      headers: ["Department / Role", "High-Frequency Workflows", "Core Stack Capabilities Used", "Standard Deliverable & Human Gate"],
      rows: [
        [
          "Engineering",
          "Scoped feature work, cross-file edits, test additions, PR pre-reviews & multi-repo triage.",
          "Solir ADE, Tasks & Flows, Persistent Dev PVC, Unit Gates.",
          "Verified Git Diff, gate logs & risk summary; engineers own Code Review & merge.",
        ],
        [
          "Product Management",
          "Multi-channel user feedback clustering, PRD readiness gap checks & release alignment.",
          "SkyBot Projects, LightRAG spec graph, AI Employees.",
          "Evidence-cited attribution reports & release checklists; PM owns roadmap priorities.",
        ],
        [
          "IT & Admin",
          "Model quota governance, Workspace access & audit sweeps, internal IT self-service Q&A.",
          "AI-Gateway/Lyra Console, OTel 4 views, Autopilot.",
          "Access audits & quota reports; Admin executes account disables & key rotations.",
        ],
        [
          "Human Resources (HR)",
          "Structured resume screening, compliance agreement drafting, offboarding checklists & payroll cross-checks.",
          "HR AI Employee, Handbook LightRAG Releases, Vault isolation.",
          "Policy-cited checklists & draft agreements; HRBP signs final offers, seals & pay changes.",
        ],
        [
          "Finance & Audit",
          "Expense pre-audits, multi-channel ledger reconciliation & monthly FP&A variance commentary.",
          "Sandbox Python verification, Tax/Expense Knowledge Releases.",
          "Source-mapped variance workpapers & audit scripts; Finance Lead approves bookings & payouts.",
        ],
        [
          "Legal & Compliance",
          "Third-party contract playbook comparison, redline clause flagging & obligation extraction.",
          "LightRAG standard templates, Review Skills, Inbox review.",
          "Redline comparison tables & fallback wording; qualified counsel signs legal opinions.",
        ],
        [
          "Marketing & Ops",
          "Voice-of-customer synthesis, brand guideline checks, multi-channel asset adaptation & SOPs.",
          "SkyBot shared workspace, Brand Knowledge Releases, Autopilot.",
          "Weekly attribution digests & channel-ready drafts; Ops Lead approves public release.",
        ],
        [
          "Sales & Solutions",
          "Account prep briefs, RFP technical questionnaire drafting & structured call recaps.",
          "Approved Product Knowledge & Case Libraries, Lark/Slack Bot.",
          "Cited RFP drafts & account briefs; Sales owns pricing, discounts & commercial commitments.",
        ],
      ],
    },
    sec2Title: "7.2 Case 01: Multi-Repo Git Delivery with Deterministic Gates",
    sec3Title: "7.3 Cases 02–03: 24/7 IM SRE Incident Triage & Finance Reconciliation",
    sec4Title: "7.4 Cases 04–06: Legal/HR Compliance, Lark Briefings & AI Compounding",
    cases: [
      {
        code: "CASE 01 · SOFTWARE ENGINEERING",
        title: "Mid-Sized R&D Org: Deterministic Multi-Repo Feature Delivery",
        subtitle: "Replacing unbounded chat coding with TaskSpec, CapabilityLock & blocking Unit Gates",
        roleTag: "Owner: Engineering Teams · Stack: Solir + Tasks & Flows + Dev PVC + Vault",
        background: "Maintainers across core microservices lost ~40% of senior capacity to repetitive endpoint extensions, validation wiring, and test scaffolding. Generic chat tools ignored repo lint rules and broke cross-module conventions.",
        dilemmas: [
          "Copy-pasted snippets routinely failed local lint and type checks across varying developer laptops;",
          "Senior engineers refused to drop private Git access tokens into shared automation scripts.",
        ],
        harnessSolution: "Tech leads published a 4-node Flow Template (Scope -> Edit -> Test Additions -> Pre-Review). Developers launch runs via personal OIDC; TaskSpec freezes base branches and CapabilityLocks while Vault proxies personal Git rights into an isolated Task Sandbox.",
        deliverablesContract: "Delivers clean PR Draft Diffs, change briefs, and exit-code-0 Unit Gate logs; protected-branch auto-merges remain explicitly disabled.",
        takeaway: "Engineers shift time from boilerplate scaffolding to architectural review while keeping personal Git tokens completely off disk.",
      },
      {
        code: "CASE 02 · SRE & ON-CALL OPERATIONS",
        title: "24/7 Platform SRE: Feishu / Slack Managed Agent Triage Loop",
        subtitle: "Combining Allow read-only OTel checks with Ask mutation approvals inside chat",
        roleTag: "Owner: SRE / IT Ops · Stack: autopilotim + smart_approval + OTel Trace Waterfall",
        background: "Off-hours deploys and traffic spikes flooded incident channels, forcing on-call engineers to jump across three consoles to correlate traces, pod probes, and gateway spend—averaging over 25 minutes per initial triage.",
        dilemmas: [
          "Giving chat bots unrestricted restart powers risks cascading outages, while static FAQ bots cannot inspect live telemetry;",
          "Shared channels include non-privileged staff who must not escalate access through @mentions.",
        ],
        harnessSolution: "Ops deployed a Managed Agent supervised by autopilotim inside Feishu/Slack. Read-only OTel Span lookups and AI-Gateway health checks run under Allow policies, whereas pod restarts or rate-limit edits pause under Ask. Every turn enforces the current speaker's own IdentityLink.",
        deliverablesContract: "Posts sub-minute Trace root-cause summaries in thread alongside high-contrast Ask approval cards; approved actions resume mid-flight via RunJournal v2.",
        takeaway: "Automates diagnostic legwork immediately while preserving strict human sign-off over every production state mutation.",
      },
      {
        code: "CASE 03 · FINANCE & INTERNAL AUDIT",
        title: "Finance & Audit: Cross-Ledger Reconciliation & Zero-Hallucination Policy Checks",
        subtitle: "Auditable Sandbox Python calculations paired with exact-version LightRAG citations",
        roleTag: "Owner: Finance / Internal Audit · Stack: Sandbox Python + LightRAG Policy Releases",
        background: "Month-end close and quarterly audits forced analysts to reconcile payment gateway exports, ERP ledgers, and employee expense receipts against freshly revised travel reimbursement caps.",
        dilemmas: [
          "Direct LLM mental arithmetic across hundreds of ledger lines invites subtle rounding errors unacceptable to controllers;",
          "Stale cached policy PDFs cause compliance false positives during audits.",
        ],
        harnessSolution: "Controllers published the current T&E manual as a LightRAG Release and configured a Finance AI Employee instructed to execute all arithmetic strictly via deterministic Python scripts inside the sandbox, linking every exception flag to exact policy clauses.",
        deliverablesContract: "Outputs cross-ledger variance workpapers, verifiable Python reconciliation scripts, and source-badged policy extracts; final journal bookings and payouts stay human-approved.",
        takeaway: "Marries code-exact arithmetic with version-pinned policy citations to meet rigorous audit standards.",
      },
      {
        code: "CASE 04 · LEGAL & HUMAN RESOURCES",
        title: "Legal & HR Partnership: Playbook Contract Redlining & Compliance Docs",
        subtitle: "Workspace RBAC segregation + standard playbook diffing + Inbox review gates",
        roleTag: "Owner: Legal / HRBP · Stack: Private Workspaces + LightRAG Templates + Inbox",
        background: "Peak procurement quarters swamped Legal with third-party vendor contracts while HR teams juggled multi-region role transfers, offboarding checklists, and statutory leave proration under tight SLA pressure.",
        dilemmas: [
          "Unpublished deal terms and compensation records cannot bleed across departments or enter generic model training;",
          "Draft rigor varied widely across junior staff, risking missed procedural notifications.",
        ],
        harnessSolution: "Separate RBAC-isolated Workspaces govern Legal and HR (invisible even to Organization IT admins). Approved Employee Handbooks and Playbooks anchor AI Employee drafts, routing high-risk clauses and separation packages cleanly to senior reviewers via Inbox.",
        deliverablesContract: "Delivers clause deviation tables, suggested fallback wording, and handover checklists—never authorizing autonomous sending or contract execution.",
        takeaway: "Embeds senior compliance rigor into daily front-line execution while protecting sensitive employment records.",
      },
      {
        code: "CASE 05 · OPERATIONS & BRIEFINGS",
        title: "Business Operations: Lark-Synced Knowledge & Automated Morning Briefings",
        subtitle: "Cloud Docx URL synchronization × Cron Automation × Explicit failure alerts",
        roleTag: "Owner: Ops / PM / Leadership · Stack: Lark Docx Sync + Cron Automation + OTel",
        background: "Leadership decisions scattered daily across Lark chats, release notes, support escalations, and BI sheets—costing operations leads 90 minutes each morning to compile executive alignment briefs.",
        dilemmas: [
          "Static PDF uploads turn stale within 48 hours as living workspace docs evolve continuously;",
          "Silent cron failures left teams unprepared ahead of morning standups.",
        ],
        harnessSolution: "Ops connected authorized Feishu/Lark Docx URLs into Knowledge drafts for fast release publishing, then scheduled an 8:00 AM Cron Automation reconciling release notes, issue clusters, and health signals with source-cited links directly into executive channels.",
        deliverablesContract: "Delivers citation-backed morning briefings on schedule while surfacing explicit OTel / Console alerts whenever upstream connector tokens expire.",
        takeaway: "Keeps organizational truth fresh automatically while replacing silent script failure with actionable observability.",
      },
      {
        code: "CASE 06 · INSTITUTIONAL COMPOUNDING",
        title: "Enterprise AI CoE: Compounding Front-Line Wins into Standard Employees",
        subtitle: "Memory Distillation proposals × Lyra Composition & Auto cost-performance routing",
        roleTag: "Owner: AI Center of Excellence · Stack: Employee Training + Lyra + Billing API",
        background: "Six months post-launch, high-performing teams had uncovered a dozen standout prompt-and-tool workflows stuck inside private threads, while naive default routing to flagship models inflated monthly token spend.",
        dilemmas: [
          "Scaling winning employee playbooks to hundreds of teammates without destabilizing active pipelines;",
          "Cutting preprocessing spend without degrading synthesis accuracy on complex audits.",
        ],
        harnessSolution: "The CoE harvested validated SkyBot trajectories into human-reviewed Skill Upgrade Proposals before publishing standardized AI Employees. Simultaneously, AI-Gateway Billing analytics guided migrating routine classification to fast Auto candidates while reserving Lyra Composition for final synthesis.",
        deliverablesContract: "Built a library of 28 production-tested organizational AI Employees within two quarters while trimming wasted retry and over-tiered token costs substantially.",
        takeaway: "Realizes the core SkyMythos promise: agents shoulder the execution grind while verified playbooks and cost governance compound inside the company.",
      },
    ],
  },
  chapter8: {
    headerLabel: "CHAPTER 08 · Private Deployment, POC Verification & Conclusion",
    sec1Title: "8.1 Onboarding Matrix, True Egress Audit & Six-Step POC Evidence Checklist",
    sec1Intro:
      "To move from architectural review to hard empirical proof within a focused 2-week POC, establish clear cross-team ownership upfront (Table 15)—noting that infrastructure admin privileges never automatically grant read access to private workspace content:",
    prepTable: {
      headers: ["Onboarding Workstream", "Concrete Prerequisites to Confirm", "Recommended Owner"],
      rows: [
        [
          "1. Scoped Pilot Charter",
          "Pick 1–2 bounded tasks (e.g., scoped repo change or audit check), test inputs, deliverables & explicit exclusions.",
          "Business / R&D Lead",
        ],
        [
          "2. Identity & Workspace Map",
          "Pilot roster, enterprise SSO (Feishu/Lark/Slack/OIDC), Organization & Workspace role assignments.",
          "Org Admin / IT",
        ],
        [
          "3. Gateways & Tool Access",
          "Self-hosted AI-Gateway or apigo.ai endpoints, LLM/Embedding URLs, Git & approved MCP allowlists.",
          "Platform Ops / Architect",
        ],
        [
          "4. Cluster & Storage Readiness",
          "Kubernetes version, PVC StorageClass, NetworkPolicy outbound rules & private container registry.",
          "Infra / Security Team",
        ],
        [
          "5. Authoritative Knowledge Scope",
          "Seed policy/spec doc selection, source access rules, IM sync scope & archive policies.",
          "Knowledge Steward",
        ],
      ],
    },
    egressWarningTitle: "Pre-Pilot Security Check: Private Hosting ≠ Zero Outbound Data",
    egressWarningText:
      "Deploying control planes and sandboxes inside your cluster establishes infrastructure ownership, but prompts, snippets, and tool arguments still traverse every external link you configure. Audit four real paths before go-live:",
    egressChecklist: [
      "Inference Paths: Verify whether LLM and Embedding Gateways route to internal private GPUs or approved external cloud endpoints.",
      "Code & Connector Egress: Inspect exact firewall targets for Git hosts, Feishu/Lark/Slack/WeCom/DingTalk, and external MCP servers.",
      "Durable State & Telemetry: Confirm encryption and access scoping across PostgreSQL, S3-compatible object stores, and OTel/GreptimeDB.",
      "Revocation Cut-Off Drill: Intentionally revoke one pilot user's credential mid-trial and verify subsequent proxy requests fail immediately.",
    ],
    sec2Title: "8.2 Six-Step Standardized POC Evidence Workflow (Logs & Screenshots Over Estimates)",
    sec2Intro:
      "Documentation demos illustrate mechanics only. Technical and security leads should validate all six gates below inside the live pilot cluster and capture timestamped artifacts:",
    pocSteps: [
      {
        num: "01",
        title: "Real Auth & Scope Isolation",
        standard: "Log in with real SSO/local accounts; verify Workspace boundaries hold and admins cannot browse private sessions.",
        evidence: "Artifact: SSO IdentityLink & cross-space deny view",
      },
      {
        num: "02",
        title: "Live Gateway Attribution",
        standard: "Complete real LLM and Embedding calls; confirm AI-Gateway logs attribute exact model IDs and owner keys cleanly.",
        evidence: "Artifact: /api/v1/billing/records & response ID",
      },
      {
        num: "03",
        title: "Persistent Dev Machine PVC",
        standard: "Write test files under /workspace inside Personal Dev Env, restart or recreate pod, and verify zero data loss.",
        evidence: "Artifact: PVC bind status & post-restart checksum",
      },
      {
        num: "04",
        title: "Knowledge Release & Provenance",
        standard: "Confirm unpublished drafts stay hidden from RAG; publish doc and verify citations open the exact source release.",
        evidence: "Artifact: Release log & side-by-side source highlight",
      },
      {
        num: "05",
        title: "End-to-End Pilot Task & Trace",
        standard: "Execute the scoped Task (CapabilityLock + exit-0 Unit Gate) or Autopilot flow and inspect complete OTel Spans.",
        evidence: "Artifact: TaskSpec snapshot, Diff & OTel Trace tree",
      },
      {
        num: "06",
        title: "Independent 3-Way Sign-Off",
        standard: "Record separate conclusions for Runtime Ready, Automated Gate Passed, and Business Accepted before wider rollout.",
        evidence: "Artifact: Pilot summary covering versions, topology & gaps",
      },
    ],
    sec3Title: "8.3 Four-Phase Enterprise Rollout Roadmap",
    roadmapTable: {
      headers: ["Rollout Phase", "Target Scope & Key Engineering Actions", "Exit Criteria to Advance"],
      rows: [
        [
          "Phase 1: Client Sovereignty First",
          "Equip core engineers with open-source Solir (Stave×Clef) + OS sandboxes; unify keys under AI-Gateway / apigo.ai.",
          "Zero stray personal keys on laptops; smooth daily workflow behind gateway spend caps.",
        ],
        [
          "Phase 2: Private Harness POC",
          "Deploy Harness + Dev PVCs on private K8s; execute 1–2 scoped R&D or business pilots through all 6 POC gates.",
          "Timestamped evidence across all 6 gates signed off by Engineering and InfoSec leads.",
        ],
        [
          "Phase 3: IM & Multi-Department Scale",
          "Integrate Feishu/Lark/Slack/WeCom/DingTalk SSO & Managed Agents; validate gVisor or OpenKruise Cloud E2B pools as needed.",
          "Department RBAC audits clean, USD budgets enforced, high-risk actions consolidated in Inbox.",
        ],
        [
          "Phase 4: Institutional Compounding",
          "Institutionalize DR backup drills, OTel/GreptimeDB ledger audits & regular Employee training proposal reviews.",
          "Teams continuously compound verified AI Employees and Knowledge Releases with measurable cost optimization.",
        ],
      ],
    },
  },
  closing: {
    headerLabel: "CLOSING · Conclusion & Official Channels",
    eyebrow: "CONCLUSION & FULL-STACK NAVIGATION",
    title: "Keep Uncertainty Inside the Sandbox. Keep Capabilities Inside Your Enterprise.",
    paragraphs: [
      "Foundation models will continue advancing at a rapid pace, yet long-term enterprise differentiation never comes from chasing whichever chat wrapper launched last week. Durable advantage belongs to teams that embed institutional playbooks, deterministic engineering checks, and un-bypassable security perimeters into an enduring governance foundation.",
      "From open-source Solir on every developer's workstation, through synchronous multi-model AI-Gateway and Lyra routing, to SkyMythos Harness orchestrating people, cloud sandboxes, AI Employees, and LightRAG knowledge—our architecture stays anchored on one principle: let AI execute inside controlled boundaries while verified capabilities stay permanently yours.",
    ],
    manifestoBox:
      "Core Conviction: Confine autonomous AI execution inside sandboxes and hard gates so every human-verified method and insight compounds permanently inside your organization.",
    ctaHeading: "Schedule a 2-Week Private POC or Full-Stack Briefing",
    ctaLead:
      "Connect with the SkyMythos Product & Architecture team for private cluster sizing guides, open-stack deployment blueprints, or a live walkthrough tailored to your workflows.",
    ctaPrimary: "Book Enterprise POC",
    ctaDocs: "Explore Full Documentation",
    ctaSecurity: "Security & Compliance",
    contacts: [
      { label: "Architecture & Support", value: "support@skymythos.ai", href: "mailto:support@skymythos.ai" },
      { label: "Discord Open Community", value: "discord.gg/4wza2cWFA", href: "https://discord.gg/4wza2cWFA" },
      { label: "X (Twitter)", value: "@skymythos", href: "https://x.com/skymythos" },
      { label: "Open-Source Repositories", value: "github.com/apigo-labs", href: "https://github.com/apigo-labs" },
      { label: "Managed Enterprise MaaS", value: "apigo.ai", href: "https://apigo.ai" },
      { label: "Full Technical Docs", value: "skymythos.ai/docs", href: "/docs" },
    ],
    backNote:
      "Export cleanly as an A4 document via your browser Print / Export PDF dialog (the floating toolbar hides automatically, paginating cleanly across all 24 sheets).",
  },
};
