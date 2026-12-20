import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getDocsSource } from "@/lib/docs-source";
import type { Locale } from "@/lib/i18n";

export function Method({ method }: { method: string }) {
  return <span className="docsMethod" data-method={method}>{method.toUpperCase()}</span>;
}

export function OpenAPIIndex({ locale, url }: { locale: Locale; url: string }) {
  const pages = getDocsSource(locale).getPages();
  const entries = pages.filter((page) => page.url.slice(0, page.url.lastIndexOf("/")) === url);
  return (
    <ul className="docsApiList not-prose">
      {entries.map((entry) => {
        const operation = entry.type === "operation" && entry.data.getOpenAPIPageProps().operations?.[0];
        const schema = entry.type === "reference" && entry.data.kind === "schema" && entry.data.name;
        const count = pages.filter((p) => p.url.startsWith(`${entry.url}/`)).length;
        return (
          <li key={entry.url}>
            <Link href={entry.url}>
              {operation && <Method method={operation.method} />}
              <span>
                {entry.data.title}
                {(schema || operation) && <code>{schema || (operation && operation.path)}</code>}
              </span>
              {count > 0 && <span className="docsApiCount">{count}</span>}
              <ChevronRight size={15} aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
