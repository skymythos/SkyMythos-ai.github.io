import { getLayoutTabs } from "fumadocs-ui/layouts/shared";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { DocumentationProvider } from "@/components/docs/provider";
import { SiteHeader } from "@/components/sites/fusion/site-shell";
import { getDocsSource } from "@/lib/docs-source";
import { localizeHref, type Locale } from "@/lib/i18n";
import { OpenAPISidebar } from "./openapi-sidebar";
import { Method } from "./openapi-index";
import { SidebarFocusDismiss } from "@/components/docs/sidebar-focus-dismiss";
import type { Translations } from "fumadocs-ui/i18n";
import type { Translations as APITranslations } from "fumadocs-openapi/i18n";
import type * as PageTree from "fumadocs-core/page-tree";

const harnessEditions: Partial<Record<string, "enterprise" | "mixed">> = {
  "/docs/knowledge-sync": "enterprise",
  "/docs/practice-lark-knowledge": "enterprise",
  "/docs/private-deployment": "enterprise",
  "/docs/results": "mixed",
  "/docs/employees": "mixed",
  "/docs/autopilot": "mixed",
  "/docs/managed-sessions": "mixed",
  "/docs/automations": "mixed",
  "/docs/knowledge": "mixed",
  "/docs/dev-environments": "mixed",
  "/docs/security-sandbox": "mixed",
  "/docs/observability": "mixed",
  "/docs/openapi-keys": "mixed",
  "/docs/openapi": "mixed",
  "/docs/administration": "mixed",
  "/docs/roles-permissions": "mixed",
  "/docs/im-integration": "mixed",
  "/docs/im-integration/feishu": "mixed",
  "/docs/im-integration/lark": "mixed",
  "/docs/im-integration/slack": "mixed",
  "/docs/practice-managed-agents-im": "mixed",
  "/docs/practice-managed-agents-openapi": "mixed",
  "/docs/playbooks": "mixed",
  "/docs/architecture": "mixed",
  "/docs/domain-model": "mixed",
  "/docs/licensing-and-support": "mixed",
};

function sidebarTree(tree: PageTree.Root, locale: Locale): PageTree.Root {
  const source = getDocsSource(locale);
  const labels = locale === "zh"
    ? { enterprise: "企业版", mixed: "含企业版" }
    : { enterprise: "EE only", mixed: "Includes EE" };
  const hints = locale === "zh"
    ? { enterprise: "主要操作需要企业版", mixed: "部分功能需要企业版，详见正文标记" }
    : {
        enterprise: "The main workflow requires Enterprise Edition",
        mixed: "Some features require Enterprise Edition. See labels in the guide.",
      };

  function decorate(node: PageTree.Node): PageTree.Node {
    if (node.type === "separator") return node;
    if (node.type === "folder") {
      const children = node.children.map(decorate);
      if (node.index?.url.endsWith("/openapi")) {
        return { ...node, root: "openapi", name: decorate(node.index).name, children };
      }
      return { ...node, children };
    }
    const page = source.getNodePage(node);
    if (page?.type === "operation") {
      const method = page.data.getOpenAPIPageProps().operations?.[0]?.method;
      if (method) {
        return { ...node, name: <><Method method={method} />{" "}{node.name}</> };
      }
    }
    const edition = harnessEditions[localizeHref(node.url, "en")];
    if (!edition) return node;
    return {
      ...node,
      name: (
        <>
          {node.name}
          <span className="docsEditionTag" data-edition={edition} title={hints[edition]}>
            {labels[edition]}
          </span>
        </>
      ),
    };
  }

  return { ...tree, children: tree.children.map(decorate) };
}

const translations: Partial<Translations & APITranslations> = {
  "Authorization(operation page)": "鉴权",
  "Security scheme(operation page)": "鉴权方式",
  "Header Parameters(operation page)": "请求头",
  "Path Parameters(operation page)": "路径参数",
  "Query Parameters(operation page)": "查询参数",
  "Cookie Parameters(operation page)": "Cookie 参数",
  "Request Body(operation page)": "请求体",
  "Response Body(operation page)": "响应体",
  "Example Request(operation page)": "请求示例",
  "Example Response(operation page)": "响应示例",
  "Example request(operation page)": "请求示例",
  "Example(operation page)": "示例",
  "Code language(operation page)": "示例语言",
  "Media type(operation page)": "媒体类型",
  "Response status(operation page)": "响应状态码",
  "Schema(operation page)": "数据结构",
  "Default(operation page)": "默认",
  "Empty(operation page)": "无内容",
  "Properties(schema UI)": "字段",
  "Filter Properties(schema UI)": "筛选字段",
  "No property matching(schema UI)": "没有匹配的字段",
  "Copy Link(schema UI)(aria-label)": "复制字段链接",
  "Copied Link(schema UI)(aria-label)": "已复制字段链接",
  "Show Path(schema UI)(aria-label)": "显示字段路径",
  "Format(schema UI)": "格式",
  "Items(schema UI)": "元素",
  "Length(schema UI)": "长度",
  "Range(schema UI)": "范围",
  "Example(schema UI)": "示例",
  "Value in(schema UI)": "可选值",
  "Default(schema UI)": "默认值",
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
  const tree = sidebarTree(getDocsSource(locale).pageTree, locale);
  const href = (path: string) => localizeHref(path, locale);
  return (
    <DocumentationProvider translations={zh ? translations : {}}>
      <div className="fusionDocs">
        <div className="docsHeaderHost">
          <SiteHeader />
        </div>
        <DocsLayout
          tree={tree}
          tabs={getLayoutTabs(tree).filter((tab) => tab.$folder?.root !== "openapi")}
          nav={{ title: zh ? "产品文档" : "Documentation", url: href("/docs") }}
          tabMode="top"
          themeSwitch={{ enabled: false }}
          sidebar={{
            collapsible: false,
            banner: <OpenAPISidebar key="openapi" />,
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
