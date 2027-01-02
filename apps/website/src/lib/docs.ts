// The documentation as Markdown files. Only the build uses this, so that visitors do not download it.
import { markdown as changelog } from "virtual:changelog";

import skill from "../../../../skills/build-ui-with-brifl/SKILL.md?raw";
// oxlint-disable-next-line import/default -- the snippet has no default export
import darkHtml from "../snippets/dark.html?example-code";
// oxlint-disable-next-line import/default -- the snippet has no default export
import darkScript from "../snippets/dark-script.js?example-code";
import darkTheme from "../snippets/dark.css?example-code";
// oxlint-disable-next-line import/default -- the snippet has no default export
import icons from "../snippets/icons.tsx?example-code";
// oxlint-disable-next-line import/default -- the snippet only has imports
import noTailwind from "../snippets/no-tailwind.tsx?example-code";
import scoped from "../snippets/scoped.tsx?example-code";
import setup from "../snippets/setup.css?example-code";
import theme from "../snippets/theme.css?example-code";
import usage from "../snippets/usage.tsx?example-code";
import { getIntroduction, getMarkdown, type LinkTo, replaceLinks, siteIndex } from "./markdown";
import { type ComponentPage, components, foundations, getPage, guides, home, type PlainPage } from "./pages";
import { downloads, isReleased, siteUrl } from "./site";
import { getColor, getShadow, palette, textStyles, themeGroups } from "./tokens";

const css = ({ source }: { source: string }) => `\`\`\`css\n${source}\n\`\`\``;
const tsx = ({ source }: { source: string }) => `\`\`\`tsx\n${source}\n\`\`\``;
const html = ({ source }: { source: string }) => `\`\`\`html\n${source}\n\`\`\``;
const js = ({ source }: { source: string }) => `\`\`\`js\n${source}\n\`\`\``;
/** A color in the light and the dark theme. */
const getBoth = (token: string) => [`\`${getColor(token)}\``, `\`${getColor(token, "dark")}\``];
const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => "---"), ...rows].map((row) => `| ${row.join(" | ")} |`).join("\n");

const releaseNote = isReleased ? [] : ["> brifl UI is not on npm yet. Installing it will work after the first release."];

/** The pages that are not about one component. Their text is close to the website's, which has more to look at. */
const guideBlocks: Record<string, string[]> = {
  installation: [
    ...releaseNote,
    "brifl UI needs React 19. Tailwind CSS 4 is optional.",
    "```sh\nnpm install @brifl/react @phosphor-icons/react\n```",
    "## With Tailwind CSS",
    "Import the theme after Tailwind, in the main stylesheet.",
    css(setup),
    "## Without Tailwind CSS",
    "Import the ready-made stylesheet once, where the app starts. It only has the classes that brifl UI uses itself, so Tailwind classes in your own code do nothing.",
    tsx(noTailwind),
    "## Use a component",
    tsx(usage),
  ],
  theming: [
    "Components take their colors from CSS variables. The names match shadcn/ui. They have a light and a dark theme.",
    "## Change the theme",
    "Set the variables after the import. You only need the ones you want to change.",
    css(theme),
    "## Dark theme",
    "Add the class `dark` to the `html` element, and every component turns dark. Without the class, the theme stays light. Put it on `html` and not further down, because menus and dialogs open at the end of the page.",
    html(darkHtml),
    "To follow the setting of the device, run this script in the head, before the page shows.",
    js(darkScript),
    "Variables you set on `:root` count in both themes, so give your own colors a dark value too. With Tailwind CSS, the first line lets `dark:` in your own code follow the same class. The components do not need it.",
    css(darkTheme),
    "## Theme one area",
    "Set the variables on any element, and the components inside it follow.",
    tsx(scoped),
    "## Variables",
    "Each one is also a Tailwind color, such as `bg-primary`.",
    ...themeGroups.flatMap(({ title, tokens }) => [
      `### ${title}`,
      table(
        ["Variable", "Light", "Dark", "Use"],
        tokens.map(([name, use]) => [`\`--${name}\``, ...getBoth(name), use]),
      ),
    ]),
  ],
  changelog: [changelog],
  color: palette.flatMap(({ title, description, colors }) => [
    `## ${title}`,
    description,
    table(
      ["Name", "Tailwind color", "Light", "Dark"],
      colors.map(([token, name]) => [name, `\`${token.replace(/^color-/, "")}\``, ...getBoth(token)]),
    ),
  ]),
  typography: [
    "The typeface is Readex Pro. Import `@brifl/react/font.css` to load it, and use `font-brifl` for your own text.",
    table(
      ["Style", "Tailwind class", "Size / line height", "Weight"],
      textStyles.map(({ name, className, size, line, weight }) => [
        name,
        `\`${className}\``,
        `${size} / ${line} px`,
        `${weight}`,
      ]),
    ),
  ],
  icons: [
    "Icons come from `@phosphor-icons/react`, and their names end in `Icon`. They are as large as the text around them, and brifl UI components set the size of the icons inside them. In React Server Components, import from `@phosphor-icons/react/ssr`.",
    tsx(icons),
    "The weights are `thin`, `light`, `regular`, `bold`, `fill` and `duotone`. Search all icons at https://phosphoricons.com.",
  ],
};

