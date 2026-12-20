import { readFileSync } from "node:fs";
import type { StructuredData } from "fumadocs-core/mdx-plugins/remark-structure";
import type { MetaData, StaticSource } from "fumadocs-core/source";
import type { Document } from "fumadocs-openapi";
import { createOpenAPI, type OpenAPIPageData } from "fumadocs-openapi/server";
import { parse } from "yaml";
import type { Locale } from "./i18n";
import { addExamples } from "./openapi-examples";
import { lyraOperations, schemaTitles, zhText } from "./openapi-copy";

const products = [
  { id: "harness", baseDir: "(harness)/openapi" },
  { id: "lyra", baseDir: "lyra/(core-capabilities)/openapi" },
] as const;

type Product = (typeof products)[number]["id"];
type ReferenceData = {
  title: string;
  description?: string;
  structuredData: StructuredData;
} & (
  | { kind: "group" }
  | { kind: "schema"; name: string; document: Document }
);

function readDocument(product: Product, locale: Locale) {
  const translate = (text: string) => locale === "zh" ? zhText[text] ?? text : text;
  const yaml = readFileSync(`public/openapi/${product}.yaml`, "utf8");
  const document: Document = parse(yaml, (key, value: unknown) => {
    if ((key === "description" || key === "summary") && typeof value === "string") {
      return translate(value);
    }
    if (product === "lyra" && value && typeof value === "object" && "operationId" in value) {
      const copy = lyraOperations[String(value.operationId)];
      if (!copy) throw new Error(`Missing Lyra operation: ${value.operationId}`);
      return {
        ...value,
        tags: [copy.tag],
        summary: translate(copy.summary),
        description: translate(copy.description),
      };
    }
    return value;
  });
  const bearer = document.components?.securitySchemes?.bearerAuth;
  if (bearer && "bearerFormat" in bearer) delete bearer.bearerFormat;
  if (product === "lyra") {
    document.servers = [{ url: "https://lyra.example.com" }];
    const names = new Set(Object.values(lyraOperations).map(({ tag }) => tag));
    document.tags = Array.from(names, (name) => ({ name }));
  }
  document.tags = document.tags?.map((tag) => ({ ...tag, summary: tag.name && translate(tag.name) }));
  addExamples(document);
  return document;
}

async function openAPISources(locale: Locale) {
  const operation: StaticSource<{ pageData: OpenAPIPageData; metaData: MetaData }> = { files: [] };
  const reference: StaticSource<{ pageData: ReferenceData; metaData: MetaData }> = { files: [] };

  for (const { id, baseDir } of products) {
    const server = createOpenAPI({ input: { [id]: readDocument(id, locale) } });
    const { files } = await server.staticSource({ baseDir, groupBy: "tag", meta: true });
    const { bundled } = await server.getSchema(id);
    const schemas = Object.keys(bundled.components?.schemas ?? {});
    const schemaTitle = locale === "zh" ? "数据结构" : "Schemas";
    files.push({
      type: "meta",
      path: `${baseDir}/schemas/meta.json`,
      data: { title: schemaTitle, pages: schemas },
    });
    for (const file of files) {
      if (file.type === "page") {
        const item = file.data.getOpenAPIPageProps().operations?.[0];
        if (!item) throw new Error(`Missing OpenAPI operation: ${file.path}`);
        const operationId = bundled.paths?.[item.path]?.[item.method]?.operationId;
        file.data.structuredData.contents.push({
          heading: undefined,
          content: [item.method.toUpperCase(), item.path, operationId].join(" "),
        });
      } else {
        file.data.defaultOpen = false;
        if (file.path === `${baseDir}/meta.json`) {
          file.data.pages?.push("schemas");
        } else {
          const { title, description } = file.data;
          if (!title) throw new Error(`Missing OpenAPI group title: ${file.path}`);
          reference.files.push({
            type: "page",
            path: file.path.replace(/meta\.json$/, "index.mdx"),
            data: { kind: "group", title, description, structuredData: { headings: [], contents: [] } },
          });
        }
      }
    }
    operation.files.push(...files);
    for (const name of schemas) {
      const title = schemaTitles[name]?.[locale === "zh" ? 1 : 0] ?? name;
      reference.files.push({
        type: "page",
        path: `${baseDir}/schemas/${name}.mdx`,
        data: {
          kind: "schema",
          name,
          title,
          description: name,
          document: bundled,
          structuredData: { headings: [], contents: [{ heading: undefined, content: name }] },
        },
      });
    }
  }
  return { operation, reference };
}

export const [englishAPI, chineseAPI] = await Promise.all([
  openAPISources("en"),
  openAPISources("zh"),
]);
