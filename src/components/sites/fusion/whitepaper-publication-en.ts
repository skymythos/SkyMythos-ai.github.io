import type { PaperPage } from "./whitepaper-publication-types";

export const enEnterprisePages: PaperPage[] = [
  {
    section: "Product selection",
    title: "Five reports. How many customers?",
    lead:
      "On Friday afternoon a product manager opens an AI draft of the weekly report. It begins, “Five customers had trouble saving settings this week. We recommend rolling back the latest release immediately.” At the review meeting she will have to explain how many customers were affected and whether a rollback would help. Consider the five fictional records behind that sentence.",
    body: [
      {
        heading: "Read the source material",
        paragraphs: [
          "On Monday, customer C17 files F01. “I clicked Save. When I opened the page again, it still showed the old value.” On Tuesday a sales rep writes in F02 that the customer cannot save their settings. The note links to F01. On Wednesday, C17 files F03. The page shows the right values after saving, but a column is missing from the exported file.",
          "On Thursday, customer C42 writes in F04, “It looked fine until I refreshed. Then my changes were gone.” An anonymous message, F05, arrives on Friday. “Saving doesn’t help.” The draft groups all five records under failed saves and counts each as a different customer.",
        ],
      },
      {
        heading: "Three teams are counting different things",
        paragraphs: [
          "A support lead planning shifts wants to know how many messages need attention. All five do. A product manager deciding what to fix needs a count of distinct customers reporting each symptom. An engineer wants a sequence of steps and a version on which to reproduce it.",
          "For the product manager, F02 adds context to F01 without adding a customer. F03 mentions saving, yet the symptom concerns an export. F04 describes a similar experience to F01 under a different customer ID. That brings the count to two. Support needs more detail about both the identity and the experience behind F05.",
        ],
      },
      {
        heading: "What the report can say",
        paragraphs: [
          "“Two customers reported that saved settings reverted to their old values this week (F01, F04). We linked the sales follow-up F02 to F01. One anonymous message needs clarification. We are tracking a missing export column separately. Neither report identifies the client version, so we cannot yet link the symptom to this release.”",
          "Support now knows what to ask. Engineering has two leads to investigate. A rollback decision still needs version information and a reproducible failure. The wording tells the next reader exactly where the evidence ends.",
        ],
      },
    ],
    continuations: [
      {
        title: "How a colleague can reproduce the count",
        lead:
          "Changing “five” to “two” fixes this week’s draft. Next week a different person may repeat the mistake. The product manager asks support to walk through the report again and describe the decisions they made by instinct. The exercise reveals where a model helps and where an ordinary spreadsheet will do.",
        body: [
          {
            heading: "Ask the model to read for meaning",
            paragraphs: [
              "“It still showed the old value” and “my changes were gone” share very few words. A search for “failed to save” could miss both. Ask the model to identify what the user did, what they expected and what they saw. Include the words that support each interpretation so a reviewer can check a disputed label quickly.",
              "Support might give this instruction. “Keep the record ID and customer code on each row. Describe the symptom in one sentence and quote a supporting phrase. For a forwarded message, identify the original record. If the result of saving is unclear, write a follow-up question. Leave customer counts and possible causes for a later step.”",
            ],
          },
          {
            heading: "Give the calculation a stable input",
            paragraphs: [
              "Keep one row per original record. A reviewer labels F01 and F04 “old value on reopening,” puts F01 in the source column for F02 and leaves the customer code blank on F05. Filter to confirmed reports of this symptom and count distinct customer codes. C17 and C42 give a total of two.",
              "All five rows remain available. Anyone questioning the count can see why the other three were excluded. Deleting a forwarded record would lose the sales timeline. Assigning every anonymous message the same invented code could turn unrelated reports into one customer.",
            ],
          },
          {
            heading: "What happens when evidence changes?",
            paragraphs: [
              "Suppose support learns on Monday that C42 sent F05 about the same incident. Linking the records clears an open question and leaves the count at two. If a third customer wrote the message, the count only rises once support confirms that the customer saw the same symptom.",
              "The product manager records the old count, the new count, the evidence and the date of confirmation. At the next trend review the team can distinguish new incidents from late information about last week. It can also explain why two reports covering the same week might show different totals.",
            ],
          },
        ],
      },
      {
        title: "Which tasks are worth a pilot?",
        lead:
          "A spreadsheet is enough for these five records. The opportunity lies in the reading and judgment that recur week after week. Ask the person receiving the work to bring an example they sent back and show where they noticed the problem.",
        points: [
          [
            "Label a few weeks of tickets",
            "Use approved, de-identified tickets. Keep the original ticket numbers, anonymous customer IDs and manual reports. Ask the product manager to flag duplicates, critical issues and claims that lack evidence. Set aside several complete weeks of tickets for testing once the rules are in place.",
          ],
          [
            "Separate effort from waiting",
            "Start the clock when the inputs are ready and stop when the report is approved. Cutting drafting time from two hours to 30 minutes saves no staff time if review takes 90 minutes longer. Count preparation, drafting, review and rework even for rejected reports. Track waiting time and model spend separately.",
          ],
        ],
        table: {
          headers: ["Candidate", "Include with delivery", "Reviewer spot-check"],
          rows: [
            ["Software change", "Code diff and regression results", "Does the app reject invalid input?"],
            ["Business review", "Weekly report and source tickets", "Can a reviewer reproduce the customer count?"],
            ["Document review", "Clause comparison and missing files", "Do quotes match the submitted draft?"],
          ],
        },
        takeaway: [
          "Decide what warrants a revision",
          "For each issue, a reviewer should be able to count affected customers using the ticket numbers, customer IDs and rules for merging duplicates. Return the report if its totals include unverified cases.",
        ],
      },
    ],
  },
  {
    section: "Product selection",
    title: "Why a weekly report needs a workspace",
    lead:
      "In the first week the product manager can handle five tickets in a spreadsheet. In the second, a colleague covers for her. He has the summary she posted to the team chat. He cannot find the working sheet or tell what she meant by “unconfirmed.” This handover is often where a company first needs a shared way to work with AI.",
    body: [
      {
        heading: "What a project preserves",
        paragraphs: [
          "A model builds an answer from the material it receives. Give it last week’s summary and it can match the tone. The words “two customers” alone cannot tell it which records the reviewer excluded. A transcript of the entire discussion may contain an initial guess, a retraction and a final decision, all in equally confident language.",
          "SkyMythos Harness is a shared AI workspace built on Skyloom. Teams can deploy the Community Edition themselves. The commercially licensed Enterprise Edition offers private deployment and customization. Check which features your edition and environment provide before starting a pilot. A team can create a SkyBot project for the report and keep approved samples, the working sheet and the draft in its project directory. Reviewers can publish established rules in the knowledge base and cite them in their work. A colleague can check the current rules, then consult the previous report to see which decisions carry over and which figures need a fresh calculation.",
        ],
      },
      {
        heading: "Where an agent comes in",
        paragraphs: [
          "An agent uses a model and a set of tools to decide what to do next in light of the last result. It might read the ticket summaries, see a reference to F01 in F02 and look for the original in the material it can access. If it cannot find F01, it should flag the gap for a support specialist who can check the source.",
          "For the first week, the owner could let the assistant read a de-identified copy and draft a new report. People still change ticket status, contact customers and post the report. Time the review as well as the drafting to see where the work has moved.",
        ],
      },
      {
        heading: "What to reuse next week",
        paragraphs: [
          "If every handover involves explaining how to count a sales follow-up, put the rule and two contrasting examples into the instructions for an AI Employee. Leave the draft and any open questions for the person who approves distribution. Let a colleague finish one reporting cycle independently before connecting live data sources or scheduling a recurring run.",
        ],
      },
    ],
    continuations: [
      {
        title: "How the three products work together",
        lead:
          "For a release, engineers need to show that a fix works. The project lead needs to know whether the team is ready to ship. The platform team needs to trace model usage to the right application. Each team can start with the product that fits its task.",
        points: [
          [
            "Start where work stalls",
            "If developers describe the same repository to several coding assistants every day, try Solir. If applications share one key and month-end costs cannot be attributed, separate usage in Lyra Gateway. If launches are delayed because teams cannot find the latest policy or reviewer, create a project in Harness.",
          ],
          [
            "Identify the version tested",
            "For a change to the API that saves settings, the engineer shares the commit ID, test results and untested cases. The project lead links that evidence to the Harness launch checklist and adds a rollback plan. If the code changes again, check which tests need another run.",
          ],
        ],
        table: {
          headers: ["Product", "Primary users", "Pilot deliverable"],
          rows: [
            ["Solir", "Developers in local repositories", "Reviewable changes and test records"],
            ["Lyra Gateway", "Platform teams managing model access", "Approved model catalog and usage details"],
            [
              "SkyMythos Harness",
              "Business and engineering teams coordinating a launch",
              "Checklist with sources, owners and decisions",
            ],
          ],
        },
        takeaway: [
          "Test the handoff",
          "Can the next shift identify the release candidate and the person who confirmed the rollback plan? If Harness uses Lyra Gateway, ask the platform team to trace the cost of drafting the checklist to the application.",
        ],
      },
      {
        title: "From a customer report to a release",
        lead:
          "Two customers see old values after saving. The product manager forwards both tickets to engineering and soon hears, “We fixed the save endpoint.” Can support tell the customers their problem is solved? A look at the tickets, the code and the release record reveals three different decisions.",
        body: [
          {
            heading: "Which symptom did engineering fix?",
            paragraphs: [
              "Suppose a developer finds that the service accepts a settings name made entirely of spaces. That is a real defect. Neither F01 nor F04 mentions what the customer typed in the name field. The developer can use Solir to document the failure, change the code and run tests while support asks the customers to retrace their steps.",
              "C17 might reply, “I left the name alone. I changed the time for notifications.” Even after the whitespace fix, this ticket still needs investigation. Marking a similar issue as resolved would tell the next shift to stop following up. It would also distort next week’s count of outstanding cases.",
            ],
          },
          {
            heading: "Which version will ship?",
            paragraphs: [
              "The developer delivers a change against a particular revision. When preparing release materials in Harness, the project lead needs to connect that revision to the proposed build. If another change touched the save endpoint after testing, engineering should say which results still apply and which cases need another run. Operations must also confirm the environment and the rollback arrangements.",
              "Once the build ships, support still needs to verify the customer’s original steps on that version before closing the ticket. In the meantime, the team can tell the customer exactly what it fixed, what information it still needs and when to expect an update.",
            ],
          },
          {
            heading: "What can the platform team establish?",
            paragraphs: [
              "Classifying tickets, interpreting code changes and drafting release notes may involve different models. When these applications use Lyra Gateway, the platform team can check requests by application and time to discover which step produced no result or incurred extra charges. The business owner still needs tickets and tests to decide whether the delivery meets the requirement.",
              "At first the three teams can cross-reference the ticket ID, code revision and release record by hand. With those references, a colleague can trace exactly how far the fix has travelled.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Product selection",
    title: "Solir for day-to-day development",
    lead:
      "Solir is an open-source workspace for local development. Developers can use approved coding assistants such as Codex and Claude Code in separate sessions on the same project. Suppose the app saves a configuration whose name contains only spaces. Start by describing the input and how to reproduce the issue in a project chat.",
    points: [
      [
        "Divide the work by session",
        "Check the repository and branch. Use the main chat in read-only mode to inspect the API specification and callers. List the behavior to preserve, then start an editable thread. Specify which files can change and ask for validation logic and regression tests.",
      ],
      [
        "Verify access locally",
        "Allow edits in the working repository and keep the API reference directory read-only. Verify that the assistant and test tools run on the team's machines. Review the destination and purpose of external requests. If a dependency download is blocked, list the tests that could not run.",
      ],
    ],
    table: {
      headers: ["Step", "Developer action", "Review evidence"],
      rows: [
        ["Reproduce", "Submit empty, whitespace-only and valid names", "Responses and save results before the fix"],
        ["Implement and verify", "Add validation and rerun all three requests", "Error messages and normal response fields"],
        ["Check impact", "Review authorization checks and changed files", "Diff, test results and untested items"],
      ],
    },
    takeaway: [
      "Ask a colleague to verify the fix",
      "Open a thread under Ready to Review in Tasks Overview and inspect the branch and diff. Share the commit ID, test commands and results so a colleague can rerun the failing cases before code review.",
    ],
    continuations: [
      {
        title: "One fix, two working copies",
        lead:
          "A developer asks a coding assistant to investigate empty settings names. After a quick edit the assistant reports that every test passes. A colleague checks out the same branch, enters three spaces and sees another nameless entry. Both people described their results accurately. Why do they disagree?",
        body: [
          {
            heading: "Find out what each person ran",
            paragraphs: [
              "Suppose the developer opened a local working directory in Solir. The assistant saved changes to disk, but the developer has yet to commit them. The colleague has the last revision on the remote branch. Comparing branch names will tell them little. They need the commit ID and a list of local changes, especially any new test files.",
              "The service behind the page matters too. Even with identical code, one person may be running a fresh local build while the other points to yesterday’s test environment. A note about the service version and request destination can tell a reviewer more than another screenshot of a passing test.",
            ],
          },
          {
            heading: "Specify what has to stay the same",
            paragraphs: [
              "The team agrees to reject names made entirely of whitespace. Spaces within a name carry meaning. “East One” and “EastOne” may identify two different settings. A fix that removes all spaces could make valid entries indistinguishable. The developer adds both names to the regression cases and checks the values again after saving.",
              "Next, a test account with read-only access submits a valid name. Good input should never grant permission to write. A second session can examine the requirement and the diff independently and look for other callers that may be affected.",
            ],
          },
          {
            heading: "Resolve the original disagreement",
            paragraphs: [
              "Suppose the fix and its test are both uncommitted. The colleague is still running the old code. In a clean copy, the colleague applies just the test and confirms that the old code fails. Then the colleague applies the fix and sees the same test pass. This explains the conflicting results and demonstrates that the test can catch the original defect.",
              "The handover should name the service and entry points covered. If the team tested only the API, leave a separate item for a check through the user interface. The next team will know exactly which result it can rely on.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Product selection",
    title: "Model access, routing and spend",
    lead:
      "A weekly feedback report involves classifying tickets and identifying common themes. Lyra Gateway lets platform teams compare model choices and costs for each step. Teams can self-host the open-source gateway or evaluate managed model access through apigo.ai.",
    points: [
      [
        "Check the application's usage",
        "Give the reporting app a dedicated API key, model permissions and a spending limit. Lyra Auto and Composition also need access to the underlying models. Trace a test request by time, key and model in logs and billing records. When the test budget runs out, check that the app flags unprocessed tickets.",
      ],
      [
        "Compare the same tickets",
        "Keep the inputs, classification criteria and reviewer fixed. Classify the tickets with a selected model, then run the same task with automatic routing. For contested tickets, have candidate models analyze them separately and a synthesis model combine their findings. The reviewer marks omissions and misclassifications and records editing time.",
      ],
    ],
    table: {
      headers: ["Strategy", "Question to evaluate", "What to check"],
      rows: [
        ["Fixed model", "Does rephrasing change the category?", "Misclassified tickets and costs"],
        ["Lyra Auto", "Same criteria across models", "Selected model and elapsed time"],
        ["Lyra Composition", "Counterexamples missed by one model", "Review time and per-call costs"],
      ],
    },
    takeaway: [
      "Reconcile the cost of one report",
      "Composition can make several underlying calls. Open the request in Lyra Call Logs to check settled charges. List pending calls separately. If the bill shows zero after the report arrives, verify that usage records are complete before comparing costs.",
    ],
    continuations: [
      {
        title: "Why one report can incur several charges",
        lead:
          "A business owner clicks “Generate report” once. The platform team finds several model calls. To explain the difference, follow the work of reading, summarizing and reviewing the tickets. The user expects one deliverable. Each batch of text sent to a model can require a separate request.",
        body: [
          {
            heading: "What reaches the model?",
            paragraphs: [
              "Suppose the application splits tickets into two batches by source. It asks a model to extract symptoms and IDs from each batch, then sends both sets of results for a summary. One click has triggered three requests. If both batches include the same long classification guide, the application sends those instructions twice. A usage review needs to account for instructions, ticket text and model output.",
              "The platform team can issue a dedicated gateway credential to the reporting application. The business team records the reporting batch and time window. Developers retain the three request IDs. These references help distinguish the work from calls by another department using the same model at the same time.",
            ],
          },
          {
            heading: "Routing and synthesis answer different questions",
            paragraphs: [
              "Routing picks one eligible model for a request. Synthesis combines responses from several models. Compare a fixed model and automatic routing on the same tickets. Watch for unusual descriptions. A model may misread “the page looks right but a column is missing from the export” as a failed save. Include the extra time a product manager spends checking the original when comparing costs.",
              "Suppose the team uses synthesis for a disputed summary. The two classification calls still use a fixed model. Two candidate models now draft separate summaries and a third model combines them. With no retries, the underlying call count rises from three to five. Agreement between two drafts that both cite the same forwarded message still gives the reviewer only one source.",
            ],
          },
          {
            heading: "How to read an incomplete bill",
            paragraphs: [
              "Imagine that four settled charges are visible for the five calls, at CNY 0.20, 0.30, 0.40 and 0.50. The team can report CNY 1.40 confirmed and one charge pending. If the final charge is CNY 0.60, the run totals CNY 2.00. These amounts illustrate the calculation only. After a timeout and retry, check how each attempt actually settled before comparing the cost with another report.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Harness workflows",
    title: "A first release checklist in SkyBot",
    lead:
      "“Can we go live on Friday?” A project manager types the question into SkyBot. He has the company’s delivery policy, an access log from a rehearsal and a screenshot of a message from engineering. The message says, “Already approved.” What can those three items establish?",
    body: [
      {
        heading: "Try one question in a quick chat",
        paragraphs: [
          "Open a new SkyBot conversation and select the published delivery policy you have permission to read. Ask a small question first. “Find the rule about services contacting external addresses. Quote it with the section number. What evidence will we need to check Friday’s production environment against this rule?”",
          "Suppose the reply cites section 3.2. Services may contact only approved domains. The manager opens the citation to check that it points to version 2.1. A domain here identifies an external destination a service may contact. To verify compliance, the team needs a list approved for production and a record of the destinations the service actually contacted.",
        ],
      },
      {
        heading: "Start a project for the evening shift",
        paragraphs: [
          "The network team expects to get the list late in the day. Evening operations staff will still need to collect logs. The manager clicks the plus sign beside Projects in SkyBot, creates the Enterprise Rollout project, checks its working directory and adds the material cleared for the team. A document review can start without a code repository.",
          "He writes in the main conversation, “Use delivery policy v2.1 to draft Friday’s production checklist. For each requirement, identify the evidence we have, the material we need and the person following up. Keep rehearsal records separate. Create a new draft and preserve the originals. Operations and I will review it before any release decision.”",
        ],
      },
      {
        heading: "Check the most tempting mistake",
        paragraphs: [
          "If the draft marks external access as approved, ask which environment and domains the screenshot covers. It identifies neither. A revised entry might read, “Production access pending. Evidence consists of rehearsal logs and a chat screenshot. The network lead will provide the production list. The operator on duty will compare it with the access logs.”",
          "The next shift now has a concrete check to perform. Even if the list arrives after the handover, the operator knows what to compare and who should confirm the result. The project lets several conversations contribute to that checklist.",
        ],
      },
    ],
    continuations: [
      {
        title: "Project collaboration in SkyBot",
        lead:
          "Engineering says the new domains are allowed. Operations is still waiting for the approved list. In SkyBot's Enterprise Rollout project, leave the check open until operations can verify it.",
        points: [
          [
            "Prepare one checklist together",
            "Track scope in the main conversation. Use separate threads for the domain list and rollback plan. Threads share a working directory but keep their own message histories. Save decisions and sources in project memory.",
          ],
          [
            "Attach evidence to each finding",
            "Ask SkyBot to draft rollout-checklist.md. For section 3.2, compare access logs with approved-hosts.csv. If a domain appears only in the logs, document its purpose and ask the network owner to investigate.",
          ],
        ],
        figure: {
          file: "skybot-project-workspace.png",
          alt:
            "A SkyBot project conversation with go-live checks, policy references and deliverable files",
          caption:
            "The rollout checklist cites the policy behind each check, with files for review shown on the right (example).",
        },
        takeaway: [
          "Test the handoff",
          "Who would roll back tonight's release, and to which restore point? Ask the next shift to check rollback-plan.md for an owner, a restore point and a rehearsal record. Flag missing details.",
        ],
      },
      {
        title: "A rollout checklist for the next shift",
        lead:
          "The night shift has to find out which list to use, whose decision is pending, and whether the release can proceed. The Enterprise Rollout project keeps the checklist available as new evidence comes in and reviewers change.",
        body: [
          {
            heading: "Two threads, one checklist",
            paragraphs: [
              "Suppose the inputs are Enterprise Rollout Policy v2.1, an approved-host list and access logs for a defined time window. The main conversation sets the production scope and assigns reviewers. One thread compares observed destinations with approved-hosts.csv and notes the window and unmatched entries. Another prepares rollback-plan.md with the restore point, proposed operator and rehearsal record.",
              "Each thread keeps its own conversation history and can read files from the shared project directory. The team can give each thread a file to maintain and consolidate progress in rollout-checklist.md. A reviewer can then follow one checklist entry back to the relevant source and see what still needs checking.",
            ],
          },
          {
            heading: "When an approval was for rehearsal",
            paragraphs: [
              "Suppose the network thread sees an unfamiliar domain and relies on Engineering’s earlier assurance that it was approved. Operations finds that the approval covered the rehearsal environment. The lead records the correction and its source in the main conversation, marks the checklist entry as pending confirmation, and asks the network thread to revisit its findings.",
              "A receipt confirms that the correction reached the coordinating conversation. The next shift can check the thread or file to see whether the findings have actually been updated. Once verified, a project memory entry can preserve the rehearsal-only decision and its source for future reference.",
            ],
          },
          {
            heading: "What the next shift can act on",
            paragraphs: [
              "The handoff can leave two checks open. For network access, section 3.2 of v2.1 applies, one logged destination has no match on the list, and the network owner will look up production approval. For rollback, section 5.3 applies, the restore point and rehearsal record are in rollback-plan.md, and the incoming shift will check the roster for an operator.",
              "The same record tells both shifts what evidence is still needed before the release decision. If follow-up calls for a code fix, the lead can open an engineering Task with its own repository baseline, diff and test evidence for review.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Harness workflows",
    title: "Engineering delivery with Tasks & Flows",
    lead:
      "In Tasks & Flows, choose a repository, base branch and published flow for the input validation fix. Specify what may change. The task retains its original inputs and flow version.",
    points: [
      [
        "Turn requirements into checks",
        "List the three inputs, implement the check, then test in isolation. Empty and whitespace-only names should return HTTP 400 and identify the field. Valid names should still save. Preserve existing permission checks.",
      ],
      [
        "Keep the failed run",
        "If the API still accepts spaces alone, the Unit Gate should block delivery. Inspect the command, exit code and error. Request a fix, rerun the step and verify that the failed test now passes.",
      ],
    ],
    figure: {
      file: "tasks-execution-dag.png",
      alt:
        "A Tasks & Flows canvas with requirements, implementation and unit test steps",
      caption:
        "The flow shows which steps depend on one another and displays the selected step's settings on the right (example).",
    },
    takeaway: [
      "Review the diff before merging",
      "The repository owner checks the target branch, diff and test results. Mark skipped checks as unverified. Follow the repository's usual review process for merging and release.",
    ],
    continuations: [
      {
        title: "When a test misses three spaces",
        lead:
          "The configuration API rejects an empty name. Send three spaces, though, and it accepts the request and adds an entry whose name looks blank. A reviewer needs to see what the API received, what it returned and whether it saved the record.",
        body: [
          {
            heading: "One fix uses a reusable Flow",
            paragraphs: [
              "A Task records one piece of engineering work, tying the requested fix and acceptance criteria to a repository and base branch. A Flow defines a reusable sequence of work. Version 1.2.0 in the figure puts requirements, implementation and unit testing in order and can specify which output the next node receives. The Task runs in isolation against the release selected at creation, giving reviewers a fixed reference as the template evolves.",
              "The example gives the node three inputs to reproduce before changing code. An empty string and three spaces should return HTTP 400, identify the name field and leave nothing saved. The name billing-prod should save successfully. A separate request with that valid name checks that a caller without access is still denied.",
            ],
          },
          {
            heading: "The command supplies the verdict",
            paragraphs: [
              "The requirements node hands the inputs, expected results and permitted scope to implementation. The coding node adds validation on the save path and passes the diff to testing. A Unit Gate runs a configured check and can stop delivery when it fails. If the code still only checks for an empty string, the whitespace test sees a success response, fails its assertion and returns a nonzero exit code.",
              "The evidence also tells the team where to intervene. A failed assertion gives them an input and actual result to address. If missing test dependencies prevented the command from starting, they record the case as unverified and repair the environment.",
            ],
          },
          {
            heading: "Repair the failed part",
            paragraphs: [
              "For the validation defect, the team can restart from implementation with the failure log and a targeted rework request, then run the gate again. Keep both attempts. The second record should show HTTP 400 and the field error where the first saw success. Check that nothing was saved, the valid name still saves, and the unauthorized request is denied.",
              "Send the command, baseline, diff and both results to the reviewer. A different requirement or base branch calls for a new Task. Once the gate passes, the change goes through the repository’s usual review and merge process.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Harness workflows",
    title: "Managed Agents and Automations",
    lead:
      "After launch, a scheduled Automation in Autopilot prepares a daily alert summary. A Managed Agent answers follow-up questions through a connected bot. In this example, it waits for approval before closing an alert.",
    points: [
      [
        "Did the alert feed go quiet?",
        "Use a test source, as trial runs can call external tools. Check the time zone, alert IDs and open count in yesterday's summary. Simulate a failed read. Before scheduling, check that the summary flags the gap instead of reporting zero alerts.",
      ],
      [
        "Review the proposed action",
        "Set the resolution tool to Ask. Here it would mark PAY-4821 as resolved. Check the ID and target status in the session, then verify recovery in the monitoring system. Reject the call if the problem persists.",
      ],
    ],
    figure: {
      file: "autopilot-mcp-approval.png",
      alt:
        "A Managed Agent session awaiting approval for a tool call that would resolve an alert",
      caption:
        "The Managed Agent session shows the alert resolution request and gives the reviewer a decision to make (example).",
    },
    takeaway: [
      "Check the alert system afterward",
      "Rehearse rejection and approval with a test alert, checking external status and tool records. If an approved request times out, query the latest status by ID before retrying.",
    ],
    continuations: [
      {
        title: "When an overnight alert can be closed",
        lead:
          "Suppose a payment service raises alert PAY-4821 at 3:17 a.m. on the first night after launch. The on-call engineer finds it in the daily brief and asks for an update through the Feishu bot. The brief reflects the state at collection time. A decision to close the alert needs current evidence.",
        body: [
          {
            heading: "What the scheduled run saw",
            paragraphs: [
              "In this example, Autopilot runs a daily Automation that reads alerts from midnight to six in the team’s time zone. Each trigger creates a run record with the window, step results and brief. If collection failed from two to two thirty, the brief could say that PAY-4821 appeared at 3:17 and was still open at six, with a separate note about the missing interval. The next shift can investigate that gap in the run record. Reporting zero for a time window requires complete coverage.",
            ],
          },
          {
            heading: "An active decision in the session",
            paragraphs: [
              "The engineer asks the connected bot whether PAY-4821 is still generating errors, then requests closure in the same Managed Agent session. The agent can follow the alert ID across turns and query the current state. The policy for sentry.issue.resolve is Ask. It pauses the session and shows the proposed update to PAY-4821 with the target status resolved.",
              "Suppose monitoring still shows new errors. The engineer rejects the call and records that the alert stays open for a seven o’clock review. At seven, if the error rate is back to normal and the team’s observation window has elapsed, the engineer can request closure again, check the alert ID and status, and approve the new call.",
            ],
          },
          {
            heading: "Read back the outcome",
            paragraphs: [
              "Suppose the approved tool call times out. The engineer keeps its session record, looks up PAY-4821 in the alerting system and sees that it is resolved. They add the source and time of confirmation to the handoff. If it were still open, they would verify that the first attempt ended without taking effect before requesting another call.",
              "If the alerting system is unreachable, hand off the approval, the unknown outcome and the alert ID for the next shift to check. That gives the incoming engineer a decision to follow up on and a direct way back to the brief that first surfaced the alert.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Harness workflows",
    title: "Build a reusable AI Employee",
    lead:
      "An AI Employee gives a team a reusable set of instructions for a role. When sales and support both forward a customer ticket, how should the Customer Feedback Analyst count the customer just once?",
    points: [
      [
        "Define the classification rules",
        "Keep all three sources. Use the customer ID and original ticket to link duplicates in the approved sample. If two tickets only sound alike, flag them for the product manager to review.",
      ],
      [
        "Use an error for coaching",
        "Provide the double-counted example and the Feedback citation guide. Compare the proposed role changes with the current instructions. Before saving, check that every recommendation in the report must cite a link and revision.",
      ],
    ],
    figure: {
      file: "employees-skill-upgrade.png",
      alt:
        "An AI Employee for customer feedback with coaching material and a proposed change to its responsibilities",
      caption:
        "A reviewer checks the role's proposed updates against the coaching material and feedback (example).",
    },
    takeaway: [
      "Try the opposite case",
      "Start a new session with similar tickets from two customers. Verify two separate counts and both sources. Tasks in progress keep the instructions they started with.",
    ],
    continuations: [
      {
        title: "How the analyst counts affected customers",
        lead:
          "A customer says a configuration will not save. Sales describes an unresponsive Save button, and support relays the complaint. The product manager needs the number of customers affected by the issue. A specialist traces the reports back to their source, then teaches the AI Employee which evidence supports that judgment.",
        body: [
          {
            heading: "Classify first, then count customers",
            paragraphs: [
              "Take a de-identified sample. Ticket F104 from customer C17 describes an error on save. Sales note S208 and support record K031 both point to F104. Using the specialist’s criteria, the Customer Feedback Analyst can report one confirmed customer affected by the configuration save failure that week. It keeps links to all three records so the product manager can reproduce the count.",
              "If a fourth message says only that saving still fails and has no customer ID or ticket link, flag it for the product manager to trace before deciding where it belongs. An unrelated complaint from C17 about a slow page goes in its own category. Counts reflect customers affected per issue, and root cause needs engineering evidence.",
            ],
          },
          {
            heading: "Turn an error into role instructions",
            paragraphs: [
              "Suppose an earlier report counted the three records separately and made a recommendation with no traceable source. The lead selects the reviewed example and adds the Feedback Citation Guide shown in the figure. The revised role can ask for a summary by scope of impact, a link between tickets and relays, and a source link and revision for each recommendation. Put recommendations with incomplete evidence up for review separately.",
              "The lead checks the proposed changes against the current instructions before saving. Coaching updates the role’s instructions and configured capabilities. Work already underway follows the role definition captured when it started.",
            ],
          },
          {
            heading: "Test the opposite case",
            paragraphs: [
              "Start a fresh session with similar complaints from two different customers, several relays for one customer, and an unidentified report. The product manager independently checks the originals. The first group should count as two customers, the second as one, with the unidentified report pending. Recommendations should still lead back to their sources.",
              "If the analyst merges the two customers, record the two source tickets in the review, tighten the rule for similar wording and retest with held-out examples. That shows whether the method carries over to a different batch.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Harness workflows",
    title: "Work from published company knowledge",
    lead:
      "A launch checklist says only approved domains may be accessed. Which policy revision supports it? In the Harness knowledge base, follow the citation to its original text and distinguish policy requirements from launch-specific approval.",
    points: [
      [
        "Check the index",
        "Save the draft and publish it after review. Once the document is searchable, ask how to check network egress before launch. If indexing fails, look for errors in parsing or the embedding service before retrying.",
      ],
      [
        "Verify the cited passage",
        "Section 3.2 of Enterprise Rollout Policy v2.1 calls for comparing the allowlist with access records. A high search score alone cannot establish that a new domain is approved. Check that domain's approval record.",
      ],
    ],
    figure: {
      file: "knowledge-lightrag-citation.png",
      alt:
        "Search result passages for the outbound network policy, with relevance, revision and a source link",
      caption:
        "A passage search locates the outbound policy and provides access to the cited revision (example).",
    },
    takeaway: [
      "Test the version update",
      "Search before and after publication to check that the draft stayed out of results. Ask the assistant the same question. Check the new citation and reopen the original from the old checklist.",
    ],
    continuations: [
      {
        title: "What a policy citation can establish",
        lead:
          "What must we check before the rollout? Has this new domain been approved? Both questions concern outbound access. The first calls for the policy. The second needs the approval record for this release. A reviewer should be able to tell exactly which claim each source supports.",
        body: [
          {
            heading: "When a release becomes searchable",
            paragraphs: [
              "Suppose the maintainer is revising the egress clause in Enterprise Rollout Policy v2.1. The saved draft is for editing and review. Publishing the document creates an independent release with its own fixed text. Parsing and embedding then build the index for authorized searches. The release can exist while indexing is still in progress. Wait for the searchable status before verifying retrieval against it.",
              "If the new clause is missing from search, check the release, indexing status and selected knowledge base. Fix any parsing or embedding error before retrying the index. Use the same query and inspect the revision to see which text is coming back.",
            ],
          },
          {
            heading: "Read the passage, then ask",
            paragraphs: [
              "For the question about checking network egress before rollout, the direct passage search shown uses LightRAG and returns three published passages. The first scores 0.965 and points to section 3.2 of v2.1, which requires comparing the allowlist with actual access records. The rollout review guide identifies what to submit for network review, including an owner, purpose and expiry. Each hit links to its source revision and context.",
              "Ask the Assistant the same question and it can turn those passages into a cited explanation. Open the source for a particular sentence and check which environment and effective dates the text covers. The score places a passage near the top. Its wording determines what it supports.",
            ],
          },
          {
            heading: "Write down the missing evidence",
            paragraphs: [
              "Suppose a draft checklist cites section 3.2 and states that a new domain is approved. The clause describes how to check. Revise the entry to cite the rule, mark production approval as pending evidence, and ask the network owner to confirm the destination, purpose and expiry. Verify that any approval found actually covers production.",
              "If the answer misread the text, correct the checklist and verify the citation and conclusion. If the policy itself needs a change, publish a reviewed revision and verify search and answers again. Old checklist links let reviewers see which original text supported the decision at the time.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Harness workflows",
    title: "Handle decisions in Inbox",
    lead:
      "In Harness Inbox, the project lead sees a question, a request to write a file and code awaiting review. Open the original conversation or task to see what each decision covers.",
    points: [
      [
        "Review a file update",
        "Confirm the rollback owner against the on-call roster. For the report, check the project and the proposed edit to feedback-report.md. Send it back if adding this week's entry would overwrite earlier reports.",
      ],
      [
        "Review the delivery",
        "Here, 14 tests passed. Find the whitespace-only case in the test log and verify that the diff preserves access checks. Project sharing excludes personal credentials. Members authorize their own connections.",
      ],
    ],
    figure: {
      file: "vault-inbox-governance.png",
      alt:
        "The Harness Inbox lists questions, write authorization and items awaiting acceptance",
      caption:
        "A rollback owner question, a write request and code ready for acceptance appear in one view (example).",
    },
    takeaway: [
      "Check the result afterward",
      "After approving a write, open the file to verify this week's content and prior entries. After accepting code, check its merge status in the repository. Retain links to reviewed evidence.",
    ],
    continuations: [
      {
        title: "A shift handoff through the Harness Inbox",
        lead:
          "Three decisions await a project lead at shift change. The rollout checklist needs a rollback operator, SkyBot has requested a write to the feedback report, and a configuration API change is ready for review. The incoming shift needs the basis for each decision and any follow-up still open.",
        body: [
          {
            heading: "Supply the facts the work needs",
            paragraphs: [
              "Open the question in the Enterprise Rollout conversation. Suppose the current roster names the overnight on-call lead as the rollback operator. Reply with the assignment, roster revision and shift so SkyBot can complete that line. The restore point and rehearsal record still travel with rollback-plan.md. For the question about including pilot-channel feedback, the lead can direct the team to list those samples separately and update the count once the product manager verifies their sources.",
            ],
          },
          {
            heading: "Review the edit and the identity behind it",
            paragraphs: [
              "The write request calls for a decision on a specific change. Check the project, feedback-report.md and the proposed scope. If the proposal would replace the entire report, send it back with the intended scope of adding only this week’s section and preserving earlier entries. Check the revised request and approve that write.",
              "If the report needs records from an external ticketing system, the running member’s own connection and access determine what can be read. Administrators make the connector available and teams share projects and files. Each member authorizes their own connection. A colleague awaiting access can authorize it personally or ask an authorized owner to supply permitted material for review.",
            ],
          },
          {
            heading: "Verify the file and the code",
            paragraphs: [
              "Suppose the page gives no outcome after approval. Check the original conversation’s approval and tool record, then read the target file for the new section and earlier entries. If the file’s state is still unclear, hand off the outcome as unknown and have the next shift check the original request. Consider a new append request once the first attempt is confirmed to have ended without taking effect.",
              "Open the original Task for delivery review. With fourteen passing tests, look for the spaces-only input in the log and review the baseline and access checks in the diff. If required test evidence is missing, send it back. A handoff can name the rollback operator, confirm the report update and record acceptance of the code. The repository owner handles the merge, which can be verified there.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Enterprise governance",
    title: "Private deployment and data flows",
    lead:
      "Harness can run on company infrastructure while other services process the text sent for indexing, the prompts sent to a model or the summary posted to a group. Trace one weekly report from the internal ticket system to its readers.",
    points: [
      [
        "Follow one ticket end to end",
        "Choose a de-identified ticket with a unique test ID. Identify the endpoints used for embeddings and inference. Trace tool calls and notifications to their recipients. Locate reports, attachments and run records, then verify who can read them and how long they remain available.",
      ],
      [
        "Repeat with three accounts",
        "Open the original ticket as a project member, a member of another team and a platform operator. Compare access with the agreed role permissions. Check search snippets, attachments and group notifications for details that those users should not see.",
      ],
    ],
    table: {
      headers: ["Processing step", "Data and destination to check", "Who confirms"],
      rows: [
        ["Indexing", "Service receiving ticket text", "Knowledge and platform teams"],
        ["Inference", "Excerpts and customer fields sent", "App owner and security team"],
        ["Tools and alerts", "Bot message and destination group", "System and business owners"],
        ["Files and logs", "Storage for reports, files and logs", "Operations and security"],
      ],
    },
    takeaway: [
      "Revoke access and check again",
      "Revoke a member's personal connection to the ticket system. Verify that a new read through it fails. Record the result, then check permissions and retention for existing reports and attachments separately.",
    ],
    continuations: [
      {
        title: "Where a support ticket goes",
        lead:
          "On Friday, Support prepares its feedback report using tickets from an internal system. This exercise uses a new sample. It follows a fictional ticket, F-042, which says a setting reverted after the user saved it and includes a mock diagnostic screenshot. A run ID lets the report owner trace which services saw the text and where copies ended up.",
        body: [
          {
            heading: "What the search service reads",
            paragraphs: [
              "For this exercise, the workbench and the execution environment both run inside the company network. The workbench checks the requester's project permissions and passes the job to an isolated runner. The runner uses a connection authorized by the requester to fetch F-042. Support approves the redacted description for indexing and keeps the screenshot in the ticket.",
              "An embedding service turns that description into numbers that help match related phrasing, such as “my settings didn't stick.” It reads the text to produce those numbers. The platform team inspects the destinations and sample payloads for both indexing and search. A reviewer opens the retrieved passage in the cited document version and checks its ticket ID.",
            ],
          },
          {
            heading: "Follow the model request",
            paragraphs: [
              "The pilot permits an approved external model to group redacted descriptions. The runner sends the classification instructions, product version and approved excerpts through the model gateway. Using the run ID, the platform team traces the request to the actual model endpoint. A network record that ends at the gateway calls for checking where the gateway forwarded the request.",
              "The report owner opens the payload for that run and finds “setting reverted after saving.” The screenshot and contact fields stayed inside the company. Finding a contact field here would call for removing it from the payload and repeating the test.",
            ],
          },
          {
            heading: "Trace the files and records",
            paragraphs: [
              "Operations follows the report link to the file store, then locates the ticket attachment and the run logs separately. The logs show the time, service destination and outcome. The team checks a sample for prompts and response text, then verifies who can read each store and how long each record is retained.",
              "The pilot record shows that indexing stayed internal, approved excerpts reached the external model, the detailed report remained in the project and the approved counts went to the collaboration group. Security traces the message ID to the sender and destination, then compares the observed flow with the plan.",
            ],
          },
        ],
      },
      {
        title: "Ticket access after a role change",
        lead:
          "Support analyst Lin wants Product colleague Zhou to decide whether to schedule work on F-042. The Support project holds the detailed report and access-controlled links to the original ticket and diagnostic screenshot. Zhou needs the symptom and a count once it has been verified. They record what each account can see before Lin changes teams.",
        body: [
          {
            heading: "Share the details the other team needs",
            paragraphs: [
              "Lin checks the ticket and screenshot, then writes two lines for the teams' shared workspace. “Settings revert after saving. Support will verify the customer count and reproduction steps before handing this to Product.” The project lead approves the wording and audience. Zhou opens the summary using his own account.",
              "Zhou searches for the ticket ID, follows the test attachment link and asks the original question. Zhou should see the approved summary. The ticket system should deny access to the source and screenshot, and the project should withhold the detailed report. A platform operator repeats the check. The operator is expected to see the run time and status, and encounter a denial when opening the original ticket. The team logs the account and result for each check.",
            ],
          },
          {
            heading: "Retest the role and the connection",
            paragraphs: [
              "When Lin moves to Product on Monday, she first disconnects her personal ticket integration. With her Support project role still in place, Lin repeats Friday's fetch and verifies the denial in the tool log. The project lead then removes that role. Lin reopens the detail link and repeats her search with her new role, checking excerpts and attachments. Each change has its own timestamp and result.",
              "The Support analyst on duty reads successfully with their own authorized account. For a job already underway, the run owner checks which calls finished, stops outstanding work as agreed and inventories the saved outputs.",
            ],
          },
          {
            heading: "Track the copies that went out",
            paragraphs: [
              "Before the move, Lin had forwarded the approved summary and downloaded a test report containing diagnostic details. The project lead checks the message ID, audience and text. The report owner confirms that the summary can stay. The recipient confirms how the downloaded copy was handled under the retention agreement.",
              "The record shows that Zhou can read the summary, Lin's detail link and new fetch are denied, and the recipient confirmed removal. The project lead follows up on any forwarded copies still awaiting confirmation.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Enterprise governance",
    title: "Choose a workplace messaging channel",
    lead:
      "“How many customers had trouble saving settings this week?” Before a colleague can ask this in a group, decide how people sign in to Harness, which bot receives the question and what data it can use.",
    points: [
      [
        "Separate sign-in from the bot",
        "An organization activates one identity source or messaging channel at a time. Managed Agent bots have separate connection settings. Switching to a messaging-only channel disables the previous enterprise sign-in and channel connections. List affected accounts and bots, test local sign-in and plan how members will relink their accounts.",
      ],
      [
        "Ask from the same group",
        "Request the report as three different group members. One has a linked account with project access, another has a linked account without access and the third has no link. Verify that only the first can start the task. Review the reply for information other group members should not see.",
      ],
    ],
    table: {
      headers: ["Channel", "Sign-in and bots", "Content access"],
      rows: [
        ["Feishu and Lark", "SSO, shared and dedicated bots", "Sync documents by selected links"],
        ["Slack", "SSO and dedicated bot", "Individual Slack Canvas access"],
        ["WeCom", "Dedicated bot, no SSO", "Messaging"],
        ["DingTalk", "Dedicated bot, no SSO", "Messaging"],
      ],
    },
    takeaway: [
      "Let members confirm their links",
      "Existing account holders confirm the link in their profiles. Matching email addresses do not merge accounts automatically. For Feishu or Lark document sync, check each link and the imported document's visibility.",
    ],
    continuations: [
      {
        title: "From joining the group to a reply",
        lead:
          "Support, Product and a new colleague share a Feishu group. On Friday, Support analyst Chen asks how many customers had trouble saving settings. The report owner uses F-042 to check the reply for details reserved for Support.",
        body: [
          {
            heading: "Three people ask the same question",
            paragraphs: [
              "The administrator invites the three members and configures a dedicated bot for the reporting agent. Chen signs in to her existing Harness account and links her own Feishu identity in her profile. Zhou links his account too and has access to the shared summary. The newcomer has yet to link an account. Each member confirms their link, even if both accounts use the same email address.",
              "The administrator checks session and data access records. In this exercise only Chen’s request should read detailed Support records. Zhou can see the shared summary. The newcomer must link an account first. Automatic first sign-in provisioning, if enabled, grants Public Workspace membership. Pilot access requires a separate grant.",
            ],
          },
          {
            heading: "Check what can go back to the group",
            paragraphs: [
              "A knowledge maintainer imports the team's deduplication guide from its specific Feishu link, compares the source and published version and verifies who can read it in the destination knowledge base. Chen asks the bot to apply that version to F-042. The report owner checks the source tickets and confirms three customers, with one additional report still being checked for duplication.",
              "The group receives the approved wording. “As of Friday at 5 p.m., three confirmed customers had trouble saving settings. One report is still being checked for duplication.” Zhou checks from his own account that the group received only the approved summary. Authorized Support project members can open the underlying ticket details.",
            ],
          },
          {
            heading: "Test identities after switching channels",
            paragraphs: [
              "For Lark, repeat the exercise with its own app configuration and identity links. For Slack, configure the agent's dedicated bot and have members grant their own access to Canvas. Test the read as the person who actually asked.",
              "An organization activates one identity source or messaging channel at a time. Moving to messaging-only WeCom or DingTalk disables the previous enterprise sign-in and old bot connections. Verify local sign-in ahead of the switch, arrange new identity links and repeat the three requests and the group reply. Check the old entry points as well.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Use cases and pilots",
    title: "Example · Month-end reconciliation",
    lead:
      "Suppose a customer pays CNY 1,000 for order A17 on June 30 and receives a CNY 200 refund on July 2. The net amount of CNY 800 cannot explain June's statement. Finance needs each transaction date, the matching ledger entry and any missing evidence.",
    points: [
      [
        "Agree on matching rules",
        "Use one channel and currency, grouping by transaction month. Finance supplies redacted exports, the receivables ledger and a cutoff time. In Harness, use a calculation tool to match orders and check transaction IDs, amounts, directions and dates. Keep each payment and refund on its own line.",
      ],
      [
        "Investigate a discrepancy",
        "Ask AI to group exceptions by type and list transaction IDs and missing evidence. If June shows CNY 800 for A17, trace R205 to see whether the July refund was deducted early. Operations supplies the receipt. Finance confirms the period and explains the discrepancy.",
      ],
    ],
    table: {
      headers: ["Ledger check", "Source transaction and date", "Finding or next step"],
      rows: [
        ["A17 payment", "S101 · Jun 30 · +CNY 1,000", "June receipt, retain ledger row"],
        ["A17 refund", "R205 · Jul 2 · −CNY 200", "Link to S101, list as July refund"],
        ["Duplicate ID", "Same ID in two exports", "Compare batches before merging"],
        ["Unmatched", "No matching ledger entry", "Keep amount and request evidence"],
      ],
    },
    takeaway: [
      "Let internal audit reproduce the totals",
      "Record the export version and filters. Have internal audit recompute monthly totals and trace a possible duplicate to both sources and its owner. Keep existing approval procedures for payments and adjustments.",
    ],
    continuations: [
      {
        title: "Tracing a refund into July",
        lead:
          "During June reconciliation, Finance finds CNY 800 in the order summary for A17 and CNY 1,000 in the June channel export. The analyst copied CNY 800 into June's working paper, making it look as if CNY 200 were missing. The reviewer opens the two transactions to see when that difference arose.",
        body: [
          {
            heading: "Find both transactions for the order",
            paragraphs: [
              "The pilot covers one payment channel and transactions in CNY. Finance confirms the time zone and cutoff used for the exports. A calculation tool finds both lines under order A17 and checks each transaction ID, date, amount and direction. S101 is a CNY 1,000 receipt on June 30, with the corresponding order and amount in row 12 of the June ledger.",
              "R205 is a CNY 200 refund on July 2. It keeps its own transaction ID and links to the original receipt, S101. Finance matches it to row 3 of the July ledger. The order ID connects the events, and the transaction IDs lead back to the evidence for each movement.",
            ],
          },
          {
            heading: "Reproduce the difference",
            paragraphs: [
              "In the working paper, receipts are positive and refunds are negative. A17 contributes CNY 1,000 in June and negative CNY 200 in July. CNY 800 is the net across both months. Put that figure in June and the channel receipt exceeds the old working paper by CNY 200. Follow the old citation and check the refund date to verify whether R205 was deducted early.",
              "After the working paper is corrected to CNY 1,000, the difference for A17 in that month is zero. The July export and ledger each show negative CNY 200, also a zero difference. Both transactions and monthly subtotals stay in the working paper for review.",
            ],
          },
          {
            heading: "Have Finance trace the explanation",
            paragraphs: [
              "AI drafts a note from the tool's matches and totals. “June A17 is understated by CNY 200. Open the July 2 refund, R205, and check whether the old working paper deducted it from S101 early.” If refund evidence is missing, Operations receives the transaction IDs and a request for the supporting document.",
              "A reviewer opens the cited exports, applies the same time zone and cutoff, reproduces the totals and records what caused the discrepancy and where the evidence sits. Finance handles formal accounting decisions through its own approval process.",
            ],
          },
        ],
      },
      {
        title: "Matching six export rows",
        lead:
          "Add A17 to a more realistic reconciliation batch. Two redacted channel exports contain six rows. Filtering the ledger to these orders yields two matches in June and one refund in July. Operations suspects an overlap, and Finance recalls that a customer paid in two installments. The source rows tell these cases apart.",
        body: [
          {
            heading: "Lay out all six source rows",
            paragraphs: [
              "All amounts are in CNY. Export A, row 2, shows A17, S101, a receipt of 1,000 on June 30. Row 3 shows A18, S102, 600 received June 29. Row 4 shows A18, S103, 300 received June 30. Row 5 shows A19, S104, 120 received June 30.",
              "Export B is a cross-month lookup for A17. Row 2 repeats S101, 1,000 received June 30. Row 3 shows R205, a refund of 200 for A17 on July 2. The tool flags the repeated ID. Finance checks the channel, date, amount, direction and receipt to confirm one transaction. The working paper counts it once and preserves both source references.",
            ],
          },
          {
            heading: "Match the two installments",
            paragraphs: [
              "S102 and S103 have separate receipts, both for A18. The tool links them to June ledger row 13, totaling 900. S101 matches June row 12 for 1,000. R205 matches July row 3 for negative 200. S104 has a channel receipt but the ledger export has no matching line, so the working paper lists all 120 as unmatched.",
              "June's raw channel total is 3,020. Removing the repeated 1,000 gives 2,020. The matched ledger totals 1,900, leaving 120 to trace to S104. July shows negative 200 on both sides, with zero difference. The June exception stays open in June.",
            ],
          },
          {
            heading: "Recover the row and run it again",
            paragraphs: [
              "AI drafts the follow-up from the tool's exception output. “S104, export A row 5, order A19, June receipt of 120. The channel has a receipt. Ask Operations to locate the source ledger row.” Operations finds that the export filter omitted one processing team. Finance checks the date, amount and receipt and supplies a revised export with A19 on row 14.",
              "The tool reruns the match. Both June totals now come to 2,020 and the difference is zero. A reviewer can trace the closed S104 exception to the original export, the filter issue and row 14 of the revised file.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Use cases and pilots",
    title: "Example · Procurement contract review",
    lead:
      "The internal template and a supplier's draft both say payment is due within 30 days. The template starts the clock at acceptance, the draft at shipment. A review that extracts only the number of days would miss the difference. Consider this fictional example.",
    points: [
      [
        "Compare both source clauses",
        "Legal publishes the applicable procurement template and checklist in the knowledge base. Procurement provides the authorized draft, quotation and list of attachments. In a Harness workspace both teams can access, have an AI Employee compare the clauses by topic, showing the trigger, deadline and source for each.",
      ],
      [
        "Track changes in the next draft",
        "Suppose draft three now says payment is due within 30 days of delivery. Procurement supplies the missing appendix. Legal checks how delivery and acceptance are defined, then adds the new wording, decision and owner to the same row. Keep the issue open until the parties agree on the trigger.",
      ],
    ],
    table: {
      headers: ["Review example", "Version and source wording", "Reviewer checks"],
      rows: [
        ["Internal template", "v3, clause 5, payment within 30 days of acceptance", "Legal confirms the template applies"],
        ["Supplier draft", "Draft 2, clause 7, payment within 30 days of shipment", "Procurement checks the negotiated trigger"],
        ["Missing material", "Clause 4 cites a missing appendix 2", "Procurement supplies acceptance and receipt requirements"],
      ],
    },
    takeaway: [
      "Spot-check a closed issue",
      "Ask another reviewer to trace a decision to the exact draft and clause and verify both teams used the same appendix. Legal confirms its position. Procurement handles supplier communications and signing under the usual approval process.",
    ],
    continuations: [
      {
        title: "Which day starts the 30 days?",
        lead:
          "Procurement receives draft two. Like the internal template, it calls for payment within 30 days. The team uses a fictional delivery with three documented dates to see how shipment, arrival and acceptance would change the timeline. The AI Employee looks for who confirms each event and which document would establish it.",
        body: [
          {
            heading: "Put the three events on a timeline",
            paragraphs: [
              "Assume a shipping note dated June 3, a warehouse receipt dated June 8 and a signed acceptance record dated June 18. The equipment spent five days in transit and another ten days awaiting completed acceptance. For comparison, the exercise adds 30 calendar days to each trigger date.",
              "Draft two leads to July 3 from shipment. Using delivery would give July 8. The template's acceptance trigger gives July 18. The first result is 15 days earlier than the template example and the second is ten days earlier. Procurement keeps the three dates alongside the assumed evidence, and Legal verifies actual timing against the submitted wording.",
            ],
          },
          {
            heading: "Cite the exact draft and clause",
            paragraphs: [
              "Legal confirms the published template, v3. Procurement registers draft two's file name, receipt date and attachments. The AI Employee quotes “payment within 30 days of acceptance” from template v3, clause 5, and “payment within 30 days of shipment” from draft two, clause 7. It includes each version, clause and page so reviewers can open the wording in context.",
              "The comparison gives the template trigger, supplier trigger and 30-day period distinct fields. A reviewer can see which field differs and return to the relevant wording. The calculated dates sit in an example field that points back to the three assumed records.",
            ],
          },
          {
            heading: "Follow a reference to a missing appendix",
            paragraphs: [
              "Draft two, clause 4, points to appendix 2. The submission contains the quotation and contract text. The AI Employee keeps the clause reference and flags the missing acceptance and receipt requirements. Procurement requests the entire appendix against that clause and records which draft it belongs to when it arrives.",
              "The working paper records the shipment-versus-acceptance difference and the missing appendix. Procurement follows up on the document, and Legal reviews the trigger once the submission is complete. Both teams return to the same issue row for the next draft.",
            ],
          },
        ],
      },
      {
        title: "Reopening the payment issue",
        lead:
          "The supplier sends draft three and supplies appendix 2. The payment clause now starts at delivery. The AI Employee sees an acceptance section in the appendix and marks the payment issue resolved. Legal opens draft three, clause 7, and finds that, in this exercise, the trigger precedes the template's acceptance milestone by ten days.",
        body: [
          {
            heading: "Check the clause after the appendix arrives",
            paragraphs: [
              "Draft three, clause 7, says payment is due within 30 days of delivery. Appendix 2 v1, section 2, distinguishes the warehouse receipt from the acceptance record. In the exercise, the warehouse receipt establishes June 8 as delivery and the acceptance record establishes June 18 as acceptance, ten days later.",
              "The reviewer traces the mistake to the cited passage. The AI Employee quoted the appendix's acceptance language and overlooked the payment trigger in clause 7. Procurement records the appendix as received and returns the trigger issue to Legal review. The issue history keeps the initial closure and its source versions.",
            ],
          },
          {
            heading: "Rerun both the old and new drafts",
            paragraphs: [
              "Procurement registers draft four and its receipt date. Clause 7 now starts at acceptance. Clause 4 identifies appendix 2 v2, whose section 2 specifies the acceptance record signed by the buyer. The reviewer checks what each receipt or record proves, then reads the quotation and other payment terms for any additional requirements.",
              "The revised instructions ask the AI Employee to show the trigger wording, the appendix evidence and any missing material. Using the same dates, draft three should yield July 8 and an open discrepancy. Draft four should yield July 18 and go to Legal. The team records both outputs and their citations on the same issue row.",
            ],
          },
          {
            heading: "Record why Legal closed the issue",
            paragraphs: [
              "A second reviewer follows draft four, clause 4, to appendix 2 v2 and checks clause 7 and the signed record required by section 2 against template v3, clause 5. Legal records its conclusion. “Draft four, clause 7, starts at acceptance. Appendix 2 v2, section 2, identifies the evidence of acceptance. The trigger discrepancy is closed for this draft.” The record includes the reviewer and date.",
              "Procurement hands off that submission. If the supplier changes the text or appendix, Procurement checks the effect on the closed issue and routes changed clauses back to Legal before proceeding through the company's approval and signing process.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Use cases and pilots",
    title: "Testing a pilot on the same tickets",
    lead:
      "On Friday, each team submits a feedback report based on the same ticket snapshot. Reviewers trace findings to the original tickets. Repeat for ten reporting weeks to compare the manual and AI-assisted reports week by week.",
    body: [
      {
        heading: "Set aside whole reporting weeks",
        paragraphs: [
          "Use earlier weeks of redacted tickets to agree on categories, critical issues and reasons to return a draft. Reserve ten full weeks for evaluation. Follow original ticket IDs to find complaints forwarded across weeks. If one chain crosses the split, move the boundary or replace a week to keep it together.",
          "Record each snapshot's cutoff and export version. Give teams the same tickets, rules and template, and fix the AI workflow in advance. Assign equally experienced writers to each pair and rotate them across workflows. Give writers weeks new to them and keep old reports and evaluation labels out of the material either team can use.",
        ],
      },
      {
        heading: "Lock each decision before revealing the workflow",
        paragraphs: [
          "The sample coordinator keeps the first submissions, standardizes their format, removes identifying labels and shuffles them for the same reviewers. Each reviewer independently reproduces customer counts, checks for missing critical issues and opens citations. Once both reviews are in, resolve disagreements and lock decisions before revealing the workflow behind each report.",
          "Each workflow gets one first-pass decision per week, with all ten weeks in the denominator. A timely draft with reproducible counts, all critical issues and verifiable citations passes. A report that needs corrections to counts, categories or citations counts as accepted after rework once approved. Record the reason for rejection when essential evidence is still missing at the deadline.",
        ],
      },
      {
        heading: "When reviewers disagree, reopen the tickets",
        paragraphs: [
          "In a rehearsal with the five opening tickets, one draft counts three customers with settings that failed to save. One reviewer sees three ticket IDs and passes it. The other opens the original link in Sales' F02 and finds F01. The lead reviewer checks both and confirms they describe the same incident for C17.",
          "The count is two, C17 from F01 and F02, and C42 from F04. F03 is a separate issue for C17 and anonymous F05 stays pending. The lead saves both judgments and their sources and returns the draft. A later approval leaves the first-pass decision on record.",
        ],
      },
    ],
    continuations: [
      {
        title: "Validate the pilot where it will run",
        lead:
          "Before comparing reviews, check these four conditions in the intended environment. If the pilot used an administrator account and ordinary reviewers cannot open the cited sources, the review times will be hard to reproduce. The figures below are illustrative.",
        points: [
          [
            "Check first-pass acceptance",
            "Of ten AI-assisted reports, seven pass on first review, two pass after revisions and one lacks a source and is rejected. First-pass acceptance is 7 ÷ 10 = 70%. Final acceptance is 9 ÷ 10 = 90%. Record which reports needed corrections and which lacked source data.",
          ],
          [
            "Compare effort and model cost",
            "The AI-assisted batch takes 450 staff minutes and CNY 45 in model spend, including revisions, retries and the rejected report. That averages 50 minutes and CNY 5 per accepted report. Manual preparation and review take 720 minutes for nine accepted reports, or 80 minutes each. The difference is 30 minutes.",
          ],
        ],
        table: {
          headers: ["Check", "Action in target environment", "Evidence"],
          rows: [
            ["Access", "Test both allowed and denied reads", "User, permissions and result"],
            ["Models and sources", "Check a request and its citation", "Call, charge and source version"],
            ["Approvals", "Approve and reject test writes", "Decisions and file changes"],
            ["Delivery", "Check duplicates and sources", "Tickets, edits and final decision"],
          ],
        },
        takeaway: [
          "Record three separate decisions",
          "IT verifies the environment. Engineering records which automated checks passed. The business owner accepts or rejects the work. Keep staff time separate from elapsed time between intake and approval.",
        ],
      },
      {
        title: "Staff time, waiting time and cost per report",
        lead:
          "In this illustration, both teams submit ten reports and each has nine accepted. With AI assistance, seven pass on first review, two pass after rework and one is rejected for a missing source. A weekly breakdown shows where staff time goes and what delays approval.",
        body: [
          {
            heading: "Where the staff minutes went",
            paragraphs: [
              "The manual team spends 100 minutes on preparation, 430 on drafting, 150 on review and 40 on revisions, totaling 720. The AI-assisted breakdown is 110, 120, 160 and 60 minutes, totaling 450 including retry handling and the rejected report. Mark unattended model runs on the timeline and log staff time spent handling retries.",
              "Across nine accepted reports, manual work averages 80 staff minutes and AI-assisted work averages 50. Drafting takes 310 fewer minutes across the batch. Review and rework together take 30 more, and preparation takes 10 more. Review notes explain where the extra effort went.",
            ],
          },
          {
            heading: "An earlier draft can still be approved later",
            paragraphs: [
              "Suppose tickets are ready at ten in the morning and the manual report clears at half past eleven. The AI-assisted draft arrives earlier. Its reviewer spots a complaint forwarded by Sales counted twice. After the writer revises it, approval comes at two that afternoon. The work took an hour of staff time and three hours of waiting.",
              "The workflows may reject reports from different weeks. Keep the stop time and missing evidence for each rejected draft. Compare weeks to see when a source or an approver held things up. In a week full of forwards, 30 extra minutes checking links could cancel 30 minutes saved in drafting.",
            ],
          },
          {
            heading: "When model spend or review time changes",
            paragraphs: [
              "Settled model charges total CNY 45, or CNY 5 per accepted report, including rework, retries and the rejected report. At an illustrative CNY 120 an hour for labor, 30 minutes saves CNY 60. The difference after model spend is CNY 55 per report. If model spend doubles to CNY 90, the difference falls to CNY 50.",
              "An extra 27 minutes of review on each of ten drafts would erase the 270 staff minutes saved across the batch. Model charges would remain. For the budget, price staff time by role, include licensing, implementation and infrastructure, and keep the same method of allocating costs. Use call records to trace higher bills to rates or retries.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Use cases and pilots",
    title: "When to expand the pilot",
    lead:
      "First-pass acceptance was 70%, below the agreed 80%. The product owner schedules a retest within the Friday report pilot. The pilot team drafts from redacted tickets and the manual team supplies the meeting's official report.",
    body: [
      {
        heading: "Who fixes the rules and signs off",
        paragraphs: [
          "Suppose both revisions were for double-counted forwards. The product owner keeps the drafts and reviews and shows how F02 links to F01. The knowledge maintainer adds that example and similar complaints from distinct customers to the citation guide. The owner records the workflow, role and guide versions. Support looks for the missing source and logs the result.",
          "Choose ten previously unused weeks of historical tickets. Before Friday’s meeting, the same reviewers assess anonymized drafts. Include forwards, anonymous feedback and similar reports from different customers. Counts must be reproducible, critical issues sourced and at least eight reports accepted on first review. Recheck previously correct cases separately. The platform lead verifies access and usage. The business owner signs off against quality, effort and cost criteria.",
        ],
      },
      {
        heading: "When to pause and resume",
        paragraphs: [
          "Support checks missing sources manually. For an unauthorized read or uncertain write, the operator pauses the affected step and records the run ID and last confirmed state. Security checks access logs and the file owner checks the target's version history. Authorized staff can prepare the report by hand and send it for approval.",
          "Before restarting, the platform lead verifies reads match account permissions and test writes match approvals. The business owner reviews the results and pending reports and authorizes the restart.",
        ],
      },
      {
        heading: "The next team starts with its own tickets",
        paragraphs: [
          "Share approved workflow, AI Employee and citation guide versions, redacted accepted and returned drafts with sources, weekly effort and usage, and review and pause records. The next team names a maintainer, reviewer, approver and backup. With its own accounts and tickets, it reproduces a count and rehearses handing a missing source to Support.",
          "The platform team rehearses backup recovery, checks peak capacity and estimates license, implementation, infrastructure and model costs. After acceptance, the business owner selects one team for a small trial and records its owner and review date. The memo links to the returned report and pending tickets.",
        ],
      },
    ],
    continuations: [
      {
        title: "A checklist for the next decision",
        lead:
          "Return to the opening report. A colleague can reproduce the count of two customers. Someone owns the anonymous message, and engineering knows what it still needs. Now give the next owner fresh tickets. Can they find the evidence, recognize when to stop and bring in the right person?",
        points: [
          [
            "Record this decision",
            "Seven of ten reports passed on the first attempt, below the agreed 80% target. Saving 30 minutes per accepted report warrants another test. Keep the scope fixed until the team has retested forwarded cases and missing sources.",
          ],
          [
            "Prepare the next team's handoff",
            "Share approved workflows, knowledge and AI Employee definitions. The next team verifies permissions with its own accounts and samples and names an owner, approver and backup. Have the platform team test peak capacity and recovery from backups. Budget separately for licenses, implementation, infrastructure and models.",
          ],
        ],
        table: {
          headers: ["Decision", "Basis", "Next step"],
          rows: [
            ["Expand", "Quality, time, cost and access pass", "Pilot with one additional team"],
            ["Fix and retest", "A repeatable error lowers quality", "Set an owner, test cases and date"],
            ["Pause", "Unauthorized read or uncertain write", "Check status and resume manually"],
          ],
        },
        takeaway: [
          "Leave a brief for the next owner",
          "Describe the work, current turnaround, de-identified samples, expected output, deployment needs and reviewer. Use a redacted example to show why work was returned and when a person must take over.",
        ],
      },
    ],
  },
];