/** Pages for people, which have no Markdown version. */
const peoplePages = ["ai", "tech-stack"];
const guidePages = [...guides, ...foundations].filter(({ slug }) => !peoplePages.includes(slug));

/** Without what only works on the website, such as "Select a color to copy it." */
const getSummary = ({ description }: PlainPage) => description.replace(/ Select an? [^.]*\.$/, "");

function getGuide(page: PlainPage, index: string | null) {
  const { slug, title } = page;
  const blocks = guideBlocks[slug];
  if (!blocks) throw new Error(`The page ${slug} needs a Markdown version in src/lib/docs.ts`);
  const introduction = index ? [getIntroduction("This guide is part", index)] : [];
  return `${[`# ${title}`, getSummary(page), ...introduction, ...blocks].join("\n\n")}\n`;
}

/** The rules of the skill, which are the same for assistants that only read the documentation. */
function getRules() {
  const rules = /^## Rules\n[^]*?(?=^## )/m.exec(skill)?.[0];
  if (!rules) throw new Error("The skill has no Rules section");
  return rules.trim();
}

function getIndex(linkTo: LinkTo) {
  const link = (page: PlainPage) => `- [${page.title}](${linkTo(page.slug, "")}): ${getSummary(page)}`;
  const getExports = ({ parts }: ComponentPage) =>
    parts.map((part) => `\`${typeof part === "string" ? part : part.name}\``).join(", ");
  return [
    "# brifl UI",
    `> ${getPage(home.slug).description}`,
    ...releaseNote,
    "Read a component's page before you use it. It has examples, props and what to do for accessibility.",
    getRules(),
    "## Guides",
    guidePages.map(link).join("\n"),
    "## Components",
    components.map((page) => `${link(page)} Exports ${getExports(page)}.`).join("\n"),
  ].join("\n\n");
}

/** With an `index`, each page starts with an introduction to brifl UI, because people share pages on their own. */
const getPages = (linkTo: LinkTo, index: string | null) => [
  ...guidePages.map((page) => [`${page.slug}.md`, replaceLinks(getGuide(page, index), linkTo)] as const),
  ...components.map((page) => [`${page.slug}.md`, getMarkdown(page, linkTo, index)] as const),
];

