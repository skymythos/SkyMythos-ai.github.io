"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useTreePath } from "fumadocs-ui/contexts/tree";
import { useLocale } from "@/components/locale-provider";

export function OpenAPISidebar() {
  const root = useTreePath().find((item) => item.type === "folder" && item.root === "openapi");
  const pathname = usePathname();
  const locale = useLocale();
  if (root?.type !== "folder" || !root.index) return null;

  const { url } = root.index;
  const home = url.slice(0, -"/openapi".length);
  const product = home.endsWith("/lyra") ? "Lyra" : "Harness";
  const active = pathname.replace(/\/$/, "") === url;

  return (
    <div className="docsApiNav">
      <Link href={home}>
        <ArrowLeft size={14} aria-hidden="true" />
        {locale === "zh" ? `返回 ${product} 使用指南` : `Back to ${product} guides`}
      </Link>
      <Link href={url} data-active={active} aria-current={active ? "page" : undefined}>
        {root.name}
      </Link>
    </div>
  );
}
