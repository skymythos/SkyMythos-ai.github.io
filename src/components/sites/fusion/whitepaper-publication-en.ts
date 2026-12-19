import type { PaperPage } from "./whitepaper-publication-types";

export const enEnterprisePages: PaperPage[] = [
  {
    section: "Product selection",
    title: "Start with work you can evaluate",
    lead:
      "Choose a recurring piece of work with a clear deliverable and someone who can accept it. Find out where the work gets held up today. Teams may spend time gathering scattered material, resolving conflicting records or waiting for a review. Start with a task that already has a review standard and samples you can share safely.",
    points: [
      [
        "Define the work",
        "Have the business owner bring a recent sample and specify the permitted inputs, expected output, required checks and intended recipient. Use the same criteria for the existing and AI-assisted processes. Track exceptions that require someone to interpret evidence or make a decision.",
      ],
      [
        "Measure the full cost",
        "Measure elapsed time from receipt of the required inputs to acceptance of the deliverable. Track time spent preparing, reviewing and reworking the output. Record model spend separately and compare cost per accepted deliverable. Where workloads vary, compare cases of similar complexity and input quality.",
      ],
    ],
    table: {
      headers: ["Candidate", "Deliverable", "Measures"],
      rows: [
        ["Software change", "Code diff and test results", "Staff time, rounds of rework"],
        ["Business review", "Brief and reproducible analysis", "Turnaround, sample check pass rate"],
        ["Document screening", "Checklist and unresolved items", "Citation accuracy, first-pass acceptance"],
      ],
    },
    takeaway: [
      "Agree on the acceptance criteria",
      "Use representative samples and records from the current process to set the quality, turnaround and cost thresholds before the pilot begins.",
    ],
  },
  {
    section: "Product selection",
    title: "How the three products work together",
    lead:
      "Solir gives developers a local workspace. Lyra Gateway (AI-Gateway) manages model access and usage for applications. SkyMythos Harness gives teams a place to do work together, use approved resources and review deliverables. Each product can address a need on its own or support a shared workflow.",
    points: [
      [
        "Begin with the team's immediate need",
        "Developers working with several coding agents in approved repositories can start with Solir. A platform team managing several AI applications can bring provider access and model spend together in Lyra Gateway. A department that needs shared knowledge and human review can start in a Harness workspace.",
      ],
      [
        "Specify what teams will hand off",
        "For a feature launch, an engineer can scope the change in Solir and hand over a reviewable diff and test results. The project team can check the launch checklist and supporting evidence in Harness. With Harness connected to Lyra Gateway, the platform team can trace calls and spend for the applications using it.",
      ],
    ],
    table: {
      headers: ["Product", "Primary users", "Pilot deliverable"],
      rows: [
        ["Solir", "Developers", "Reviewable changes and checks"],
        ["Lyra Gateway", "Platform and application teams", "Shared model catalog and usage view"],
        ["SkyMythos Harness", "Business teams and platform admins", "Deliverables, evidence and review records"],
      ],
    },
    takeaway: [
      "Choose by owner and outcome",
      "Identify the work each team owns and the source material, checks and access each handoff requires.",
    ],
  },
  {
    section: "Product selection",
    title: "Solir for day-to-day development",
    lead:
      "Solir is an open-source workspace for local development. Developers can use approved coding agents such as Codex and Claude Code within the same project, manage separate sessions and see which items are in progress or ready for acceptance.",
    points: [
      [
        "Organize work in an existing repository",
        "To add input validation, select the repository and branch, then open a session to clarify requirements and assign work for the change and regression tests. Inspect the actual diff and test results locally before submitting it through the team's code review process. The task board keeps status and acceptance criteria in view.",
      ],
      [
        "Confirm file and external access",
        "Grant access to the working directories the task needs and provide reference repositories as read-only. When external access requires a decision, check the destination and purpose before approving. Confirm device, operating system and installation requirements before the pilot, and verify the required tools on the team's actual machines.",
      ],
    ],
    table: {
      headers: ["Step", "Developer action", "Review evidence"],
      rows: [
        ["Scope", "Select a project and branch", "Change scope and open questions"],
        ["Implement and test", "Work through edits and checks", "Code diff and test results"],
        ["Hand off", "Request code review", "Accepted changes and review notes"],
      ],
    },
    takeaway: [
      "Try one small change",
      "Use a change that is easy to revert and review. Check directory access, task status and the handoff against the team's usual practice.",
    ],
  },
  {
    section: "Product selection",
    title: "Model access, routing and spend",
    lead:
      "When several departments embed models in their applications, platform teams need a common view of approved models, charge attribution and spending limits. Lyra Gateway brings provider access, the model catalog and usage records together. Enterprises can self-host the open-source gateway or evaluate apigo.ai for managed model service.",
    points: [
      [
        "Attribute usage to the right owner",
        "Give each member or application a credential with the appropriate model access and spending limit. Send test requests to check which models the caller can use and how the gateway records usage and charges. Check how the application handles a spending limit or an unavailable provider.",
      ],
      [
        "Evaluate model strategies with Lyra",
        "Try automatic routing among approved models for recurring text work such as feedback classification. For a synthesis task, try combining model outputs and have a reviewer assess the result. Composition can make several underlying model calls. Include actual usage and turnaround in the comparison.",
      ],
    ],
    table: {
      headers: ["Strategy", "Sample task", "What to check"],
      rows: [
        ["Fixed model", "Batch work with consistent criteria", "Quality variance and charge attribution"],
        ["Lyra Auto", "Recurring text classification", "Classification quality and latency"],
        ["Lyra Composition", "Synthesis across several perspectives", "Review effort and actual usage"],
      ],
    },
    takeaway: [
      "Compare strategies on the same sample",
      "Measure acceptance, turnaround and spend before deciding which options to make available to applications.",
    ],
  },
  {
    section: "Harness workflows",
    title: "Project collaboration in SkyBot",
    lead:
      "A launch involves product, engineering and operations. In SkyBot, the team can create a project to keep the launch scope, working files and confirmed decisions together over time.",
    points: [
      [
        "Share files across workstreams",
        "Keep progress in the main conversation. Use separate threads to collect launch requirements or prepare a rollback plan. Threads share the project files, and project memory can retain decisions alongside their sources.",
      ],
      [
        "Prepare a checklist people can verify",
        "Ask SkyBot to draft a checklist against the published launch policy and save it as a deliverable. The owner verifies each item against the policy and working files, then follows up on open items.",
      ],
    ],
    figure: {
      file: "skybot-project-workspace.png",
      alt: "A SkyBot project conversation with go-live checks, policy references and deliverable files",
      caption: "The rollout checklist cites the policy behind each check, with files for review shown on the right (example).",
    },
    takeaway: [
      "Test the handoff",
      "Ask a colleague joining the project to reconstruct a decision from the project files and citations. Capture any missing evidence.",
    ],
  },
  {
    section: "Harness workflows",
    title: "Engineering delivery with Tasks & Flows",
    lead:
      "When a release needs an input validation change, the engineering lead can create a Task and specify the scope, the code baseline and the checks the change must pass.",
    points: [
      [
        "Define each step and its output",
        "Sequence requirements review, implementation and tests in a Flow. The task runs in an isolated environment and produces a reviewable code diff, change notes and test results.",
      ],
      [
        "Run checks before code review",
        "Use automated checks to hold back changes that fail the team's criteria. After the checks pass, an engineer verifies that the changes address the requirement and cover invalid inputs, then follows the repository's review and merge process.",
      ],
    ],
    figure: {
      file: "tasks-execution-dag.png",
      alt: "A Tasks & Flows canvas with requirements, implementation and unit test steps",
      caption: "The flow shows which steps depend on one another and displays the selected step's settings on the right (example).",
    },
    takeaway: [
      "Exercise the failure path",
      "Confirm that a deliberately failing test blocks delivery and that a passing task includes test results a reviewer can inspect.",
    ],
  },
  {
    section: "Harness workflows",
    title: "Managed Agents and Automations",
    lead:
      "After a launch, teams need regular status reports and a way to investigate individual alerts. Autopilot supports scheduled workflows and Managed Agents that colleagues can query on demand.",
    points: [
      [
        "Schedule a recurring check",
        "Run a trial of the daily alert summary using approved data sources. Confirm the data scope and report format, then enable the schedule. Use individual run records to inspect results and diagnose failures.",
      ],
      [
        "Ask before making a change",
        "An on-call person can query a Managed Agent through a connected bot. Require approval for tools that resolve an alert. The reviewer can inspect the target and request details before approving or declining the action.",
      ],
    ],
    figure: {
      file: "autopilot-mcp-approval.png",
      alt: "A Managed Agent session awaiting approval for a tool call that would resolve an alert",
      caption: "The Managed Agent session shows the alert resolution request and gives the reviewer a decision to make (example).",
    },
    takeaway: [
      "Rehearse both decisions",
      "Use a test alert to confirm that a rejection leaves its status intact and an approval lets the session continue.",
    ],
  },
  {
    section: "Harness workflows",
    title: "Build a reusable AI Employee",
    lead:
      "Customer feedback keeps arriving after a launch. The product team can encode its tested classification method in a Harness AI Employee so that colleagues apply the same criteria.",
    points: [
      [
        "Define the scope and output",
        "Give the feedback analyst role approved categories and authorized samples. Ask it for the issue category, the supporting source and questions to resolve. Colleagues use the shared role within their individual access permissions.",
      ],
      [
        "Review changes with the team",
        "Use misclassified cases as coaching examples. Harness turns that experience into suggested changes to the role. The owner checks the evidence and expected impact, saves the approved changes and tests the role on fresh samples.",
      ],
    ],
    figure: {
      file: "employees-skill-upgrade.png",
      alt: "An AI Employee for customer feedback with coaching material and a proposed change to its responsibilities",
      caption: "A reviewer checks the role's proposed updates against the coaching material and feedback (example).",
    },
    takeaway: [
      "Test cases that invite disagreement",
      "Check that the role flags feedback with weak evidence and identifies classifications that require a decision from the business owner.",
    ],
  },
  {
    section: "Harness workflows",
    title: "Work from published company knowledge",
    lead:
      "A launch policy may go through several revisions. The Harness knowledge base lets teams publish approved content and trace an AI citation to the source revision.",
    points: [
      [
        "Confirm the document is searchable",
        "The document owner saves a draft, publishes it after review and checks indexing status. Search draws on published, searchable material. Use a real work question to check that the new policy can be found.",
      ],
      [
        "Check scope against the cited passage",
        "If a launch checklist cites the outbound network policy, open the passage to check its revision, context and intended audience. Ask the document owner to resolve items for which the available passages provide weak evidence.",
      ],
    ],
    figure: {
      file: "knowledge-lightrag-citation.png",
      alt: "Search result passages for the outbound network policy, with relevance, revision and a source link",
      caption: "A passage search locates the outbound policy and provides access to the cited revision (example).",
    },
    takeaway: [
      "Test a policy update",
      "Run a query before publication and again once indexing completes. Check that the new response cites the expected revision.",
    ],
  },
  {
    section: "Harness workflows",
    title: "Handle decisions in Inbox",
    lead:
      "Around a launch, people need to confirm who owns rollback, authorize writing a weekly report and accept code changes. The Harness Inbox collects items that need a decision.",
    points: [
      [
        "Open the item and check its context",
        "Answer open questions, verify the destination and permissions of a write request, and inspect the code diff and test results for a delivery awaiting acceptance. Record the decision on the relevant item.",
      ],
      [
        "Use the operator's access",
        "Administrators maintain the enterprise connection catalog. Members authorize their own connections and use shared projects, skills and AI Employees within their access rights. Set up any missing personal connection before starting work that depends on it.",
      ],
    ],
    figure: {
      file: "vault-inbox-governance.png",
      alt: "The Harness Inbox lists questions, write authorization and items awaiting acceptance",
      caption: "A rollback owner question, a write request and code ready for acceptance appear in one view (example).",
    },
    takeaway: [
      "Follow the decision through",
      "Sample an authorization and a delivery review. Check who made each decision, the evidence they used and what happened next.",
    ],
  },
  {
    section: "Enterprise governance",
    title: "Private deployment and data flows",
    lead:
      "Harness can run on enterprise-owned infrastructure. The model services, knowledge indexing, source control, messaging and storage it connects to determine where data travels. Document what is processed, where it goes and who can access it as part of the deployment assessment.",
    points: [
      [
        "Set access around business material",
        "Create workspaces around participating teams. Define access for platform operators, workspace managers, members and reviewers. Test visibility with a team member, a user from another team and an infrastructure operator to verify that access to business material follows the roles you assigned.",
      ],
      [
        "Trace an actual piece of work",
        "Follow a representative task through model requests, indexing, tool calls and notifications. Then locate the stored deliverables and run records. Where external processing is needed, agree on recipients and permitted data with the security team. Revoke one test connection and check the outcome for new requests.",
      ],
    ],
    table: {
      headers: ["Data path", "What to verify", "Owners"],
      rows: [
        ["Models and indexing", "Content, prompts and destination", "Platform and security"],
        ["Tools and messaging", "Payload and access scope", "System and business owners"],
        ["Deliverables and run records", "Storage, access and retention", "Security and operations"],
      ],
    },
    takeaway: [
      "Document data flows for the pilot",
      "Record the approved purpose, recipient and minimum access for each path. Keep the evidence from the test after access is revoked.",
    ],
  },
  {
    section: "Enterprise governance",
    title: "Choose a workplace messaging channel",
    lead:
      "Harness can bring Managed Agents into the tools employees already use. Enterprise sign-in, bots and content access vary by channel. Decide which job the integration will serve first, such as sign-in, support in a group chat or access to selected documents.",
    points: [
      [
        "Choose an identity source and a bot",
        "Feishu, Lark and Slack can provide enterprise single sign-on. Each organization activates a single identity source at a time. WeCom and DingTalk support dedicated bots for messaging. Employees continue to use the deployment's enabled sign-in method. Before switching channels, check which sign-in and bot connections are affected and plan for account relinking.",
      ],
      [
        "Verify access as the actual sender",
        "Members confirm their own account links. Group requests run under the sender's workspace permissions. Use a linked and an unlinked account to send comparable pilot requests. Check whether a task starts, what the bot reveals and how access works for temporary participants.",
      ],
    ],
    table: {
      headers: ["Channel", "Sign-in and bots", "Content access"],
      rows: [
        ["Feishu and Lark", "SSO, shared and dedicated bots", "Sync of selected documents"],
        ["Slack", "SSO and dedicated bot", "Individual Slack Canvas access"],
        ["WeCom", "Dedicated bot", "Messaging"],
        ["DingTalk", "Dedicated bot", "Messaging"],
      ],
    },
    takeaway: [
      "Pilot in one group",
      "Confirm identity linking, reply visibility and how approval requests reach reviewers before expanding to more groups.",
    ],
  },
  {
    section: "Use cases and pilots",
    title: "Example · Month-end reconciliation",
    lead:
      "At month end, finance needs to match settlement exports to receivables. Business operations can explain unusual orders, and internal audit needs to reproduce key checks. A pilot could cover one settlement channel and one period, with all three groups agreeing on samples and expected deliverables.",
    points: [
      [
        "Keep discrepancies tied to the source",
        "Finance supplies approved, redacted exports and the current reconciliation rules. In a Harness project, run reproducible matching and retain source record IDs, match results and amounts for each discrepancy. Include totals and the supporting calculations in the working papers. Flag missing or ambiguous items for the operations team to investigate.",
      ],
      [
        "Give reviewers a way to reproduce checks",
        "Internal audit can sample period boundaries, duplicates and unmatched entries, then verify against the original exports and agreed rules that the totals can be reconstructed. The finance owner confirms the treatment of discrepancies. Posting adjustments and payment decisions follow the existing approval process.",
      ],
    ],
    table: {
      headers: ["Exception", "Working papers", "Reviewer checks"],
      rows: [
        ["Refund across periods", "Original transaction and refund dates", "Correct period"],
        ["Possible duplicate", "Source records with the same ID", "Number of actual transactions"],
        ["Unmatched entry", "Record ID, amount and open question", "Evidence to collect"],
      ],
    },
    takeaway: [
      "Accept a traceable reconciliation",
      "Record sample check results, time spent resolving exceptions and reviewer effort so finance can decide whether to adopt the process.",
    ],
  },
  {
    section: "Use cases and pilots",
    title: "Example · Procurement contract review",
    lead:
      "When suppliers send draft contracts, procurement knows the commercial context and legal owns the review criteria. In a Harness workspace both teams can access, an AI Employee can prepare a first-pass comparison and give reviewers a shared list of issues to resolve.",
    points: [
      [
        "Check clauses against approved templates",
        "Legal reviews and publishes the template and checklist. Procurement submits the authorized contract draft and relevant deal context. The AI Employee prepares a clause comparison with supplier wording, the internal reference and any missing attachments. Include source locations so reviewers can verify each difference.",
      ],
      [
        "Give each team its review decisions",
        "Legal checks substantive variations and proposed edits. Procurement fills in details about pricing, delivery or performance and routes missing material back for review. Legal confirms the formal position, and communications with suppliers, sign-off and execution follow the enterprise's procurement process.",
      ],
    ],
    table: {
      headers: ["Review item", "Expected material", "Reviewer"],
      rows: [
        ["Clause differs from template", "Original language, reference and difference", "Legal"],
        ["Missing commercial context", "Open questions and supporting files", "Procurement"],
        ["Updated supplier draft", "Revised clauses and review status", "Procurement and legal"],
      ],
    },
    takeaway: [
      "Trial a single contract",
      "Check that key differences can be traced to the original wording. Track the review work legal repeats and whether procurement can use the handoff.",
    ],
  },
  {
    section: "Use cases and pilots",
    title: "Validate the pilot where it will run",
    lead:
      "Select one or two scenarios with named owners and run them from intake to acceptance in the intended deployment environment. The business owner defines acceptable output, IT prepares real accounts and approved resources, and security verifies access and data flows.",
    points: [
      [
        "Run normal and exception cases",
        "Deliver an ordinary sample, then try a missing input, a denied resource request or a rejected approval using permitted pilot resources. Check that work pauses where expected and the next action is clear. Save the usage, execution records and key deliverables for review.",
      ],
      [
        "Record each acceptance decision",
        "Have IT confirm environment readiness, log the actual results of automated checks, and ask the business owner to accept the deliverable against the agreed criteria. The pilot report should record what passed, fixes to make, samples still to cover and how the team handled exceptions manually.",
      ],
    ],
    table: {
      headers: ["Check", "Pilot action", "Evidence"],
      rows: [
        ["Identity and access", "Try allowed and restricted actions", "User, scope and result"],
        ["Models and knowledge", "Send a request and check citations", "Usage owner and source material"],
        ["Human decisions", "Rehearse acceptance and rejection", "Decision and execution outcome"],
        ["Business delivery", "Review the actual output", "Acceptance, edits and adoption"],
      ],
    },
    takeaway: [
      "Review results against the baseline",
      "Ask the same reviewers to compare quality, review effort, turnaround and spend. Record the conditions that still need retesting.",
    ],
  },
  {
    section: "Use cases and pilots",
    title: "Decide when the pilot can expand",
    lead:
      "Use the acceptance evidence to decide whether to fix issues, expand or pause. Each additional team should know which deliverables it will receive, what access it needs and how to handle an interruption.",
    points: [
      [
        "Assign ongoing ownership",
        "Name the workflow owner, knowledge maintainer and approvers. Have the platform team assess capacity, backup recovery and support for the next group. Account for seats, rollout services and model usage in the budget.",
      ],
      [
        "Roll out proven methods in stages",
        "Share accepted workflows, published knowledge and AI Employee definitions. Test outputs and access with the new team's own samples. Keep a manual fallback and a way to pause execution.",
      ],
    ],
    table: {
      headers: ["Decision", "Condition", "Follow-up"],
      rows: [
        ["Expand", "Delivery and controls meet agreed criteria", "Name the next teams"],
        ["Fix and retest", "Quality or access gaps are identified", "Assign owners and dates"],
        ["Pause", "Key dependencies or owners are pending", "Define conditions to resume"],
      ],
    },
    takeaway: [
      "Prepare a short assessment brief",
      "List the target workflow, expected output, deployment needs and acceptance owner.",
    ],
  },
];
