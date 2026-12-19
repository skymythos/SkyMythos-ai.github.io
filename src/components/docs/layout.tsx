import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { DocumentationProvider } from "@/components/docs/provider";
import { SiteHeader } from "@/components/sites/fusion/site-shell";
import { getDocsSource } from "@/lib/docs-source";
import { localizeHref, type Locale } from "@/lib/i18n";
import { SidebarFocusDismiss } from "@/components/docs/sidebar-focus-dismiss";
import type { Translations } from "fumadocs-ui/i18n";

const translations: Partial<Translations> = {
  "Search(search trigger)": "搜索文档",
  "Open Search(search trigger)(aria-label)": "搜索文档",
  "Search(search dialog)": "搜索文档…",
  "Close Search(search dialog)(aria-label)": "关闭搜索",
  "No results found(search dialog)": "未找到相关内容",
  "Search failed(search dialog)": "搜索暂时不可用，请重试",
  "On this page(table of contents)": "本文目录",
  "Table of Contents(inline table of contents)": "本文目录",
  "No Headings(table of contents)": "暂无章节",
  "Next Page(pagination)": "下一篇",
  "Previous Page(pagination)": "上一篇",
  "Copy Text(code block)(aria-label)": "复制代码",
  "Copied Text(code block)(aria-label)": "代码已复制",
  "Copy Anchor Link(heading anchor)(aria-label)": "复制章节链接",
  "Copied Anchor Link(heading anchor)(aria-label)": "章节链接已复制",
  "Toggle Menu(mobile menu)(aria-label)": "打开导航",
  "Open Sidebar(sidebar)(aria-label)": "打开文档导航",
  "Close Sidebar(sidebar)(aria-label)": "关闭文档导航",
  "Close Sidebar(aria-label)": "关闭文档导航",
  "Collapse Sidebar(sidebar)(aria-label)": "收起文档导航",
  "Hide Sidebar(sidebar)": "隐藏文档导航",
  "Show Sidebar(sidebar)": "显示文档导航",
  "Skip to Content(skip link)": "跳到正文",
  "Toggle Theme(theme switcher)(aria-label)": "切换明暗主题",
  "Light(theme switcher)(aria-label)": "浅色",
  "Dark(theme switcher)(aria-label)": "深色",
  "System(theme switcher)(aria-label)": "跟随系统",
};

export function LocalizedDocumentationLayout({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const zh = locale === "zh";
  const href = (path: string) => localizeHref(path, locale);
  return (
    <DocumentationProvider translations={zh ? translations : {}}>
      <div className="fusionDocs">
        <div className="docsHeaderHost">
          <SiteHeader />
        </div>
        <DocsLayout
          tree={getDocsSource(locale).pageTree}
          nav={{ title: zh ? "产品文档" : "Documentation", url: href("/docs") }}
          tabMode="top"
          themeSwitch={{ enabled: false }}
          sidebar={{
            collapsible: false,
            footer: <SidebarFocusDismiss key="focus-dismiss" />,
          }}
          links={[]}
        >
          {children}
        </DocsLayout>
      </div>
    </DocumentationProvider>
  );
}