/** The look of brifl UI without the React package, for designers who want a mockup from an assistant. */
function getDesignGuide(linkTo: LinkTo) {
  const blocks = [
    "# brifl UI design guide",
    `brifl UI is an open-source design system with ${components.length} accessible components. This guide says how it looks, and when to use each component. Use it to make mockups and prototypes in the brifl UI style, in HTML and CSS or in a design tool.`,
    "Do not import `@brifl/react` in a mockup, unless the project already has it. Draw the components with the values below. For production code, read the React documentation at " +
      `${siteUrl}/llms.txt.`,
    "## Principles",
    [
      "- Pages are calm, and white in the light theme. Blue marks the main action and what is selected. Use one main button per view.",
      "- Use the status colors only for a status, with an icon or text that says the same.",
      "- Text needs a contrast of at least 4.5:1. For text in a status color, use the `-strong` shade.",
      "- Every field has a visible label above it. A placeholder is not a label.",
      "- There is a light and a dark theme, and the tables below have the colors of both. Use the light one unless asked. Where this guide says white for a surface, the dark theme uses `card` for cards, `popover` for menus and dialogs, and `background` for fields and the open tab.",
      "- Icons are from Phosphor (https://phosphoricons.com), in the regular weight. They are 20 px in buttons and fields, and 16 px in small buttons.",
    ].join("\n"),
    "## Theme colors",
    ...themeGroups.flatMap(({ title, tokens }) => [
      `### ${title}`,
      table(
        ["Name", "Light", "Dark", "Use"],
        tokens.map(([name, use]) => [name, ...getBoth(name), use]),
      ),
    ]),
    "## Palette",
    "For tags, avatars, illustrations and charts. Use the theme colors for everything else.",
    ...palette
      .filter(({ title }) => title !== "Readable shades")
      .flatMap(({ title, description, colors }) => [
        `### ${title}`,
        description,
        table(
          ["Name", "Light", "Dark"],
          colors.map(([token, name]) => [name, ...getBoth(token)]),
        ),
      ]),
    "## Typography",
    "The typeface is Readex Pro, which is free on Google Fonts. Labels and buttons are 14 px with weight 500.",
    table(
      ["Style", "Size / line height", "Weight"],
      textStyles.map(({ name, size, line, weight }) => [name, `${size} / ${line} px`, `${weight}`]),
    ),
    "## Shapes and sizes",
    table(
      ["Part", "Look"],
      [
        ["Button", "40 px high, 16 px padding at the sides, 8 px corners. Large is 48 px high, small is 32 px."],
        ["Text field and select", "40 px high, 12 px padding at the sides, 8 px corners, 1 px `input` outline"],
        ["Focus", "2 px `ring` outline, 2 px away from the control"],
        ["Checkbox", "20 px, 5 px corners"],
        ["Switch", "40 × 24 px, fully round, with a white 20 px handle"],
        ["Tag", "24 px high, 8 px padding at the sides, 6 px corners, 12 px text with weight 500"],
        ["Tabs", "A `muted` bar with 8 px corners and 4 px padding. Tabs are 32 px high, and the open one is white."],
        ["Card", "White, 12 px corners, 1 px `border` outline, raised shadow"],
        ["Menu and popover", "White, 12 px corners, 1 px `border` outline, soft shadow. Rows are 36 px high."],
        ["Combobox", "Like a text field, with an arrow at the end. Each of several choices is a gray tag in the field."],
        ["Navigation menu", "Links are 40 px high with 8 px corners, `muted` on hover. The open panel looks like a menu."],
        ["Preview card", "Like a menu, 288 px wide with 16 px padding"],
        ["Dialog", "Up to 480 px wide, 12 px corners, dialog shadow, on a page dimmed with `overlay`"],
        ["Alert dialog", "Like a dialog, with an orange or red icon before the title. The safe button comes first."],
        ["Toast", "360 px wide, 12 px corners, 1 px `border` outline, dialog shadow, 24 px from the bottom right corner. The icon has the status color."],
        ["Toggle", "Like a button. Pressed, it is `accent-strong` with `accent-foreground` text."],
        ["Toggle group, toolbar and menubar", "A 40 px high box with 8 px corners and a 1 px outline. The buttons in it are 32 px high with 6 px corners."],
        ["Meter", "An 8 px high bar on `border`, fully round, with the label and the value above it."],
        ["Verification code", "One 40 × 48 px box for each character, with 8 px between them"],
        ["Accordion", "Titles are 48 px high with weight 500 and an arrow at the end, and a `border` line below each part."],
        ["Message", "A person’s message is a bubble on `accent-strong` with 12 px corners, on the right, up to 85% wide. A reply has no bubble and uses the full width."],
        ["Prompt input", "White, 12 px corners, 1 px `input` outline, raised shadow. The buttons are 32 px high, below the text."],
        ["Approval", "White, 12 px corners, 1 px `primary` outline, or `destructive-strong` for a risky step, soft shadow"],
        ["List item", "A card with 12 px padding, a 36 px square with 8 px corners for the icon, and 12 px between rows. The selected one has a `primary` outline on `accent`."],
        ["Pricing card", "A card with 24 px padding. The price is centered, 48 px with weight 300, above a button as wide as the card."],
        ["Template card", "A card with 16 px padding. A 40 px square with the icon is next to the name, and small buttons are at the bottom."],
        ["Create dialog", "800 × 640 px. The categories are on the left, 160 px wide, and the templates on the right, in two columns."],
        ["Table", "The header is 40 px high, on `muted`. Rows are 56 px high, with a `border` line between them."],
      ],
    ),
    table(
      ["Shadow", "CSS, in the light theme"],
      ["raised", "soft", "dialog"].map((name) => [name, `\`${getShadow(name)}\``]),
    ),
    "## Components",
    ...components.flatMap(({ title, description, guidelines }) => [
      `### ${title}`,
      description,
      guidelines.map((text) => `- ${text}`).join("\n"),
    ]),
  ];
  return `${replaceLinks(blocks.join("\n\n"), linkTo)}\n`;
}

/** For the website: an index, every page, and files with everything in one. */
export function getSiteFiles(): Record<string, string> {
  const linkTo: LinkTo = (slug, hash) => `${siteUrl}/${slug}.md${hash}`;
  const full = [
    `- [Everything in one file](${siteUrl}/llms-full.txt)`,
    `- [Design guide](${siteUrl}/${downloads.design}): The look of brifl UI, for mockups without the React package.`,
  ].join("\n");
  const everything = [`${getIndex(linkTo)}\n`, ...getPages(linkTo, null).map(([, text]) => text)].join("\n---\n\n");
  return {
    [downloads.everything]: everything,
    [downloads.design]: getDesignGuide(linkTo),
    [downloads.skill]: skill,
    "llms.txt": `${getIndex(linkTo)}\n\n## Optional\n\n${full}\n`,
    "llms-full.txt": everything,
    ...Object.fromEntries(getPages(linkTo, siteIndex)),
  };
}

/** For the npm package, so that assistants read the documentation of the installed version. */
export function getPackageFiles(): Record<string, string> {
  const linkTo: LinkTo = (slug, hash) => `./${slug}.md${hash}`;
  return { "README.md": `${getIndex(linkTo)}\n`, ...Object.fromEntries(getPages(linkTo, "./README.md")) };
}
