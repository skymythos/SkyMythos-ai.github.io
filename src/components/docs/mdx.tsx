import defaultMdxComponents from "fumadocs-ui/mdx";
import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { Callout } from "fumadocs-ui/components/callout";
import { Card, Cards } from "fumadocs-ui/components/card";
import { Step, Steps } from "fumadocs-ui/components/steps";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import type { ComponentProps } from "react";
import Link from "next/link";
import { SolirDownloadButton, SolirDownloadDialog } from "@/components/sites/fusion/solir-download";
import type { MDXComponents } from "mdx/types";
import { localizeHref, type Locale } from "@/lib/i18n";
import {
  DocScreenshot,
  ProductScreenshot,
  type DocScreenshotProps,
} from "./doc-screenshot";
import {
  DomainModelDiagram,
  EngineeringFlowDiagram,
  HarnessClosedLoopDiagram,
  IMIntegrationDiagram,
  KnowledgeLifecycleDiagram,
  LyraGatewayArchitectureDiagram,
  LyraOrchestrationFlowDiagram,
  SolirArchitectureDiagram,
  SolirSandboxApprovalDiagram,
  SystemArchitectureDiagram,
} from "./diagrams";

export function getMDXComponents(
  locale: Locale = "en",
  components?: MDXComponents,
) {
  const enterpriseLabel = locale === "zh" ? "企业版专属，查看版本对比" : "Enterprise only, compare editions";
  return {
    ...defaultMdxComponents,
    Accordion,
    Accordions,
    Callout,
    Card,
    Cards,
    Step,
    Steps,
    Tab,
    Tabs,
    Enterprise: () => (
      <Link
        className="docsEnterprise"
        href={localizeHref("/pricing#comparison", locale)}
        aria-label={enterpriseLabel}
        title={enterpriseLabel}
      >
        {locale === "zh" ? "企业版" : "Enterprise"}
      </Link>
    ),
    SolirDownload: () => (
      <div className="not-prose">
        <SolirDownloadButton locale={locale} />
        <SolirDownloadDialog locale={locale} />
      </div>
    ),
    ProductScreenshot: (props: Omit<ComponentProps<typeof ProductScreenshot>, "locale">) => (
      <ProductScreenshot locale={locale} {...props} />
    ),
    DocScreenshot: (props: Omit<DocScreenshotProps, "locale">) => (
      <DocScreenshot locale={locale} {...props} />
    ),
    HarnessClosedLoopDiagram: () => <HarnessClosedLoopDiagram locale={locale} />,
    DomainModelDiagram: () => <DomainModelDiagram locale={locale} />,
    SystemArchitectureDiagram: () => (
      <SystemArchitectureDiagram locale={locale} />
    ),
    KnowledgeLifecycleDiagram: () => (
      <KnowledgeLifecycleDiagram locale={locale} />
    ),
    EngineeringFlowDiagram: () => <EngineeringFlowDiagram locale={locale} />,
    IMIntegrationDiagram: () => <IMIntegrationDiagram locale={locale} />,
    SolirArchitectureDiagram: () => <SolirArchitectureDiagram locale={locale} />,
    SolirSandboxApprovalDiagram: () => (
      <SolirSandboxApprovalDiagram locale={locale} />
    ),
    LyraGatewayArchitectureDiagram: () => (
      <LyraGatewayArchitectureDiagram locale={locale} />
    ),
    LyraOrchestrationFlowDiagram: () => (
      <LyraOrchestrationFlowDiagram locale={locale} />
    ),
    ...components,
  } satisfies MDXComponents;
}

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
