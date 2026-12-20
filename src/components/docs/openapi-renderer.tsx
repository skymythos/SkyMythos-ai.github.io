"use client";

import { createContext, use } from "react";
import { useComponents, useOpenAPI, type Document } from "fumadocs-openapi";
import { createOpenAPIPage } from "fumadocs-openapi/ui";

const SchemaName = createContext("");

function Schema() {
  const name = use(SchemaName);
  const { doc } = useOpenAPI();
  const { SchemaUI, Markdown, CodeBlock } = useComponents();
  const root = doc.resolve(doc.dereferenced.components?.schemas?.[name]);
  if (root === undefined) throw new Error(`Unknown OpenAPI schema: ${name}`);
  return (
    <SchemaUI
      root={root}
      client={{ name, as: "body", rootId: "schema" }}
      renderMarkdown={(md) => <Markdown md={md} />}
      renderCodeblock={(props) => <CodeBlock {...props} />}
      showExample
    />
  );
}

export const OperationPage = createOpenAPIPage({
  playground: {
    enabled: false,
    authProviders: [
      {
        on: "bearerAuth",
        onRequest(data) {
          data.header.Authorization = "Bearer <HARNESS_KEY>";
        },
      },
      {
        on: "platformIntegration",
        onRequest(data) {
          data.header["X-Platform-Authorization"] = "<LYRA_INTEGRATION_TOKEN>";
        },
      },
    ],
  },
  showResponseSchema: true,
});

const SchemaPage = createOpenAPIPage({
  content: { renderPageLayout: () => <Schema /> },
});

export function OpenAPISchema({ name, document }: { name: string; document: Document }) {
  return (
    <SchemaName value={name}>
      <SchemaPage payload={{ bundled: document }} />
    </SchemaName>
  );
}
