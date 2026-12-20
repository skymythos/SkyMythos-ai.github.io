import type { Document, ParameterObject, ReferenceObject } from "fumadocs-openapi";

const parameterExamples: Record<string, string> = {
  "Idempotency-Key": "ticket-4821-review",
  requestId: "ticket-4821-review",
  workspaceId: "ws-1",
  knowledgeBaseId: "kb-1",
  documentId: "doc-1",
  runId: "run-1",
  slug: "support",
  sessionId: "session-1",
  external_id: "subject-123",
  state: "example-state",
  code: "example-code",
};

const requestExamples: Record<string, object> = {
  agentFlowsRunCreate: { workspaceId: "ws-1", definitionId: "flow-1", inputs: {} },
  knowledgeSyncImport: {
    workspaceId: "ws-1", taskId: "task-1", externalDocumentId: "doc-1",
    title: "Export guide", content: "Select Export from the report menu.",
  },
  knowledgeBaseSearch: { query: "export", knowledgeBaseId: "kb-1" },
  autopilotSessionsCreate: {
    callerId: "portal-user-73",
    initialMessage: "Summarize ticket 4821: export times out.",
    idempotencyKey: "ticket-4821-start",
  },
  autopilotSessionsPostEvent: { type: "user.message", text: "Draft a reply to the customer." },
  ensureIntegrationMember: {
    external_id: "subject-123",
    issuer: "https://identity.example.com",
    subject: "subject-123",
    email: "member@example.com",
    name: "Example Member",
    role: "member",
    access_status: "active",
  },
  ensureIntegrationCredential: { external_id: "subject-123" },
};

function addParameterExample(parameter: ParameterObject | ReferenceObject) {
  if ("name" in parameter && parameter.name && parameter.required) {
    parameter.example ??= parameterExamples[parameter.name];
  }
}

const emptyList = { code: "ok", info: "", data: [], total: 0 };
const receipt = {
  code: "ok",
  info: "",
  data: {
    requestId: parameterExamples.requestId,
    workspaceId: "ws-1",
    definitionId: "flow-1",
    revision: 1,
    trigger: "api",
    status: "accepted",
    reason: "",
    runId: "",
    receiptUrl: "/api/v1/agent-flows/run-receipt?workspaceId=ws-1&requestId=ticket-4821-review",
  },
};

const responses: Record<string, object> = {
  agentFlowsRunCreate: receipt,
  agentFlowsRunReceipt: receipt,
  knowledgeBaseSearch: emptyList,
  knowledgeBaseListWorkspace: emptyList,
  integrationCapabilities: {
    code: 0,
    data: {
      version: "v1",
      catalog_version: "ai-gateway.v1",
      operations: ["members.ensure", "members.get", "credentials.ensure", "platform-credential.ensure"],
    },
  },
};

const sharedResponses: Record<string, object> = {
  Member: { code: 0, data: { member: { id: "123", ...requestExamples.ensureIntegrationMember } } },
  Credential: { code: 0, data: { key_id: "key-1", api_key: "<REDACTED>", generation: 1 } },
};

export function addExamples(document: Document) {
  for (const parameter of Object.values(document.components?.parameters ?? {})) {
    addParameterExample(parameter);
  }
  for (const [name, response] of Object.entries(document.components?.responses ?? {})) {
    if (!("content" in response)) continue;
    const media = response.content?.["application/json"];
    if (media && !("$ref" in media) && sharedResponses[name]) media.example ??= sharedResponses[name];
  }
  for (const item of Object.values(document.paths ?? {})) {
    for (const operation of [item?.get, item?.post]) {
      if (!operation?.operationId) continue;
      const id = operation.operationId;
      operation.parameters?.forEach(addParameterExample);
      const body = operation.requestBody;
      if (body && "content" in body) {
        const media = body.content?.["application/json"];
        if (media && !("$ref" in media) && requestExamples[id]) media.example ??= requestExamples[id];
      }
      if (!responses[id]) continue;
      for (const [code, response] of Object.entries(operation.responses ?? {})) {
        if (!code.startsWith("2") || !response || !("content" in response)) continue;
        const media = response.content?.["application/json"];
        if (media && !("$ref" in media)) media.example ??= responses[id];
      }
    }
  }
}
