import type { PaperPage } from "./whitepaper-publication-types";

export const enLyraPages: PaperPage[] = [
  {
    section: "Setup and procurement",
    title: "When to adopt a model gateway",
    lead: "As model use spreads across coding tools, recurring jobs, and internal apps, a platform team needs to know who can make a request, who owns the cost, and which services depend on each provider. Lyra Gateway is an open-source model gateway that organizations can run in their own environment. It is maintained by SkyMythos.ai.",
    points: [
      [
        "Centralize model access",
        "Developers and apps authenticate with personal or project keys issued by the gateway. Administrators manage provider credentials in one place. Teams can use different client protocols to reach the models their administrators have approved for them.",
      ],
      [
        "Agree on who runs it",
        "The platform team publishes models and grants access. Procurement checks provider terms and rates, and Finance assigns budgets and cost owners. The organization pays providers through its existing purchasing process and uses the gateway to track procurement funds and internal usage.",
      ],
    ],
    table: {
      headers: ["Workload", "Reason to adopt", "What to verify"],
      rows: [
        ["Coding assistants", "Several tools need model access", "Gateway keys reach approved models"],
        ["Recurring jobs", "Unattended runs incur costs", "Spending is attributable and limits apply"],
        ["Internal apps", "A provider can go offline", "An approved backup handles the request"],
      ],
    },
    takeaway: [
      "Choose a pilot workload",
      "Start with a workflow that already sees regular use. Record its protocols, costs, and failure behavior as the baseline for migration.",
    ],
  },
  {
    section: "Setup and procurement",
    title: "Getting a team onto the gateway",
    lead: "Start with one workload in the console. Connect a provider, make an approved model available, and have a pilot user check the cost of a completed request.",
    points: [
      [
        "Publish the first models",
        "Create the administrator account during setup. Connect an approved provider and record the funds allocated to it. Import the models needed for the pilot, set their rates, and grant access to the participating users or projects.",
      ],
      [
        "Run the first request as a member",
        "Members can try the models they are allowed to use in the built-in chat and check their personal usage. Administrators can review trends on the overview and use request records to investigate failures.",
      ],
    ],
    figure: {
      file: "console-overview.png",
      alt: "Lyra Gateway overview with monthly spending, key counts, and a request chart",
      caption: "Monthly spending, API keys, and request activity in the console, shown with sample data.",
    },
    takeaway: [
      "Check spending attribution",
      "Run one small paid request with a member key and another with a project key. Check model access and which member or project incurred each charge.",
    ],
  },
  {
    section: "Setup and procurement",
    title: "Providers and procurement funds",
    lead: "Administrators can make one model available through several providers. The console shows which providers are enabled and how much funding is recorded for each.",
    points: [
      [
        "Maintain the procurement ledger",
        "Record the funds your organization allocates to each provider. When a provider supports balance lookup, an administrator can retrieve the balance and confirm it in the ledger. Payments follow the organization's purchasing process.",
      ],
      [
        "Check routing eligibility",
        "A channel needs to be enabled, have configured credentials and a positive recorded balance, and carry an active model offer. Administrators can weight approved routes. A channel drops out of routing when its balance runs out.",
      ],
    ],
    figure: {
      file: "providers-ledger.png",
      alt: "Provider list with protocols, model counts, procurement balances, and enabled status",
      caption: "Provider balances, enabled status, and model counts, shown with sample data.",
    },
    takeaway: [
      "Test the backup provider",
      "Review rates and data terms for each channel. Disable the primary channel in the pilot and test which requests the backup can serve.",
    ],
  },
  {
    section: "Models and orchestration",
    title: "Model catalog and capabilities",
    lead: "The catalog shows which models a member can use, with known protocols, context limits, and internal rates. Apps can look up their own options using their project key.",
    points: [
      [
        "Choose a model for the job",
        "A team building a knowledge assistant can shortlist models by input length, expected output, and volume. The catalog names the model developer. The provider that serves a request depends on available routes and routing policy.",
      ],
      [
        "Confirm access and rates",
        "The catalog reflects key permissions and available supply. Treat missing prices and capacity as unknown. If rates vary by time of day, estimate costs for the hours when the workload will actually run.",
      ],
    ],
    figure: {
      file: "model-catalog-v1.png",
      alt: "Model catalog showing developers, providers, context limits, and rates",
      caption: "Model filters, context limits, and internal rates, shown with sample data.",
    },
    takeaway: [
      "Look up models with the intended key",
      "Check the catalog with the key you plan to issue, then run a request using an input of typical length.",
    ],
  },
  {
    section: "Models and orchestration",
    title: "Will existing tools still work?",
    lead: "Teams moving to a gateway need to know whether their tools still work, how long users will wait, and what happens when a request fails. Lyra Gateway supports several model APIs and can translate requests between some of them.",
    points: [
      [
        "Test the whole task",
        "A coding assistant may read a file and then use the result to edit code. Try the same change before and after migration. Check tool calls, attachments, and conversation history. Keep a native connection available when translation leaves out a required step.",
      ],
      [
        "Account for delays",
        "Some conversions wait for the full response before showing any text. Long reports may also exceed output limits. For a support assistant, check how soon customers see an answer and whether staff can take over when a request fails.",
      ],
    ],
    table: {
      headers: ["Workflow", "Trial task", "What to check"],
      rows: [
        ["Coding assistant", "Read, edit, and check a file", "Follow-up steps work and changes can be reviewed"],
        ["Internal Q&A", "Ask follow-up questions about a document", "Context is preserved and wait times are acceptable"],
        ["Batch analysis", "Classify feedback in the usual format", "The next system can read results and identify failures"],
      ],
    },
    takeaway: [
      "Decide what to migrate",
      "Measure time to first output and time to completion. List tools that still need their original connections.",
    ],
  },
  {
    section: "Models and orchestration",
    title: "When to use more than one model",
    lead: "Routine feedback classification needs speed and cost control. Disputed cases may warrant several opinions. Administrators can offer a different model strategy for each task.",
    points: [
      [
        "Combine perspectives",
        "Composition asks several models to analyze a case and another to summarize their findings. Each call incurs usage charges. Use the report to compare the added cost with the reduction in missed issues.",
      ],
      [
        "Choose a model per request",
        "Auto selects an available model from an approved set. Check classification accuracy on labeled feedback, then review elapsed time and settled costs in the execution details.",
      ],
    ],
    figure: {
      file: "lyra-orchestration-detail.png",
      alt: "Lyra Composition execution with status, token usage, and cost",
      caption: "Status, usage, and associated cost for a Composition run, shown with sample data.",
    },
    takeaway: [
      "Compare results on the same cases",
      "Use cases with human-reviewed answers to compare quality, total latency, and cost for a single model and an orchestrated run.",
    ],
  },
  {
    section: "Spending and access",
    title: "Limits for members and projects",
    lead: "Give developers and unattended jobs their own keys so spending has an owner. This also gives long-running services their own budgets.",
    points: [
      [
        "Issue keys by responsibility",
        "Personal keys serve individual development and testing. Project keys serve shared apps, pipelines, and recurring jobs. When issuing a key, record its permitted models, owner, and who can revoke it.",
      ],
      [
        "Check available budget before each call",
        "Administrators can set dollar limits for daily, seven-day, and 30-day usage. The gateway checks the applicable member and key budgets before accepting a call and rejects it when the remaining allowance is too low.",
      ],
    ],
    figure: {
      file: "api-keys-quotas.png",
      alt: "API key management with status, spending, and configured limits per key",
      caption: "Key status and spending for the day, the last seven days, and the last 30 days, shown with sample data.",
    },
    takeaway: [
      "Trigger a limit in the pilot",
      "Give a test project a small allowance. Verify that its over-budget request is rejected and that another project can still make a call.",
    ],
  },
  {
    section: "Spending and access",
    title: "Usage reporting and reconciliation",
    lead: "Daily and monthly reports use the platform time zone and show requests, input and output usage, and amounts in US dollars. Administrators see platform-wide records, and members see their own.",
    points: [
      [
        "Reconcile each amount at its own rate",
        "The procurement ledger tracks supplier costs at configured purchase rates. Member and project charges use internal rates. Finance can check the two amounts against the same set of requests, applying the rate that belongs to each.",
      ],
      [
        "Review unsettled requests",
        "When usage evidence is incomplete, a request can remain pending reconciliation. Check the time window, request details, and applicable rates against upstream records. Record the discrepancy and assign someone to resolve it.",
      ],
    ],
    figure: {
      file: "billing-audit-health.png",
      alt: "Monthly usage report showing requests, input and output tokens, and charges in the configured time zone",
      caption: "Monthly usage in the configured platform time zone, shown with sample data.",
    },
    takeaway: [
      "Reconcile a sample billing period",
      "Run a small set of paid requests and verify that procurement costs, internal charges, and exceptions can all be traced.",
    ],
  },
  {
    section: "Spending and access",
    title: "Single sign-on and application access",
    lead: "Organizations can connect their identity provider to the Lyra Gateway console and issue gateway keys to applications. The platform team still manages provider accounts, model access, and usage in the gateway.",
    points: [
      [
        "Use company identities for the console",
        "Single sign-on binds an account to its identity provider and stable user identity. Administrators review email conflicts before assigning access. Once signed in, members see the models and usage records their role permits.",
      ],
      [
        "Give applications their own credentials",
        "A restricted integration credential lets a platform provision managed members and its own project. Shared Harness workloads can connect with a project key, and Solir users can use personal keys.",
      ],
      [
        "Include offboarding in the rollout test",
        "Offboarding a managed member revokes their personal sessions and key. The project team manages its shared credentials on a separate lifecycle and can rotate or retire them when the workload changes.",
      ],
    ],
    table: {
      headers: ["Credential", "Purpose", "Who uses it"],
      rows: [
        ["Company sign-in session", "Open the console", "Company members"],
        ["Integration credential", "Provision members and projects", "Platform back end"],
        ["Personal or project key", "List models and send requests", "Clients, apps, and jobs"],
      ],
    },
    takeaway: [
      "Test both user roles",
      "Sign in with company accounts. Disable a test member, verify that their key is rejected, and confirm that a shared project can still run.",
    ],
  },
  {
    section: "Evaluation and rollout",
    title: "Two pilot scenarios",
    lead: "These examples start with workflows that already have regular traffic, a clear owner, and cases the team can review. That gives each pilot a basis for deciding whether the gateway can handle daily work.",
    points: [
      [
        "Coding assistants and automated review",
        "The engineering team moves coding assistants to personal keys and gives the automated review job a project key. Its lead checks that the existing tools behave as expected. Finance confirms that developer and job usage can be traced to an owner. The team retires the old credentials after validation.",
      ],
      [
        "Internal knowledge assistant",
        "An operations team tests routine questions using approved knowledge base samples and adds a Composition route for more difficult cases. Reviewers evaluate answers from the same source material and record acceptable answer quality, time to first output, and request cost. The results inform which requests are worth orchestrating.",
      ],
    ],
    table: {
      headers: ["Pilot objective", "Reviewer", "Evidence to retain"],
      rows: [
        ["Continuity for tools and jobs", "Engineering lead", "Requests before and after migration"],
        ["Attributable spending", "Project lead and Finance", "Member and project usage records"],
        ["Answers fit the workflow", "Operations reviewers", "Reviewed answers, latency, and cost"],
      ],
    },
    takeaway: [
      "Set the pilot's scope",
      "Record the sample cases, budget, and owners. Cover routine requests and expected failures before deciding whether to add more teams.",
    ],
  },
  {
    section: "Evaluation and rollout",
    title: "Private deployment and recovery",
    lead: "A team can start with a single server, then choose a private cluster based on traffic, availability, and operating needs. The organization runs the console and gateway. When a request uses an external model, the selected provider receives the prompt and context.",
    points: [
      [
        "Plan around the target environment",
        "Specify who can reach the console and model endpoints. Keep internal settlement and storage on private networks, and approve the data each external model may handle. Measure encrypted access, concurrency, and long responses on the network path your users will take.",
      ],
      [
        "Check the ledger after an outage",
        "A sudden power loss can interrupt usage reporting after a request has reached the provider, and the provider may still charge for it. After recovery, Finance should check missing usage against provider records and flag discrepancies for follow-up.",
      ],
    ],
    table: {
      headers: ["Drill", "Team action", "Expected evidence"],
      rows: [
        ["Provider outage", "Disable a pilot route and call again", "A backup responds or the error is clear"],
        ["Sudden gateway shutdown", "Compare usage during the affected window", "Discrepancies are tracked for review"],
        ["Backup recovery", "Restore ledgers, keys, and reports", "A small paid request succeeds after recovery"],
      ],
    },
    takeaway: [
      "Assign owners for recovery",
      "Operations restores service. Procurement and Finance investigate in-flight usage. Record recovery time and the outcome of the drill.",
    ],
  },
  {
    section: "Evaluation and rollout",
    title: "Pilot acceptance and rollout",
    lead: "Run a small set of paid calls in the planned production environment and review the results with platform, security, Finance, and pilot users.",
    points: [
      [
        "Agree on acceptance criteria",
        "Identify the tools, providers, and tasks the pilot needs. Set measurable thresholds for response experience, cost attribution, and access.",
      ],
      [
        "Keep the failure evidence",
        "Record rejected calls, pending charges, and restoration results. Resolve material differences and assign an owner to each remaining issue before sign-off.",
      ],
    ],
    table: {
      headers: ["Acceptance area", "What to try", "Evidence for sign-off"],
      rows: [
        ["Identity and access", "Sign in, check roles, offboard a user", "Expected personal and project access"],
        ["Streaming and budgets", "Try native and converted routes, hit a limit", "Timing and rejected calls"],
        ["Actual costs", "Sample paid calls and a Composition run", "Usage and both rates can be reconciled"],
        ["Operations", "Check network boundaries and restore", "Calls and records verified after restore"],
      ],
    },
    takeaway: [
      "Expand by workload",
      "Have pilot owners sign off, then use the same criteria to assess the next group of projects.",
    ],
  },
];
