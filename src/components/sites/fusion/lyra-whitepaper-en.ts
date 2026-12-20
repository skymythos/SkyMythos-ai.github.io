import type { PaperPage } from "./whitepaper-publication-types";

export const enLyraPages: PaperPage[] = [
  {
    section: "Setup and procurement",
    title: "One reply, three charges",
    lead:
      "On Monday morning, a support lead brings a refund question to the platform team. One customer asked once. The agent received a single draft reply. Yet three model charges appeared against the project. An engineer opens the console and asks the same question again. A few minutes later, Finance refreshes the bill. There are still only three charges.",
    body: [
      {
        heading: "What did the customer ask?",
        paragraphs: [
          "Consider a fictional pilot case, Q17. “I submitted a refund request on Friday. Will the money reach my account on Monday?” The support assistant retrieves the current policy, version 2, from company materials. “We initiate a refund to the original payment method within three business days of approval. The bank determines when the funds reach your account.” The material sent to the model contains no approval record.",
          "An answer such as “Monday is the first business day, so allow two more days” could turn an assumption into a promise. Submitting a request and getting it approved are separate events. A merchant can initiate a refund before the bank credits the account. The support lead picked this question to test both distinctions.",
        ],
      },
      {
        heading: "Follow the original request",
        paragraphs: [
          "The team uses Lyra Gateway, an open-source model gateway maintained by SkyMythos.ai that organizations run themselves. The assistant sends the question and policy to the company gateway. A project key identifies the caller. Administrators control which models the project can use and which providers can supply them.",
          "For this disputed case, the team chooses Composition. Two candidate models read the material independently. A synthesizer consults both suggestions and drafts the final reply. Suppose all three calls settle without retries at illustrative internal charges of USD 0.02, 0.03 and 0.05. The execution report summarizes those charges, which total USD 0.10.",
        ],
      },
      {
        heading: "Where is the fourth charge?",
        paragraphs: [
          "The engineer selected a regular provider model in the console’s built-in Chat. That consumes upstream credit without creating a gateway billing record. To test application billing, the engineer needs to use the application’s own key through the model API.",
          "Finance can now explain the three entries. The support lead still has a question. Did the extra two calls keep an agent from making a misleading promise? That takes us back to the words in the reply.",
        ],
      },
    ],
    continuations: [
      {
        title: "From a support desk to a model provider",
        lead:
          "A support agent opens a ticket, clicks “Draft reply” and sees text a few seconds later. Before the platform team takes over day-to-day operations, ask the application owner to draw the steps in between. At each step, what information arrives and what decisions can the recipient make?",
        body: [
          {
            heading: "The application chooses the material",
            paragraphs: [
              "The support system holds a customer name, refund amount, order number, submission time and approval status. For a general explanation in Q17, the application can send a redacted question, the current clause and the fact that no approval record is available. An authorized business system must look up an individual order. A model gateway cannot tell from a question whether the bank has credited an account.",
              "Suppose the assistant retrieves expired policy v1. All three models might faithfully cite the same outdated rule. The first investigation belongs to the application team. Check the search result, document version and effective date. A more expensive model would still receive the same outdated material.",
            ],
          },
          {
            heading: "The gateway determines where a call can go",
            paragraphs: [
              "Developers configure the gateway address and a project API key. The key is the credential the application presents when requesting a model. The gateway checks access and applicable spending limits. Administrators manage provider accounts, procurement balances and offers centrally, so developers can work without credentials for each provider.",
              "In this example, the orchestration component, Engine, coordinates the candidate models and the synthesizer. Each underlying call goes through its own supply and funding checks. The control plane manages configuration and usage records. People work with the control plane through the console. Applications submit requests through the gateway’s model API.",
            ],
          },
          {
            heading: "The final step belongs to support",
            paragraphs: [
              "A draft might read, “You mentioned applying on Friday. I can check whether your refund has been approved. I can’t promise a Monday arrival. We initiate the refund to your original payment method within three business days of approval. Your bank determines when it arrives.” The agent verifies the clause and follows the usual order lookup procedure.",
              "The next shift now knows where to start. A policy error goes to the application owner. Model availability goes to the platform team. A question about the actual funds goes back to order and bank records.",
            ],
          },
        ],
      },
      {
        title: "Which team benefits first?",
        lead:
          "An engineer trying a single model may already know exactly where requests go and who pays. Once Support, Engineering and a night job share a provider account, disabling it can disrupt all three. Tracing a call to its application now has real value.",
        points: [
          [
            "Map current calls",
            "Ask a developer, a support agent and an operator to pick a task they finished yesterday. Where did their tool send requests? Who held the credential and received the data? Who decided whether to retry a timeout? Turn the gaps into questions for the pilot.",
          ],
          [
            "Count the work of running it",
            "A self-hosted gateway needs owners for offers, access grants, availability and reconciliation. Time a revocation and a provider change. Compare the people and time involved with updating each client and tracing costs across teams today.",
          ],
        ],
        table: {
          headers: ["Workload", "Current difficulty", "Test after migration"],
          rows: [
            ["Coding assistant", "Development and checks share a credential", "Separate personal and project calls"],
            ["Support assistant", "One reply involves multiple calls", "Trace a ticket to usage and charges"],
            ["Nightly batch", "Progress is unclear when a route goes offline", "Identify completed, unresolved and untouched items"],
          ],
        },
        takeaway: [
          "Choose a first pilot",
          "Pick a workflow with an owner and accessible records. Keep the same samples, baseline timings and known errors. Have the original users judge whether they can still finish their work.",
        ],
      },
    ],
  },
  {
    section: "Setup and procurement",
    title: "From the console to an application call",
    lead:
      "The administrator connects supply. An engineer and an application then make separate calls. The overview shows platform activity. An individual record tells you whether a specific project is connected.",
    points: [
      [
        "Read the time ranges",
        "The three example models account for USD 300, 275 and 250.40. Together they explain the monthly total of USD 825.40. The chart on the left shows requests for just the last day.",
      ],
      [
        "Find a traceable call",
        "Chat with an ordinary provider model uses upstream credit without a gateway bill. Make a short API request from the pilot application. Look it up by time, key and model.",
      ],
    ],
    figure: {
      file: "console-overview.png",
      alt:
        "Lyra Gateway overview with monthly spending, key counts, and a request chart",
      caption:
        "Sample monthly spend, requests over the last day and a breakdown by member.",
    },
    takeaway: [
      "Check the owner",
      "If the engineer can see a support application call in personal usage, check which key the application loaded before expanding access.",
    ],
    continuations: [
      {
        title: "Three checks for the first connection",
        lead:
          "A new user opens Chat, asks a simple question and gets a reply. It is tempting to tell the team the gateway is ready. The support team’s first trial went just as smoothly. Then an engineer asked two more questions. Can the application use that model? Will the charge land on the support project?",
        body: [
          {
            heading: "Prepare one callable model",
            paragraphs: [
              "Suppose Operations has deployed a fresh instance. The first administrator completes a one-time setup on the sign-in page. There is no default administrator password. For an existing instance, ask the platform team for an account, the console address and the gateway address for applications. Opening the console establishes that the management interface is reachable.",
              "The administrator adds an approved provider account, configures its credentials and endpoint for the chosen protocol, and checks that the procurement balance is positive. Import one model for plain text. Enable the model and its offer, give the offer a positive weight and grant access to the engineer and the support project. One supply route keeps the first investigation manageable.",
            ],
          },
          {
            heading: "Try Chat, then call as two different owners",
            paragraphs: [
              "First, the engineer selects a regular provider model in Chat and sends a test message without customer data. Record the model, provider and response. This gives the team a feel for the model and its availability. Leave gateway spending checks for the API tests.",
              "Second, use the personal key to query the catalog. Copy a returned model ID and send a short request through a supported API, such as “Rewrite this sentence as a ticket title.” Third, have the support application in its pilot environment look up the catalog again with its own project key and send the same short request. For each API test retain the time, model, response status and available request reference.",
            ],
          },
          {
            heading: "Find both usage records",
            paragraphs: [
              "The engineer finds the personal request. The administrator looks up the other by project and time. If both appear under the engineer’s name, check which credential the running application actually read. Correct it, make a distinct project request and retain the earlier configuration error.",
              "Now the team has evidence that the application can run independently of the engineer. These simple calls also give it a baseline when it introduces Composition.",
            ],
          },
        ],
      },
      {
        title: "The model is visible to me. Why not to my app?",
        lead:
          "Before launch, an engineer sends a screenshot. The model is the first entry in the list. The support application gets an empty catalog. Before importing anything again, the platform team asks which account appears in the screenshot, which identity made the request and where each one connected.",
        body: [
          {
            heading: "Did the application receive a list?",
            paragraphs: [
              "The application calls GET /v1/models with its gateway project key. If authentication fails, start with the environment, address and credential type. A sign-in token for the console and a provisioning credential for the corporate backend cannot replace a model key. A successful request that returns an empty list raises a different question. What can this identity use?",
              "The engineer can list the model with a personal key against the same gateway. That rules out a mix-up between instances. The project key still has access only to an old model retired last week. The replacement went to pilot members alone. Once the administrator grants the project access, the model appears.",
            ],
          },
          {
            heading: "Why did it disappear again the next day?",
            paragraphs: [
              "The next morning, neither key can see the model. The model is still enabled and the offer has the same weight. The administrator follows that offer to its sole provider and finds the available procurement balance exhausted. Both access grants remain intact. The one route that could serve the request is gone.",
              "Ask Procurement to check upstream funds or have the platform team assess an approved alternative. Even with sufficient funds, verify that the provider is enabled, its credentials work and its endpoint serves the required protocol. Change one condition at a time and retain the catalog results before and after each change.",
            ],
          },
          {
            heading: "What to test once the ID returns",
            paragraphs: [
              "The engineer sends a short question before restoring traffic, then a redacted example with the application’s real formatting requirements. If the first succeeds and the second fails, investigate request length, tools and output constraints.",
              "The pilot log now has two findings. “The project can discover the model again. The required response format still needs verification.” The owner can release the tested feature without broadening everyone’s access to solve a problem that began with an empty list.",
            ],
          },
        ],
      },
      {
        title: "What follows you when you switch models?",
        lead:
          "A support lead uploads a mock refund form in the console to compare two providers. The first model summarizes it. She switches providers and asks, “When will this money be refunded?” The second model mentions the application date in the summary. She never uploaded the picture a second time.",
        body: [
          {
            heading: "Local storage and transmission are different questions",
            paragraphs: [
              "Lyra’s built-in Chat stores conversations, preferences and attachments by user in the current browser’s local database. When someone sends a message, the current content and recent context travel with the request. To establish what a provider might have received, examine what went into that request. The location of the stored file tells only part of the story.",
              "After a model or provider change in the same conversation, the next request omits earlier attachments. Earlier text can still be included, including the first model’s summary of the picture. A correct date does little to establish whether the second model saw the image. Removing the file alone says equally little about whether the date was transmitted.",
            ],
          },
          {
            heading: "Change only the conversation history",
            paragraphs: [
              "Repeat the exercise with fictional data. Put a distinctive batch number on a mock form and ask the first model to include it in a summary. Switch to another provider approved for the test and ask for the number in the same chat. Then start a fresh chat with that second provider. Ask the identical question, leaving out both the form and the summary.",
              "Compare the text and attachments actually sent. The existing chat may include a sentence with the number. The fresh chat should start with the current question. A model could guess or misread the number, so use the approved test request contents as evidence.",
            ],
          },
          {
            heading: "Give both providers the same question",
            paragraphs: [
              "For the real comparison, start a separate chat for each provider. Supply the same reviewed, redacted question and version 2 clause. Keep the earlier answer for the reviewer, where it cannot influence the second model. For an image or PDF, confirm that each model accepts that input.",
              "Record console and application tests separately. The support application assembles its own history and retrieved documents. Its owner still needs to inspect what the application sends. The browser exercise established what happened in those two chats.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Setup and procurement",
    title: "Providers, balances and offers",
    lead:
      "The provider list puts accounts, protocols, model counts and balances together. Follow an account to its model offer to decide whether it can serve the next call.",
    points: [
      [
        "Read the ledger",
        "Each example balance is separate. Top up records procurement funds. The company pays through its purchasing process. Where balance lookup is available, check the timestamp against the ledger before posting an entry.",
      ],
      [
        "Look beyond the switch",
        "Check credentials, the protocol endpoint and available funds. Verify the model is enabled and its active offer has positive weight. Test with the authorized project key.",
      ],
    ],
    figure: {
      file: "providers-ledger.png",
      alt:
        "Provider list with protocols, model counts, procurement balances, and enabled status",
      caption:
        "Example provider accounts with their protocols, model counts, balances and status.",
    },
    takeaway: [
      "Which provider?",
      "Ask Procurement to identify the applicable offer and the platform team to find the account that served the request. The two should agree.",
    ],
    continuations: [
      {
        title: "One model, two providers",
        lead:
          "Procurement has two offers for the model used by Support. Provider B quotes a lower input price. Can the team move all support traffic there? To find out, the team labels the routes A and B and starts a separate pilot record for each.",
        body: [
          {
            heading: "Who made the model? Who handled the call?",
            paragraphs: [
              "A model developer builds the model. A provider supplies the service the organization buys. Several providers may offer the same developer’s model. The support application uses an agreed model ID in the gateway catalog. It generally has no need to name a provider in every message. The contracts, endpoints and payment terms can still differ.",
              "Suppose the team calls its test model support-text. The developer name in the catalog can help an engineer identify it. To establish whether A or B received a particular request on Friday night, Procurement needs the actual call and provider records. A catalog screenshot cannot establish where the text went.",
            ],
          },
          {
            heading: "Ask two questions about each offer",
            paragraphs: [
              "The business owner asks which material B may process. Suppose A can handle redacted tickets while B’s trial covers only public policy text. The team may test B with a published refund policy. Removing a customer’s name alone would leave their message outside that agreement. Where both types of material share an entry point, reflect those boundaries in the application’s model choices and eligible supply.",
              "The developer asks whether B supports the application’s actual API and options. A short prompt produces an answer, but the application cannot read a complete task that requires fixed output fields. Compare the endpoint, requested fields and returned data before deciding which workloads B can take.",
            ],
          },
          {
            heading: "What weights can and cannot do",
            paragraphs: [
              "Administrators can weight eligible offers to guide selection among available routes. A weight cannot authorize a new use of customer data or add missing protocol features. A handful of requests that all reached A also tells the team little about the likely split over a month.",
              "A useful first decision is narrow. B joins the shortlist for public policy questions. Work involving customer messages or strict output formats stays on a verified route until the respective owners provide approval and test results.",
            ],
          },
        ],
      },
      {
        title: "Does a lower input rate save money?",
        lead:
          "The team selects public material that both providers may handle. Someone suggests taking the lowest input rate in the catalog. Finance asks for two samples first. One summarizes long documents. The other turns short questions into detailed explanations. Each has a different winner.",
        body: [
          {
            heading: "Price a batch that anyone can check",
            paragraphs: [
              "Models break text into units called tokens. Input and output are often metered separately. Token counts depend on how the model divides the text, so use reported usage for comparisons. These fictional offers are in US dollars per million tokens. For this calculation, ignore caching, time bands and other charges.",
              "A charges USD 4 for input and USD 12 for output. B charges just USD 2 for input but USD 20 for output. The first batch summarizes policies using a million input tokens and 100,000 output tokens. At A the components are USD 4 and 1.20, totaling USD 5.20. At B the components are USD 2 each, totaling USD 4. B saves USD 1.20.",
            ],
          },
          {
            heading: "Change the task and the result flips",
            paragraphs: [
              "The second batch drafts detailed explanations for short questions. It uses 200,000 input and 200,000 output tokens. A charges USD 0.80 for input and 2.40 for output, totaling USD 3.20. At B the input charge falls to USD 0.40 and output rises to USD 4, totaling USD 4.40. This time A saves USD 1.20.",
              "Combine the batches and both offers cost exactly USD 8.40. A monthly total could hide the difference. If next month brings a major help center rewrite with a larger share of long answers, a budget based on the old mix could fall short.",
            ],
          },
          {
            heading: "Take the calculation back to Procurement",
            paragraphs: [
              "These numbers isolate the effect of the rates. In a real trial, answer length, success rates and rework may differ as well. Procurement needs actual usage and the rates in effect on each route. Business reviewers supply the count of accepted answers. Together they can compare the cost of producing a usable reply.",
              "Where the catalog shows internal rates, repeat the calculation with the procurement offers. The project owner and the buyer need to know which amount each of them is looking at.",
            ],
          },
        ],
      },
      {
        title: "Which request can the backup serve?",
        lead:
          "A has ample funds. B is approved for public policy text. Both appear on the provider list. The duty manager wants to know what will happen to an answer already in progress if A goes offline tonight. Will the next person asking a question still get a reply? The team needs two different tests.",
        body: [
          {
            heading: "Read the procurement balance first",
            paragraphs: [
              "Suppose A starts with USD 100 in the ledger. Settled procurement costs are USD 72 and calls in progress reserve another USD 8. Under these simplified assumptions USD 20 remains available. If the outstanding calls ultimately cost USD 5, releasing the unused USD 3 takes availability back to USD 23. Those three dollars were part of the original budget all along.",
              "Procurement compares the ledger with the provider’s records at a common cutoff. Which calls remain open? Did any trials use the provider outside the gateway? Even if both providers show available funds, verify B’s credentials, endpoint and offer. A test call is the next piece of evidence.",
            ],
          },
          {
            heading: "Give a fresh request a chance to reach B",
            paragraphs: [
              "In an isolated pilot the team sends a public clause and verifies from the records that A handled it. The owner records the configuration and time, then disables A within the pilot. Once the change takes effect, send a new request with a distinct reference, keeping the project key, model and protocol unchanged. Check that B received it and that the application can use the result.",
              "Next, exercise a workload outside B’s approved scope using harmless test data. If no eligible route remains, the application should pause that work and tell the operator why. Continuing to answer public policy questions establishes only that particular coverage.",
            ],
          },
          {
            heading: "Account for calls already sent",
            paragraphs: [
              "Imagine a different request reached A before the change and the agent saw only half an answer. Preserve that partial result and request reference. Check whether A processed it and whether usage is complete. If a new attempt is necessary, link it to the original so Finance can investigate both.",
              "Restore the configuration and run another small test. Leave three entries in the handover covering public traffic, features still paused and outstanding charges to investigate.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Models and orchestration",
    title: "Reading the model catalog",
    lead:
      "An application can query the catalog with its own gateway key. Start with the capabilities the task requires, then compare prices across the models the application can discover.",
    points: [
      [
        "Allow space for the reply",
        "All three models list a 128K input limit. Check the context window and output limit too. Try a typical long conversation with the policy attached and enough room for the reply.",
      ],
      [
        "Keep the units with the price",
        "Input, output and cache reads can have different rates. Check the billing unit, time band and time zone. A missing price is unknown. Only an explicit zero means a zero rate.",
      ],
    ],
    figure: {
      file: "model-catalog-v1.png",
      alt:
        "Model catalog showing developers, providers, context limits, and rates",
      caption:
        "Example input capacity, provider bindings and rates, with filters for features and protocols.",
    },
    takeaway: [
      "Leave a test record",
      "Keep the model ID, client API, tested input size and response format. When supply changes, query and test again with the project key.",
    ],
    continuations: [
      {
        title: "How much room does the reply need?",
        lead:
          "The support team starts with Q17, a fictional internal ticket. A customer filed a refund request on Friday and asks whether the money will arrive on Monday. The knowledge assistant receives approved, de-identified policy v2 and the ticket status. Policy v1 has expired. The question is short, but the model also needs the relevant policy and conversation history.",
        body: [
          {
            heading: "Query the catalog with the application’s key",
            paragraphs: [
              "The engineer calls GET /v1/models with the key the assistant will use in production and records the returned model IDs. The list covers models that this key can access and that have a route at the time of the query. If a model is missing, the administrator checks access, offers, credentials, endpoint settings, and procurement balance. Availability can change between discovery and use.",
              "A client that recognizes ai-gateway.v1 can read the declared interfaces and limits. For example, the responses flag helps select a model for the Responses endpoint. If the version is absent or unfamiliar, the client uses the IDs alone until it has an agreed format for the additional fields. It records missing limits as unknown.",
            ],
          },
          {
            heading: "Leave room for the answer",
            paragraphs: [
              "Models measure text in units called tokens. In a separate hypothetical exercise, a model has a 32,000-token context window, a 30,000-token input limit, and a 6,000-token output limit. The team reserves 4,000 tokens for a long answer and totals the material it plans to send.",
              "Instructions take 1,000 tokens, history takes 5,000, and selected material takes 20,000. That is 26,000 input tokens and 30,000 with the answer budget. Adding another 3,000 tokens of history brings the total to 33,000 even though the input still fits its own limit. Removing 2,000 tokens of superseded history brings the estimate down to 31,000.",
            ],
          },
          {
            heading: "Ask Support which details the answer depends on",
            paragraphs: [
              "For Q17, the application keeps the approval condition, the deadline for initiating the refund to the original payment method, the bank’s role in posting it, and the fact that the team has found no approval record. The support lead reviews the selection before the application sends it.",
              "The engineer runs an ordinary question and a near-limit sample with the project key, recording the model ID, input usage, requested output limit, and completed answer. If the long response stops early, Support checks what the customer would have missed while Engineering checks the limits and call records.",
            ],
          },
        ],
      },
      {
        title: "Choose the route by the fields the client sends",
        lead:
          "The knowledge assistant can answer Q17 as plain text. The support lead now wants to feed a draft into a review form that expects named fields. A reply that reads well on screen may still fail when another application tries to load it. The engineer checks which request options survive the chosen route.",
        body: [
          {
            heading: "Follow the request from client to provider",
            paragraphs: [
              "A protocol defines how a client and provider exchange requests and replies. A native route uses the same protocol on both sides. For supported text requests, the gateway can translate Responses to Anthropic Messages or Chat Completions, and Messages to Chat Completions. Gemini uses its native interface. The client checks the catalog flag for its endpoint before choosing a model.",
              "Administrators can use exposed_protocols to set which interfaces a model exposes. Leaving the setting out inherits the native interfaces of available offers. An empty list hides the model. If Responses is explicitly exposed and an authorized translation route is available, the team can try a plain text request through that endpoint.",
            ],
          },
          {
            heading: "Start with a small review form",
            paragraphs: [
              "For Q17, the form expects a field for whether an approval record was found and another for the draft reply. A strict JSON Schema defines the accepted structure. Translation supports a root object with all properties required and additionalProperties set to false on each object. If the form needs optional fields, the engineer tests a native route that supports them.",
              "Reasoning settings have their own limits. Supported text translation can carry Responses reasoning.effort values of low, medium, and high. Messages uses adaptive thinking and the corresponding output_config.effort. Check native route requirements for private reasoning, signatures, summaries, or an explicit thinking budget.",
            ],
          },
          {
            heading: "Run the real payload through the downstream form",
            paragraphs: [
              "The team runs Q17 in plain text and again with the requested schema. The form reads both fields, and a reviewer checks that the draft treats a missing approval record as unresolved. The gateway rejects or excludes routes that cannot preserve a requested option. The pilot’s application sends those failures for review so an empty field cannot silently become a decision.",
              "The team records the endpoint, request options, and acceptance results. It reruns the same two samples after changing the client, switching the upstream model, or exposing another interface. The next engineer can reproduce the decision with the original material.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Models and orchestration",
    title: "Will existing tools still work?",
    lead:
      "An engineer points a tool at Lyra and gets an immediate answer. Can the user finish the original job? A short question, several tool calls and structured output for a batch processor place different demands on an API.",
    points: [
      [
        "Run the old workflow first",
        "Save the initial files, inputs, tool definitions and expected outcome of a repeatable task. Keep human approval at the same step. A common starting point helps separate changes in the connection from changes in the test itself.",
      ],
      [
        "Take two timings",
        "Time to the first useful words describes the user’s wait. Completion comes when the full answer passes validation and the next step can run. Keep interrupted streams in the sample and mark where they stopped.",
      ],
    ],
    table: {
      headers: ["Workload", "Migration exercise", "Evidence to keep"],
      rows: [
        ["Coding assistant", "Read a file, edit and run a test", "Reviewable changes and test output in the conversation"],
        ["Knowledge assistant", "Ask twice about the same document", "The follow-up distinguishes filing from approval"],
        ["Batch classifier", "Read results with the original parser", "Valid fields and source IDs for omissions"],
      ],
    },
    takeaway: [
      "Keep a working route",
      "If the native API completes a job but a translated route lacks a required option, keep that client on the native API. Record a small reproducible example and the affected tasks for retesting.",
    ],
    continuations: [
      {
        title: "When is a streamed answer ready to hand over?",
        lead:
          "In the pilot environment, the support assistant starts answering fictional ticket Q17. The page shows that no approval record has been found, then the connection drops before the timing guidance arrives. The team introduced the fault on purpose. Support wants to know when the answer is complete and how the next agent can pick up the case.",
        body: [
          {
            heading: "Run the entire task on both routes",
            paragraphs: [
              "Server-sent events, or SSE, let a server send updates over one open connection. Using the same application, approved de-identified material, and Q17 question, the team tests the direct route and the gateway route. It records when it submitted the request, when readable text first appeared, and when the protocol signaled successful completion. If the first text arrives late, the team repeats short and long cases to see where the wait occurs.",
              "Then it asks when the three business days begin. The team checks that the application carries the original question, current policy, missing approval record, and first answer into the next request. A support reviewer checks both replies for the point that starts the deadline and for the bank’s role in posting the refund.",
            ],
          },
          {
            heading: "Interrupt the stream after the first visible text",
            paragraphs: [
              "After a normal run, the team tries an explicit stream error and a connection that closes without the success event. Some translated routes can emit text before a later validation error. In the pilot application, text stays in preview until the parser confirms success. An interrupted draft remains visibly incomplete.",
              "The team records the request ID, arrival of the first text, and time of failure. Platform staff compare the gateway and provider records to establish what ran and whether usage evidence arrived. If settlement needs review, they check the original request before sending a retry that could incur another charge.",
            ],
          },
          {
            heading: "Give the next agent enough to finish",
            paragraphs: [
              "On interruption, the application passes the question, the policy v2 excerpt, the outstanding approval check, and the last received event to a support agent. The agent drafts from the approved evidence and reviews the reply before sending it to the customer.",
              "The pilot lead records time to first text, completion, and human handoff. A colleague repeats the follow-up and disconnect tests. If either leaves the next agent without essential information, Support keeps using the verified route until that part of the workflow passes.",
            ],
          },
        ],
      },
      {
        title: "How the application returns a tool result",
        lead:
          "The pilot uses a different fictional ticket, Q18, to test function tools. Support needs to establish whether a refund was approved and whether the return to the original payment method was initiated. Two systems hold those records. The application has access to de-identified sandbox copies. A client function is an operation the model can request and the application executes.",
        body: [
          {
            heading: "Ask the synthesizer for two read-only lookups",
            paragraphs: [
              "For this Composition run, the team selects a synthesizer that supports Chat Completions and its function tools natively. The application declares two functions, one for approval and one for payment activity. The candidates contribute text suggestions. The synthesizer receives the original conversation and the tool declarations and can request a lookup.",
              "Suppose it requests both lookups in parallel, with a unique ID for each. The application checks access, then retrieves the approval on Tuesday morning and a successful search that found no record that the refund had been initiated. It associates each result with its original tool_call_id and keeps the complete assistant message returned by the interface.",
            ],
          },
          {
            heading: "Return both results in the same conversation",
            paragraphs: [
              "On the next request the application keeps X-Lyra-Session-ID and sends the full conversation, the assistant’s tool calls, both tool results, and the same function declarations. Each unique call ID needs one successful result. Lyra sends the continuation to the same synthesizer, and Support checks the resulting draft against both records.",
              "When testing another client, the team repeats the task in that client. Codex uses Session-ID for Responses, and Claude Code uses X-Claude-Code-Session-ID for Messages. An application using Responses supplies its own full conversation history.",
            ],
          },
          {
            heading: "Hand off the lookup that timed out",
            paragraphs: [
              "In a separate run, the payment lookup times out while approval data returns normally. The application may retry a read-only lookup within its own deadline. If it still lacks a successful result, it hands the confirmed approval time, the incomplete lookup, and the call ID to Support. The agent can explain what has been confirmed and continue checking payment activity.",
              "The reviewer checks that the screen marks the lookup as incomplete and opens the sandbox to confirm which query the agent needs to repeat. In the success case, a colleague matches each ID to its source and verifies that the continued reply uses both results.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Models and orchestration",
    title: "Fixed model, Auto or Composition?",
    lead:
      "Start with a named model for a baseline. Try Auto to select a model for each request. Try Composition when several independent suggestions could help one model prepare a better answer.",
    points: [
      [
        "Read one execution",
        "This separate code review example used 4,200 input and 860 output tokens, totaling 5,060. It took four seconds and shows USD 0.041820. Check the model and mode before tracing the calls.",
      ],
      [
        "Compare cost with quality",
        "Q17 tests whether the reply distinguishes filing from approval. A promise of a Monday credit fails review even when execution succeeds.",
      ],
    ],
    figure: {
      file: "lyra-orchestration-detail.png",
      alt: "Lyra Composition execution with status, token usage, and cost",
      caption:
        "A code review using Composition. The Q17 refund example uses separate illustrative figures.",
    },
    takeaway: [
      "Keep a baseline",
      "Use the same review rules for each strategy. Record end-to-end time, settled costs and unresolved items alongside the answers.",
    ],
    continuations: [
      {
        title: "When can Auto choose a new model?",
        lead:
          "The support assistant needs one model ID for routine questions. With Auto, a routing model chooses which underlying model will answer. An administrator has just published another model. When can the existing Auto definition start using it? The team works through the question with three hypothetical models called M1, M2, and M3.",
        body: [
          {
            heading: "Record what was eligible at the time of the save",
            paragraphs: [
              "The administrator configures a routing model for Chat Completions. The project key is authorized for the example model lyra/support-auto and its underlying models. Suppose M1 and M2 are eligible on that interface when the administrator saves the definition. The team records both as candidates for that version.",
              "The support application submits a text question like Q17 and includes the material it selected. The team checks that the named model appears in the project key’s catalog, then looks at the execution record for the run status, underlying calls, and settled charges. It keeps the findings with its own pilot notes.",
            ],
          },
          {
            heading: "Check which candidates can still take a request",
            paragraphs: [
              "Suppose the provider funding for M2 runs out and no other route can serve M2 on this interface. At runtime, Auto skips unavailable candidates on the requested interface. The next request can use M1 while M1 and the routing model remain available and authorized. The team also tests what users see if the routing model loses access.",
              "Later, M3 has an active route and the project key is authorized to call it directly. To bring M3 into Auto, the administrator checks supply and permissions for the interface and saves again. Each save publishes a new definition version. The team records the save and available models in its change log.",
            ],
          },
          {
            heading: "Have Support try the new definition",
            paragraphs: [
              "The team first tests a direct call to M3 with the project key, then exercises the saved Auto definition. The execution record shows the choice for that request. The administrator uses the supply and authorization at save time to review the eligible set. The team repeats the question while M2 is unavailable to check what the application can complete.",
              "Support checks that the Q17 answer starts the clock at approval and leaves the posting date to the bank. If a change affects the answer, Support reviews the facts while the platform team checks the chosen model and settled cost before approving the revision for another round.",
            ],
          },
        ],
      },
      {
        title: "How two suggestions can help answer one ticket",
        lead:
          "In fictional ticket Q17, the customer applies for a refund on Friday and asks whether the money will arrive on Monday. Approved, de-identified policy v2 says the team initiates a refund to the original payment method within three business days of approval and that the bank determines when it posts. Policy v1 has expired, and the ticket has no approval record.",
        body: [
          {
            heading: "Give both candidates the same evidence",
            paragraphs: [
              "The application selects the policy excerpt, question, and ticket status and sends them in one text-only Composition request. The candidates each offer a suggestion. The synthesizer, which writes the final response, receives the original conversation and those suggestions. Support checks the draft against the material the application supplied. The application and Support handle policy lookup and approval checks before sending the request.",
              "Suppose candidate A notices that approval is unconfirmed and starts the clock at approval, but omits the bank’s role. Candidate B mentions bank processing, assumes Friday was the approval date, and suggests the money could arrive on Monday. The reviewer checks each claim against the policy and ticket.",
            ],
          },
          {
            heading: "Check what the draft can promise",
            paragraphs: [
              "The synthesizer could answer, “We haven’t found an approval record, so we can’t confirm that the refund will reach you on Monday. Once approved, we will initiate it to your original payment method within three business days. The posting date depends on your bank.”",
              "Support checks the approval status, when the clock starts, and which action the deadline covers. If the draft repeats the assumption from candidate B, the reviewer records the error and revises the draft. Both candidates could also miss the same condition, so Support checks every substantive claim before replying.",
            ],
          },
          {
            heading: "Count the underlying calls",
            paragraphs: [
              "With no retries, each candidate receives 2,000 input tokens and produces 200 or 400 output tokens. The synthesizer receives 4,000 and produces 600. The totals are 8,000 input and 1,200 output tokens. At hypothetical internal charges of $0.02, $0.03, and $0.05, the three calls cost $0.10 together.",
              "In a real pilot, platform staff use the Lyra execution record to check the underlying calls and associated settled charges. The report summarizes the calls. Settlement follows each underlying call, and staff can follow up on unsettled usage. Support keeps the review outcome alongside the execution so the team can judge what the additional calls contributed.",
            ],
          },
        ],
      },
      {
        title: "Compare routes on the same questions",
        lead:
          "The support lead wants to know which route should answer cases like Q17. Engineering gives a fixed single model, Auto, and Composition the same questions and approved materials. The pilot team removes route labels and shuffles the answers before review, so reviewers have the text and evidence in front of them when they score. For that round, the team records route settings and available supply.",
        body: [
          {
            heading: "Agree on what makes an answer fail",
            paragraphs: [
              "In a separate hypothetical exercise the lead prepares 20 questions, with 16 routine cases and four difficult ones. Routine cases use clear policy. Difficult cases involve conflicting records or missing evidence. Someone familiar with refunds prepares an answer key, and another colleague independently reviews the drafts.",
              "On cases like Q17, reviewers check the approval condition, the initiation deadline, and the bank’s role. Treating an application as an approval or promising a Monday arrival fails the case. The team records time to first text and to completion, along with the settled internal charges for the underlying calls.",
            ],
          },
          {
            heading: "Compare routine and difficult cases",
            paragraphs: [
              "Suppose the single model, Auto, and Composition pass 16, 16, and 15 routine cases and two, two, and four difficult cases, respectively. Median completion times across the batch are 2.4, 2.8, and 6.1 seconds. The mean charges per question are $0.04, $0.03, and $0.11. Rejected drafts still count toward time and cost.",
              "The pilot requires every routine case to pass and a batch median below three seconds. Auto meets both targets at the lowest mean charge in this exercise. The team uses it for routine cases and gives Support Composition drafts for selected difficult cases where the added time and expense fit the ticket.",
            ],
          },
          {
            heading: "Keep the case that broke the synthesis",
            paragraphs: [
              "The failed routine case included an outdated policy labeled as expired. Both candidates missed the label and the synthesized answer promised an arrival date. The reviewers ask the application team to check policy versions before sending material and keep the case to rerun after the next change. Where vital evidence is missing, a support agent checks the source record.",
              "After updating policies or changing model supply, the team runs a set it held back from the first review. If another answer cites an expired policy, reviewers trace it through the material the application sent and the candidate suggestions. The team measures review and handoff time before expanding the pilot.",
            ],
          },
        ],
      },
      {
        title: "Two strategies tie at eighteen. Which wins?",
        lead:
          "All three strategies answered the same sixteen routine and four difficult questions. The illustrative costs cover all twenty answers, including rejected drafts. The time shown is the median time to complete a request.",
        table: {
          headers: ["Strategy", "Accepted answers and time", "Total and mean cost"],
          rows: [
            ["Fixed model", "Routine 16/16, difficult 2/4. Median 2.4 s", "USD 0.80 total, 0.04 per question"],
            ["Auto", "Routine 16/16, difficult 2/4. Median 2.8 s", "USD 0.60 total, 0.03 per question"],
            ["Composition", "Routine 15/16, difficult 4/4. Median 6.1 s", "USD 2.20 total, 0.11 per question"],
          ],
        },
        points: [
          [
            "Change the denominator",
            "To find the cost per usable answer, divide each total by 18, 18 and 19 respectively. The results are approximately USD 0.044, 0.033 and 0.116. Each includes spending on rejected answers. Reviewer time is still separate.",
          ],
          [
            "Compare the three changed results",
            "Composition passed two difficult cases that Auto missed and failed one routine case that Auto passed. The net gain was one for an extra USD 1.60. Compare the replies side by side to see how the synthesized answer used an expired policy to promise an arrival date.",
          ],
        ],
        takeaway: [
          "Change one condition next time",
          "Keep the routine route and test Composition on fresh difficult questions. Measure each group separately. A batch mean cannot price the four difficult cases, and four successes give little reason to remove human review.",
        ],
      },
    ],
  },
  {
    section: "Spending and access",
    title: "Limits for members and projects",
    lead:
      "Does a key called Team workspace charge a project? Look at the first row. Its type is Personal and its owner is Demo Admin. Read all three columns before attributing spend.",
    points: [
      [
        "Check ownership",
        "Use personal keys for debugging and distinct project keys for shared assistants and recurring jobs. Record the running application, environment and owner so the next shift can find the right credential.",
      ],
      [
        "Read the period",
        "Limits use fixed periods of 1, 7 or 30 days anchored in UTC. The first row shows USD 12 of 50 for the day. Check outstanding reservations and other applicable limits before predicting admission.",
      ],
    ],
    figure: {
      file: "api-keys-quotas.png",
      alt:
        "Example personal keys, status and spending limits for 1, 7 and 30 days",
      caption:
        "All three sample keys belong to one member. The period columns show spend and limits.",
    },
    takeaway: [
      "Test a refusal",
      "Trigger the limit in a test project. Repeat with a different authorized project key to establish which callers are affected.",
    ],
    continuations: [
      {
        title: "Who owns model spending after a handover?",
        lead:
          "During a handover for the customer service assistant, the incoming engineer notices model spending from the night before. Does it belong to the developer or the application that drafts replies? The pilot team uses a few small calls to answer and then rehearses a key rotation.",
        body: [
          {
            heading: "Trace spending to the caller",
            paragraphs: [
              "Chen Lan uses her personal key in development to check that refund policy v2 accompanies the question. The shared assistant uses a project key and runs after she signs off. The project owner records the application, environment, and approved models and grants credential access to the staff who operate it.",
              "Say Chen’s tests settle at $0.01 and $0.02. Customer service then submits exercise Q17 through the shared application. Its three underlying attempts settle at $0.10 total. Finance should find $0.13 altogether, with $0.03 assigned to Chen and $0.10 to the service. If all $0.13 appears under Chen’s name, check the credential the service loaded.",
            ],
          },
          {
            heading: "Repeat the check through the application",
            paragraphs: [
              "Chen records the environment, who will switch credentials, and the test call’s time and identifier. The incoming engineer checks that the configured key can list the Composition model and underlying models, then sends a small request through the application.",
              "An administrator checks the time, model, and key against the call log and billing records. Chen checks her own test activity. If a background worker still charges her account while the front end uses the right key, check which credential the worker loaded and when. Then send a recognizable test through that worker.",
            ],
          },
          {
            heading: "Verify the key rotation",
            paragraphs: [
              "Suppose the owner schedules rotation in the pilot, identifies the instances to update, and checks their model permissions. After the switch, call each entry point and record the outcome and attribution. Record the switch time to trace calls made during the handover. Keep credential references in the handover and secrets in credential storage.",
              "Once the application has switched, disable the old key. Sign-off requires a rejected inference call with the old key and a successful, correctly attributed call from the updated app. If the new key can list models but the app call fails, give the error and request identifier to the model access and application owners.",
            ],
          },
        ],
      },
      {
        title: "Find the budget boundary before counting what is left",
        lead:
          "Suppose the customer service assistant uses a test project key for a budget exercise. The administrator sees a $1.00 limit and $0.65 in settled spending. Why did an underlying call that needed a $0.12 reservation get rejected? The engineer on duty checks how much has already been reserved in that same window.",
        body: [
          {
            heading: "Subtract spending and reservations",
            paragraphs: [
              "Administrators can set dollar limits on members and keys for fixed periods of 1, 7, or 30 days, anchored in UTC. Suppose the test key’s seven-day window starts June 1 at 00:00 UTC. The next starts June 8 at 00:00 UTC. Use spending and reservations from the same window.",
              "Suppose $0.25 is still reserved. The amount available for a new call is $1.00 − $0.65 − $0.25 = $0.10. The call in the exercise requires $0.12, so it is $0.02 short. Before changing the limit, ask the administrator to check which attempts account for the $0.25 and whether they are running or awaiting review.",
            ],
          },
          {
            heading: "Carry the totals through a limit change",
            paragraphs: [
              "Suppose the owner approves a limit of $1.20. Editing it preserves the anchor, spending, and reservations. The available amount becomes $1.20 − $0.65 − $0.25 = $0.30. The project has room for another call, subject to other applicable limits and supply.",
              "Suppose the team sends no new calls. The reserved amount later settles at $0.18 and the remaining $0.07 is released. Spending now totals $0.83, leaving $1.20 − $0.83 = $0.37. Record both readings and the settlement time so the incoming engineer can verify the increase by adding $0.07 to $0.30.",
            ],
          },
          {
            heading: "Match the report to the same instant",
            paragraphs: [
              "Daily reports use the configured platform time zone. With Asia/Shanghai, a call at 07:50 on June 8 occurred at 23:50 UTC on June 7. It appears on the June 8 report and still uses the previous window’s allowance in this exercise. The next window begins at 08:00 local time.",
              "If someone uses the daily total to estimate the remaining allowance, first write down the report time zone and the budget anchor. Then check the applicable limit, spending, and reservations. In the exercise, record the rejected call and try a call from a separate authorized test project. If both fail, have the engineer check their shared provider routes as well.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Spending and access",
    title: "From a monthly bill to one call",
    lead:
      "The December row shows 12,340 requests and USD 825.40, grouped by month in Shanghai time. Trace a specific answer back to its individual calls.",
    points: [
      [
        "Identify the scope",
        "Administrators see platform totals. Members see their own records. Check the viewer, period and time zone. Match calls by time, model and key. For orchestration, also open the execution record.",
      ],
      [
        "Group usage before pricing",
        "The example has 350,000 input and 120,000 output tokens. Group them by applicable model, time band and cache category before applying procurement and internal rates separately.",
      ],
    ],
    figure: {
      file: "billing-audit-health.png",
      alt:
        "Monthly usage report showing requests, input and output tokens, and charges in the configured time zone",
      caption:
        "The date filter sets the range. Monthly grouping puts those requests into calendar months. Select a full month before reconciling it.",
    },
    takeaway: [
      "Keep unresolved items visible",
      "For a zero charge, check settlement status and usage evidence. Assign someone to collect missing records and set a review date.",
    ],
    continuations: [
      {
        title: "How one refund question produces three charges",
        lead:
          "Q17 is a fictional customer refund question. The application sends refund policy v2 with one Composition request using its project key. Two candidates offer suggestions, and a synthesizer drafts the reply. The exercise uses no tools or retries, and all three underlying calls settle.",
        body: [
          {
            heading: "Put the rates next to the usage",
            paragraphs: [
              "Suppose all three quotes use the same rates. Each million input tokens costs $5 at retail and $3 at the purchase rate. Each million output tokens costs $50 at retail and $30 at the purchase rate. Count ordinary input and output only. Divide each token count by 1,000,000 and multiply by the applicable rate. Retail rates give project charges, and purchase rates give supplier costs.",
              "Candidate A uses 2,000 input and 200 output tokens. At retail, (2,000 × $5 + 200 × $50) ÷ 1,000,000 = $0.020. Apply the purchase rates of $3 and $30 to those same counts to get $0.012 in supplier costs.",
            ],
          },
          {
            heading: "Apply the same calculation to the other two calls",
            paragraphs: [
              "Candidate B uses 2,000 input and 400 output tokens. Its project charge is $0.030, and its supplier cost is $0.018. The synthesizer uses 4,000 input and 600 output tokens for a project charge of $0.050 and a supplier cost of $0.030.",
              "The three calls use 8,000 input and 1,200 output tokens in total. Charges add to $0.02 + $0.03 + $0.05 = $0.10 for the project and $0.012 + $0.018 + $0.030 = $0.060 in supplier costs. The Lyra execution report links the three calls. Check each charge against the settlement record for the call that incurred it.",
            ],
          },
          {
            heading: "Hand over a sample people can reconcile",
            paragraphs: [
              "The business owner shares the question identifier, policy version, model, and call time. The platform team uses those details to find the Q17 execution and check the actual quote and usage for each call. Procurement compares the same three attempts with upstream records, and Finance recalculates the project charges. They can review the same worksheet row by row.",
              "The next question may carry a longer policy or use a different quote. If its total differs, find the row with a change in usage, price, or settlement status and ask its owner for evidence. Use this exercise to practice the calculation, then estimate the budget from observed pilot usage and applicable rates.",
            ],
          },
        ],
      },
      {
        title: "A reconciliation worksheet for Q17",
        lead:
          "Give the three settled records to a colleague who did not configure the system. Ask them to reconstruct the reply. The final column shows the internal project charge first and the procurement cost of that same call second, both in US dollars.",
        table: {
          headers: ["Role", "Input and output tokens", "Internal and procurement"],
          rows: [
            ["Candidate A", "2,000 in, 200 out", "0.020 internal, 0.012 procurement"],
            ["Candidate B", "2,000 in, 400 out", "0.030 internal, 0.018 procurement"],
            ["Synthesizer", "4,000 in, 600 out", "0.050 internal, 0.030 procurement"],
            ["Total", "8,000 in, 1,200 out", "0.100 internal, 0.060 procurement"],
          ],
        },
        points: [
          [
            "Work backwards",
            "Suppose the colleague finds only A and the synthesizer. That gives USD 0.070 internally and USD 0.042 in procurement, short by 0.030 and 0.018. The amounts point to B. Check the request ID to rule out an unrelated call at the same price.",
          ],
          [
            "Avoid double counting",
            "The execution report already aggregates these calls. Adding its USD 0.10 as a fourth charge would double the project total. Procurement cost prices the same service from the buyer’s side. Keep it separate when allocating project spending.",
          ],
        ],
        takeaway: [
          "One row per attempt",
          "In practice, include the request ID, route, time and settlement status. Give each retry its own row and keep pending items visible. This simplified case assumes no retries.",
        ],
      },
      {
        title: "The reply arrived. What is Finance still waiting for?",
        lead:
          "In a separate exercise, the support assistant sends a plain text request, Q20. The support team gets a draft it can review, and the engineer confirms that usage was reported. The charge is still pending. Finance needs to find the missing evidence before treating a displayed zero as the final amount.",
        body: [
          {
            heading: "Check the acknowledgement and the settlement",
            paragraphs: [
              "The gateway reserves supply funds for each underlying call and reports usage synchronously. The engineer checks for an HTTP success response from the control plane, recorded=true, and a matching request_id. Those checks confirm recording even while settled=true is absent. Use the bill and usage evidence to confirm settlement.",
              "The application sends Q20 to Responses, and the platform team traces it to a Messages upstream. Cache write tiers follow the protocol that actually ran. Messages uses 5m and 1h. A Responses upstream uses 30m and 12h. Confirm the selected route and the tier on its usage record before looking up the quote.",
            ],
          },
          {
            heading: "Find the missing price for one cache write",
            paragraphs: [
              "Suppose the upstream reports 1,000 cache write tokens in the 1h tier. The copy of the quote sent to Finance lists a purchase price of $4 per million and omits the retail rate. The purchase calculation for this item is 1,000 ÷ 1,000,000 × $4 = $0.004. The retail price is unknown. An explicitly configured zero is a valid price.",
              "Suppose Procurement and the platform team confirm that the applicable retail rate should have been $8 per million. The same usage yields $0.008 for this item. Mark that amount as an estimate and verify any other usage on the call. Keep the item open if tier evidence is missing or contradictory.",
            ],
          },
          {
            heading: "Give the next shift something to trace",
            paragraphs: [
              "Write down the original request identifier, call time, upstream protocol, cache write tier, and missing price. Assign someone to check the quote and someone to retrieve upstream usage. Once the team confirms the rates, run a small new request to verify the applicable tier and charge. Resolve the original item against its own settlement evidence.",
              "Customer service checks the draft against the policy. Finance follows up on the charge and any reservation against the supplier balance. If the app stopped reading or upstream usage differs from the local record, give the next engineer the completion status and usage acknowledgement. Before retrying, check for an earlier charge and track both calls.",
            ],
          },
        ],
      },
      {
        title: "Why two time zones produce a $0.018 month-end difference",
        lead:
          "In another exercise, customer service question Q19 uses a single model. The first request times out and the application retries once. Finance receives two exercise records, both settled. The supplier reports by month in UTC, while Lyra uses Asia/Shanghai. At month-end the two sets of records appear to differ.",
        body: [
          {
            heading: "Put the two attempts on the same clock",
            paragraphs: [
              "Suppose the first attempt is booked at 15:59:50 UTC on June 30. It costs $0.012 from the supplier and $0.02 to the project. The second is booked at 16:00:10 UTC that day, at $0.018 and $0.03 respectively. In UTC both purchase costs fall in June, totaling $0.030.",
              "Add eight hours to get June 30 at 23:59:50 and July 1 at 00:00:10 local time. In the platform time zone, project charges are $0.02 in June and $0.03 in July. Sort the supplier records in that time zone to get costs of $0.012 and $0.018 for those months.",
            ],
          },
          {
            heading: "Trace the discrepancy to the call",
            paragraphs: [
              "Subtract the local June purchase total of $0.012 from the UTC June total of $0.030. The $0.018 difference is the retry booked in July local time. Across the two months, purchases total $0.030, and project charges calculated at retail total $0.05.",
              "Give each attempt its own row in the worksheet. Include the request identifier, original time and zone, local billing date, and the amounts at both rates. Ask someone to find both rows for Q19 and compare reports for the same window. Collapsing the two calls into one usage item makes the month-end charge harder to trace.",
            ],
          },
          {
            heading: "Hand over a missing first attempt",
            paragraphs: [
              "Now suppose the supplier has the $0.012 entry for the first attempt, and the gateway bill has no corresponding entry. Finance records the window checked and the matched second attempt. Ask the engineer to check the call log and synchronous usage report around the original timestamp. If the gateway crashed before reporting, check upstream for usage evidence.",
              "Keep the first purchase amount open as a discrepancy and follow up on internal settlement. Before issuing another request, check whether the earlier call may already have incurred a charge. Add the retry reason and new request identifier to the same record so the next shift can follow the discrepancy and count the actual attempts.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Spending and access",
    title: "Single sign-on and application access",
    lead:
      "An employee signs in, a corporate backend provisions an account and a shared application runs overnight. The same team may own all three activities. Check who initiates each one, what it permits and what happens when that access ends.",
    points: [
      [
        "Test each identity",
        "A test member signs in and reads personal usage. An authorized backend provisions an account for its installation. An app uses its project key to query the catalog and call a model. An admin checks the cost owner in the console. Hand over only credential references.",
      ],
      [
        "Verify the role change",
        "Deactivation revokes a managed member’s native sessions and disables personal keys. The installation’s project key remains separate. If Redis updates stall, a cached key may still work temporarily. Verify propagation and ask the project owner whether to rotate the application credential.",
      ],
    ],
    table: {
      headers: ["Credential", "Holder", "What to verify"],
      rows: [
        ["Sign-in session", "Employee using the console", "Role and visible models and usage"],
        ["Integration token", "Authorized corporate backend", "Provision accounts and obtain the installation’s project key"],
        ["Model API key", "Personal tool or project app", "List approved models and run inference"],
      ],
    },
    takeaway: [
      "Close the handover",
      "Record the test time and outcome for the old session, personal key and project application. If an update is pending, name the affected entry point and the person who will retest it.",
    ],
    continuations: [
      {
        title: "Who owns a reassigned email address?",
        lead:
          "Suppose a company tests enterprise sign-in. Its identity provider reassigns an old test member’s email address to a new member. The provisioning request encounters a conflict. The engineer on duty checks who is applying, then asks each team to test its own entry point for sign-in, account management, or inference.",
        body: [
          {
            heading: "Check the stable identifiers",
            paragraphs: [
              "Lyra binds an account to the identity provider’s issuer and the member’s subject. Provisioning requires external_id to match subject. In the exercise, the new and old members have subjects pilot-new and pilot-old under the same issuer. Provisioning is rejected on the email conflict. An administrator verifies ownership of the existing account.",
              "Confirm the installation and issuer, then ask the identity administrator to verify both members’ identifiers, addresses, and intended roles and resolve the conflict. Record who confirmed the correction and why. Submit the corrected request and sign in with both test identities to check the accounts and permissions displayed.",
            ],
          },
          {
            heading: "Test each request at its own entry point",
            paragraphs: [
              "Employees sign in to the console through OIDC and use a browser session to access permitted pages. The platform backend sends the integration token in X-Platform-Authorization for the five published integration operations of the configured installation and issuer. OIDC also requires integration to be enabled with the same issuer.",
              "The developer’s personal key and the assistant’s project key go to the model gateway. The developer calls GET /v1/models with the personal key. The application owner makes a small inference call with the project key in the shared environment. The administrator checks both results and traces the app’s spending to the project.",
            ],
          },
          {
            heading: "Name the step that failed in the handover",
            paragraphs: [
              "Suppose the new member can open the console but cannot find a required model. Ask where they checked, then inspect the model key actually in use, its permissions, and available supply. If provisioning failed, continue the investigation with the installation, issuer, and subject before making another assignment for the same email.",
              "The handover records the confirmed account owner, test environment, results for all three entry points, and open issues. Leave sessions, tokens, and keys with their users and credential stores. The business owner can see how far onboarding progressed, and the engineer has enough information to locate the associated request.",
            ],
          },
        ],
      },
      {
        title: "A 503 during setup and a departing user",
        lead:
          "The pilot tests a handover of the customer service assistant and suspends a test member. The platform backend receives HTTP 503 while confirming the project credential. Redis briefly becomes unreachable during offboarding. The engineer checks the management operation, the member’s old access, and the key used by the app.",
        body: [
          {
            heading: "Check how far the operation got",
            paragraphs: [
              "The control plane writes to the PostgreSQL database before the Redis cache confirms the state used by the gateway. An HTTP 503 can mean the change is committed and the Redis projection is still pending. Record the installation, operation time, and status and watch for the database and gateway views to converge.",
              "Have an active managed administrator retry platform-credential/ensure through the original backend with the same parameters. It creates or reuses the installation’s project key. A retry reuses a key already created for that installation. If the handover calls for rotation, have the project owner carry out and verify that change separately.",
            ],
          },
          {
            heading: "Retest both forms of personal access",
            paragraphs: [
              "Native console session checks after suspension rely on PostgreSQL. Before suspending the member, record a successful visit to a protected console page and a call to an authorized model. After suspension, repeat both from the original clients using the old session and personal key. During a Redis outage, a cached model key can remain usable until revocation propagates.",
              "If the call with the old key still succeeds, record when and which gateway entry point it reached. Retest through the same path after synchronization recovers and use the observed access results to verify revocation. If several gateway entry points serve the application, record which ones the test covered.",
            ],
          },
          {
            heading: "Run the application with its project key",
            paragraphs: [
              "The installation’s project key follows the project’s lifecycle. After suspension, the project owner runs a small request through the assistant’s actual application entry point. An administrator checks the call record by time and project. If the departing member had access to the project credential, the owner checks which application settings need changing and plans retirement of the old project key.",
              "Sign-off needs three observed results. The old session and the old personal key are rejected, and the application succeeds with its project key. Record the reviewer and time. If a retest is pending, identify the entry point, current state, and owner so the next shift knows which evidence to collect.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Evaluation and rollout",
    title: "Pilots for Engineering and Support",
    lead:
      "The earlier blind review compared model strategies. These separate pilot exercises put them back into daily work. Engineering starts from the same code. Support starts with the same tickets. Each team defines what it means to finish.",
    points: [
      [
        "A reviewable change",
        "Developers use personal keys with a coding assistant. After a commit, a project key powers an automated review. The assistant needs tool results back in the conversation. The reviewer needs a complete recommendation. Start the clocks and judge completion separately.",
      ],
      [
        "A ticket someone can take over",
        "Separate questions a policy answers directly from cases that require an individual status check. For the latter, the next shift must find the original ticket, the unresolved fact and the person responsible. A missing handover can leave a customer waiting.",
      ],
    ],
    table: {
      headers: ["Workload", "Sample", "Reviewer’s evidence"],
      rows: [
        ["Coding assistant", "40 tasks from a known revision", "Changes and test records"],
        ["Automated review", "24 checks after commits", "Complete advice and elapsed time"],
        ["Support", "18 policy questions and 6 individual cases", "Usable drafts and handover records"],
      ],
    },
    takeaway: [
      "Keep interrupted work in the count",
      "Register the full sample and criteria before the trial. Retain failures, timeouts, rework and referrals so the next shift knows what workload to expect.",
    ],
    continuations: [
      {
        title: "One code change, two migration paths",
        lead:
          "Suppose an engineering team uses a small change to pilot both its coding assistant and its recurring review job on Lyra Gateway. A settings endpoint accepts names made entirely of spaces. The engineer needs to fix the validation, add a test, and see whether the automated review understands the change.",
        body: [
          {
            heading: "Start from the same commit",
            paragraphs: [
              "The engineer records what works today. The assistant reads the validation function and its tests, edits a working branch, and responds to the test output. For the gateway trial, the engineer uses a personal key to find an approved model and selects an interface the client supports. Both runs start at the same commit and cover the same ordinary and blank inputs.",
              "The coding client reads files and runs tests. For a tool that needs a follow-up turn, the reviewer checks that the client sends the result back with its original call ID and that the assistant uses it. One stream breaks after a description of the change appears. The reviewer inspects the worktree, reruns the tests locally, and records an incomplete run. Clients whose tool options require a native interface stay on a verified native route.",
            ],
          },
          {
            heading: "Run recurring checks with a project key",
            paragraphs: [
              "The review job reads the same diff and approved rules. It uses its project key to reach the specified model. Existing tests still govern merges, while the model flags edge cases such as blank strings and older records. The team records the commit, completion time, and reviewed result.",
              "One check times out mid-suggestion. The reviewer proceeds with the existing checks and records the timeout. A separate low-limit key tests budget rejection, and Finance verifies that developer usage and overnight job charges reach the correct owners.",
            ],
          },
          {
            heading: "Include failures in the handover",
            paragraphs: [
              "The example covers 40 assistant tasks and 24 review jobs, including interruptions and timeouts. Assistant trials record the first useful output and require a reviewable change and verifiable tests. Review jobs are timed through delivery of a complete suggestion linked to the commit.",
              "The pilot lead lists the eligible clients, their protocols, models, budgets, and previous configurations. The next reviewer can tell when to investigate the connection, finish a test, or follow up on a slow job.",
            ],
          },
        ],
      },
      {
        title: "How a support ticket reaches the next shift",
        lead:
          "Suppose a support supervisor replays redacted tickets in a test queue. Routine questions get a single-model draft. Case-specific drafts go to a reviewer who checks what the next agent needs. In Q17 the customer asks, “I submitted a refund request on Friday. Will the money reach my account on Monday?”",
        body: [
          {
            heading: "Send the facts needed for the reply",
            paragraphs: [
              "The support app assembles plain text with the question, the current v2 policy, and the available case status. The policy says, “We initiate refunds to the original payment method within three business days of approval. When the funds reach your account depends on your bank.” Version v2 supersedes v1. The ticket lacks an approval record, so an agent with access needs to check.",
              "The app makes one Composition request with the support project key. Candidate A starts the clock at approval. B mentions bank processing but mistakes submission for approval. The synthesizer drops that assumption after consulting v2. Each underlying call finishes on its first attempt. The app keeps the ticket ID, policy version, and request reference together.",
            ],
          },
          {
            heading: "Leave the next shift a clear action",
            paragraphs: [
              "The draft offers to check approval and explains the v2 policy. The reviewer assigns someone to check the case and records when to follow up. On the next shift, that person looks for a new approval record before contacting the customer. Refund approval and initiation remain in the existing business system.",
              "The supervisor times the work from queue entry through review and readiness to reply or hand off, counting rework and repeated checks. Q17's three internal charges are $0.02, $0.03, and $0.05, for a total of $0.10. Procurement checks provider records and rates separately.",
            ],
          },
          {
            heading: "Finish the handoff before expanding",
            paragraphs: [
              "The exercise includes 18 routine policy questions and six case-specific questions. The next shift works from the supplied records and flags drafts that lack useful information or an assigned reviewer. Q17 reaches the right person. Another ticket quotes the current policy but leaves the case check unassigned.",
              "That ticket waits another shift. The supervisor logs the delay and asks the app team to require a named recipient for each handoff. Routine policy questions can be evaluated separately while case-specific questions stay in the existing human queue pending a retest.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Evaluation and rollout",
    title: "Private deployment and recovery",
    lead:
      "A gateway on company infrastructure may still use models in a provider’s data center. Follow one redacted ticket from the application to the support reply and the usage record in Finance. Identify who can check each step.",
    points: [
      [
        "Check separate paths",
        "People use the console. Applications call the model API. The gateway reports usage to the control plane. Verify access for each path on the target network. Check which text or attachments leave the company. Restrict monitoring and internal management endpoints to authorized systems.",
      ],
      [
        "Verify twice after recovery",
        "The application owner confirms that new requests return complete answers. Finance compares calls around the interruption with provider records to identify settled charges and missing evidence. Record when each check finishes.",
      ],
    ],
    table: {
      headers: ["Exercise", "Operator’s question", "Evidence"],
      rows: [
        ["Provider outage", "Where did fresh and in-flight calls go?", "Actual provider and request records"],
        ["Gateway stops", "Did upstream usage reach the platform?", "Provider detail, reservations and open items"],
        ["Backup restore", "How recent is the recovered state?", "Versions, restore log and a new charge"],
      ],
    },
    takeaway: [
      "Rehearse in isolation",
      "Use test material that cannot affect real customers. Agree on acceptable downtime and the interval Finance may have to reconstruct manually. Compare both with the rehearsal results.",
    ],
    continuations: [
      {
        title: "Turning a self-hosting decision into a deployment",
        lead:
          "Before moving the pilot from a single host to the target environment, have the data and platform owners trace one request. Follow it from the user or application through authorization and model selection to the provider and the usage record. Assign responsibility at each step and agree what information can leave the organization.",
        body: [
          {
            heading: "Approve access and the data sent upstream",
            paragraphs: [
              "Place the console and model endpoints behind an organization-managed HTTPS proxy or Ingress. Restrict console access before creating the first administrator. Keep control-plane internals, PostgreSQL, and Redis private. Test sign-in, streaming long responses, and access with the same network path employees will use.",
              "An external provider can receive the prompt and context included in the request. For Q17, the support app prepares material according to the data classification. Review which candidates and synthesizer may receive it and under what provider terms. Approve backup channels individually. Approval details that lack clearance for external processing can stay with the case reviewer.",
            ],
          },
          {
            heading: "Choose a layout for the workload",
            paragraphs: [
              "To pilot coding tools and orchestration together, start with the default all layout, which embeds the Engine in the Gateway process. Choose split when operations calls for separate containers. In Kubernetes, those containers still run in the same data-plane Pod. For direct model calls, gateway-only includes the control plane and console and runs without Auto or Composition.",
              "Compose can serve as a single-host trial. For Kubernetes, arrange private PostgreSQL and Redis, HTTPS Ingress, and certificates. Provide persistent report storage if orchestration is enabled. Record which layout and features the target environment uses and who owns it.",
            ],
          },
          {
            heading: "Schedule installation and upgrade separately",
            paragraphs: [
              "Check the release checksums and initialize an empty database. On Kubernetes, enable initialization explicitly. For an existing system, back up configuration, data, matching secrets, and report storage. Drain accepted work where possible and account for usage still awaiting review. Follow the migration and upgrade procedure for the installed version. Compose release bundles are for new installations.",
              "The recovery plan must account for both the application and the database schema. A Helm or image rollback leaves applied schema changes in place. In isolation, verify sign-in, model inference, settlement, and access before approving the traffic switch.",
            ],
          },
        ],
      },
      {
        title: "Tracing an outage from the dashboard to a request",
        lead:
          "Suppose the platform team rehearses a provider outage in an isolated pilot. At ten past two in the afternoon, support requests start to stall while coding tasks still complete. The operator first establishes the window and scope, then checks whether an approved backup can accept new requests.",
        body: [
          {
            heading: "Check that metrics are arriving",
            paragraphs: [
              "The team configures its existing Prometheus-compatible service to scrape each Gateway instance on a private network. It imports the supplied Grafana dashboards and selects that data source. During the drill, the operator checks target discovery and scrape status. A discovered target with up equal to zero failed to scrape. For an empty chart, check discovery, configuration, version support, and whether the event has occurred.",
              "Here, scrapes succeed and the overview shows completed calls. The operator checks model completions and routing attempts in that window. Dashboard latency percentiles are estimates, and the first response chunk can carry metadata. Support checks when readable text arrived and whether the response completed.",
            ],
          },
          {
            heading: "Identify the affected cases",
            paragraphs: [
              "The provider dashboard groups sends by protocol and result. Routing attempts have a provider dimension. The operator matches request references from the affected window with console logs and upstream records to identify the disrupted route and requests that received partial output. Retries add attempts, so the support team counts distinct tickets from the app.",
              "The operator isolates the primary route in the exercise and checks the backup's authorization, terms, prices, and balance before sending new requests with the pilot key. Here the backup handles routine policy questions. The complex workflow still needs an unavailable channel. Those tickets return to the usual human queue with their status documented.",
            ],
          },
          {
            heading: "Verify recovery and account for unfinished work",
            paragraphs: [
              "After the provider reports recovery, try a complete request on controlled traffic. Verify delivery in the application and look for completed calls in the metrics. The usage dashboard can show reporting failures. Inspect the console ledger and provider evidence for final settlement. Send unresolved requests to Finance before deciding whether to retry.",
              "Record the window, alert and recovery times, ticket count, temporary workflow, and handoff owner. Review how long the issue was visible in the data before an alert fired and tune the rules accordingly.",
            ],
          },
        ],
      },
      {
        title: "Restoring service and reconciling usage",
        lead:
          "The platform team arranges an isolated restore exercise and asks Finance to take part. The operator records the backup point and time from service interruption to the first verified call. Finance checks the money and usage across that window. Each team leaves records the next shift can follow.",
        body: [
          {
            heading: "Restore data and secrets together",
            paragraphs: [
              "Back up deployment files, data, and their matching secrets. For Compose, retain PostgreSQL, Redis, the source-secrets volume holding generated credentials, and the report volume when orchestration is enabled. Match the directory and project names at restore. In Kubernetes, account for the external stores, Secrets, and report PVC.",
              "Restore in isolation and verify the point in time the data represents. Use a matching database backup and encryption key to read existing provider credentials. Test console access and a project's model permissions. Make an approved low-cost API call and verify its bill. Record when each check passed.",
            ],
          },
          {
            heading: "Rehearse two failure cases",
            paragraphs: [
              "The first exercise simulates a report delivery interruption. Usage has been recorded and settled, and the Engine has written its execution report to persistent storage. With that storage intact and the receiver restored, check that the Engine replays the report. In the console, verify that the execution details match the underlying charges and that the ledger total stays the same.",
              "The second exercise simulates a Gateway interruption after the provider received a request and before usage was submitted. The provider may have charged for it. The gateway may have a reservation with no corresponding usage record. Report replay delivers reports already written to disk. Finance still has to investigate the missing usage, even if the app received part of the response.",
            ],
          },
          {
            heading: "Assign owners to discrepancies",
            paragraphs: [
              "Compare request references, timestamps, models, and project ownership with provider records. Review purchase and internal rates separately. A successful usage submission can still await settlement. For unresolved amounts, record reservations and what evidence is missing.",
              "In this example, Finance signs off the first call with the reconciled records. Procurement follows up with the provider on the second and Finance records a review deadline. The rollout lead uses that record, the restore time, and the backup point to decide whether to proceed.",
            ],
          },
        ],
      },
    ],
  },
  {
    section: "Evaluation and rollout",
    title: "Which pilots are ready to expand?",
    lead:
      "Suppose both pilots have finished their first round. The leads compare the results with thresholds set in advance and decide which tasks can move forward. The numbers here are illustrative. Each measure counts all cases that entered its workflow, including timeouts, incomplete work, and handoffs to staff.",
    body: [
      {
        heading: "Expand the engineering tasks that passed",
        paragraphs: [
          "Engineering requires at least 38 of 40 tasks to finish and 36 of 40 to both show useful output within eight seconds and finish. Here, 38 of 40 yield reviewable changes and verifiable tests. In all, 37 of 40 meet both conditions. The team keeps the two failures for investigation into stream interruptions and tool follow-up.",
          "The review job must deliver complete suggestions within two minutes in at least 23 of 24 runs. It achieves exactly 23. On the timeout, the reviewer relies on existing tests. Routine work on the verified clients and advisory checks on comparable projects can expand. Clients with special tool options stay on their approved native route, and existing checks still govern merges.",
        ],
      },
      {
        heading: "Evaluate routine questions and case handoffs separately",
        paragraphs: [
          "Of 18 routine policy questions, 17 drafts are usable after first review and 16 are ready within five minutes of joining the queue, exactly meeting both thresholds. One ticket needs more detail. Reviewers check the timing language against v2 and allow one more group to try the drafting workflow with human review.",
          "All six case-specific tickets must go to someone who can investigate. Five meet that bar. Q17 reaches the right reviewer and its three underlying calls reconcile to $0.10. The unassigned ticket stays in the test queue until the next shift. The team keeps the complex workflow in rehearsal and continues sending actual cases to the existing human queue.",
        ],
      },
      {
        heading: "Write down the work covered by approval",
        paragraphs: [
          "The platform team checks model access and keys for the next group. Finance reviews member and project charges and the rejected low-limit calls, with an owner for each outstanding item. The business lead confirms who will review drafts and handle escalations.",
          "Sign-off records each sample, denominator, and threshold with its result. The next group tracks completions and failures. If review falls behind as volume grows, the initial timings show where the delay begins.",
        ],
      },
    ],
    continuations: [
      {
        title: "A rollout record for the next shift",
        lead:
          "In this example, Engineering and Support agree to expand the pilot from 9 a.m. to noon the next day. The operator handles the switch. The record specifies the approved scope, what to watch, and who signs off. The manual queue and existing checks stay open.",
        body: [
          {
            heading: "Open the approved scope",
            paragraphs: [
              "At nine, enable the verified assistant for five more engineers. Add advisory review on one approved repository using its project key. One support group can draft replies to at most 12 routine questions, each subject to agent review. Case-specific tickets go to agents. Record client, model, policy v2, and app routing versions and verify access with sample calls.",
              "Engineering watches completions and timeouts. Support checks drafts and its queue. Platform and Finance check access and spending. A promise about a refund arrival date, data outside the provider's approved scope, or a charge that cannot be traced to an owner triggers a pause on the affected path.",
            ],
          },
          {
            heading: "Roll back the support route",
            paragraphs: [
              "At twenty past ten, the eighth support ticket is misclassified as routine. It asks about an individual refund, and the draft promises that the funds will arrive on Monday. An agent catches it before sending. The operator turns off the application's pilot routing and returns open tickets to the usual queue. Engineering continues after verifying that the problem is confined to support routing.",
              "Record the trigger, ticket reference, rule version, and queue state at rollback. The support lead assigns the returned work. The operator checks delivery and usage for in-flight calls against their request references. Finance follows up on unresolved amounts. The ticket keeps the draft and review notes for the next agent.",
            ],
          },
          {
            heading: "Sign off after retesting",
            paragraphs: [
              "Correct routing so questions about approval or a specific arrival date reach an assigned agent. Rerun the 18 routine and six case-specific questions. Q17 should cite v2, preserve the unknown approval status, and reach someone who can verify it. Repeat the same support window once the relevant criteria pass.",
              "Attach retest counts and evidence. Support checks replies and handoffs, Platform confirms access and rollback, and Finance signs off confirmed costs and sets a review date for open items. The next shift can see when to reopen and who owns each remaining issue.",
            ],
          },
        ],
      },
      {
        title: "Hand the decision to the next shift",
        lead:
          "Back at Q17, Support can explain why Monday is uncertain. Engineering can trace three model calls. Finance can reproduce the USD 0.10 internal charge and USD 0.060 procurement cost. Ask someone outside the pilot to do the same.",
        points: [
          [
            "Follow three records",
            "Start with the ticket, policy version and open questions. Use request references to find the candidate and synthesis calls and check for retries. Recalculate each amount from usage, rates and settlement status. Business, platform and finance owners each hold part of the evidence.",
          ],
          [
            "Specify what is ready",
            "List the clients, models and material approved for use, plus the fallback for each workflow. When a provider, model definition or refund policy changes, have its owner identify and rerun affected cases before expanding.",
          ],
        ],
        table: {
          headers: ["Owner", "Demonstrate", "Follow up if"],
          rows: [
            ["Business", "Verify the promise and find the next owner", "Evidence or an assignee is missing"],
            ["Operations", "Trace the route and test revocation and recovery", "Old access works or replies stop early"],
            ["Finance", "Recalculate charges and reconcile cutoffs", "Amounts or provider records are missing"],
          ],
        },
        takeaway: [
          "Return to the customer",
          "“I’ll check your approval status. Once approved, we initiate the refund within three business days. Your bank determines when it arrives.” The next agent should be able to verify that answer and pick up the case.",
        ],
      },
    ],
  },
];
