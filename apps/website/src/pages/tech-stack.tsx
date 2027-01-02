import type { ReactNode } from "react";

import { BaseUiMark, ReactMark, TailwindMark, TypeScriptMark } from "../layout/credit-logos";
import { DocPage, Heading, Text } from "../layout/doc-page";
import { linkStyle, RichText } from "../layout/rich-text";
import type { TocItem } from "../layout/table-of-contents";
import { components, getPage } from "../lib/pages";
import { repositoryUrl } from "../lib/site";
import { baseVersions, buildTools, includedTools, type Tool, websiteTools } from "../lib/stack";

const page = getPage("tech-stack");

const toc: TocItem[] = [
  { title: "The base" },
  { title: "What you install" },
  { title: "How we build and test" },
  { title: "This website" },
  { title: "Where it started" },
];

const onBaseUi = components.filter(({ baseUi }) => baseUi).length;

const base: (Tool & { logo: ReactNode })[] = [
  {
    name: "React",
    href: "https://react.dev",
    version: baseVersions.react,
    logo: <ReactMark />,
    text: "Every component is a React component. Your app needs this version.",
  },
  {
    name: "TypeScript",
    href: "https://www.typescriptlang.org",
    version: baseVersions.typescript,
    logo: <TypeScriptMark />,
    text: "All the code is typed, so your editor knows every prop. Your app can use plain JavaScript.",
  },
  {
    name: "Base UI",
    href: "https://base-ui.com",
    version: baseVersions.baseUi,
    logo: <BaseUiMark />,
    text: `Gives ${onBaseUi} of the ${components.length} components their behavior, such as focus and keyboard keys.`,
  },
  {
    name: "Tailwind CSS",
    href: "https://tailwindcss.com",
    version: baseVersions.tailwind,
    logo: <TailwindMark />,
    text: "Styles the components. Your app can [do without it](/installation) and import one stylesheet.",
  },
];

export function TechStackPage() {
  return (
    <DocPage page={page} toc={toc}>
      <Heading>The base</Heading>
      <ul className="grid gap-4 sm:grid-cols-2">
        {base.map(({ logo, ...tool }) => (
          <li key={tool.name} className="rounded-xl border border-line p-5">
            <div className="mb-4 [&_svg]:h-8 [&_svg]:w-auto">{logo}</div>
            <ToolName {...tool} />
            <p className="mt-2 text-sm leading-relaxed text-pretty text-quiet">
              <RichText text={tool.text} />
            </p>
          </li>
        ))}
      </ul>

      <Heading>What you install</Heading>
      <Text>Base UI and these come along with brifl UI. There is nothing to set up for any of them.</Text>
      <ToolList tools={includedTools.filter(({ name }) => name !== "Base UI")} />

      <Heading>How we build and test</Heading>
      <Text>These stay in our repository. None of them end up in your app.</Text>
      <ToolList tools={buildTools} />

      <Heading>This website</Heading>
      <ToolList tools={websiteTools} />

      <Heading>Where it started</Heading>
      <Text>
        The first components began as{" "}
        <a href="https://ui.shadcn.com" className={linkStyle}>
          shadcn/ui
        </a>
        , and the theme still uses the same variable names. All our code is{" "}
        <a href={repositoryUrl} className={linkStyle}>
          on GitHub
        </a>{" "}
        under the MIT License.
      </Text>
    </DocPage>
  );
}

function ToolName({ name, href, version }: Tool) {
  return (
    <h3 className="flex flex-wrap items-baseline gap-x-2">
      <a href={href} className={`${linkStyle} font-medium`}>
        {name}
      </a>
      {version && (
        <span className="font-mono text-xs text-quiet">
          <span className="sr-only">version </span>
          {version}
        </span>
      )}
    </h3>
  );
}

function ToolList({ tools }: { tools: Tool[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line text-sm">
      {tools.map((tool) => (
        <li key={tool.name} className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[14rem_1fr]">
          <ToolName {...tool} />
          <p className="leading-relaxed text-pretty text-quiet">
            <RichText text={tool.text} />
          </p>
        </li>
      ))}
    </ul>
  );
}
