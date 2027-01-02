// What brifl UI is made with. The versions come from the package.json files, so they cannot get old here.
import * as library from "@brifl/react/package.json";

import * as workspace from "../../../../package.json";
import * as website from "../../package.json";

export interface Tool {
  name: string;
  href: string;
  /** What it does for brifl UI. Can have `names` between backticks and [links](/button) to other pages. */
  text: string;
  version?: string;
}

/** From `^1.10.0` to `1.10`. */
const shorten = (range: string) => /\d+(\.\d+)?/.exec(range)![0];

/** Everything that installs together with brifl UI. A new dependency needs a line here, or the type check stops. */
const included: Record<keyof typeof library.dependencies, Omit<Tool, "version">> = {
  "@base-ui/react": {
    name: "Base UI",
    href: "https://base-ui.com",
    text: "The behavior of most components: focus, keyboard keys, positions and what screen readers hear.",
  },
  "@phosphor-icons/react": {
    name: "Phosphor Icons",
    href: "https://phosphoricons.com",
    text: "Every icon inside the components, and the ones in the [icon search](/icons).",
  },
  "@tanstack/react-table": {
    name: "TanStack Table",
    href: "https://tanstack.com/table",
    text: "Sorting, selecting and paging in the [Table](/table).",
  },
  "react-day-picker": {
    name: "React DayPicker",
    href: "https://daypicker.dev",
    text: "The calendar in the [Date Picker](/date-picker), with its dates in other languages.",
  },
  "class-variance-authority": {
    name: "Class Variance Authority",
    href: "https://cva.style",
    text: "Turns props such as `variant` and `size` into the right classes.",
  },
  cn: {
    name: "cn",
    href: "https://www.npmjs.com/package/cn",
    text: "Merges your `className` with ours, so that yours wins.",
  },
  "@fontsource-variable/readex-pro": {
    name: "Readex Pro",
    href: "https://fontsource.org/fonts/readex-pro",
    text: "The [typeface](/typography), served from your own app. Loading it is optional.",
  },
};

/** Packages whose version says nothing about the tool, such as the one that delivers a font. */
const unversioned = ["@fontsource-variable/readex-pro"];

export const includedTools: Tool[] = Object.entries(included).map(([name, tool]) => ({
  ...tool,
  version: unversioned.includes(name)
    ? undefined
    : shorten(library.dependencies[name as keyof typeof library.dependencies]),
}));

/** The four that everything else stands on. */
export const baseVersions = {
  react: shorten(library.peerDependencies.react),
  typescript: shorten(library.devDependencies.typescript),
  baseUi: shorten(library.dependencies["@base-ui/react"]),
  tailwind: shorten(library.devDependencies.tailwindcss),
};

export const buildTools: Tool[] = [
  {
    name: "Storybook",
    href: "https://storybook.js.org",
    version: shorten(library.devDependencies.storybook),
    text: "Where we build each component. Every variant and state has a story.",
  },
  {
    name: "Vitest",
    href: "https://vitest.dev",
    version: shorten(library.devDependencies.vitest),
    text: "Runs every story as a test, in the light and the dark theme.",
  },
  {
    name: "Playwright",
    href: "https://playwright.dev",
    version: shorten(library.devDependencies.playwright),
    text: "Opens a real browser for those tests.",
  },
  {
    name: "axe",
    href: "https://github.com/dequelabs/axe-core",
    text: "Checks the accessibility of every story. One problem fails the whole run.",
  },
  {
    name: "tsdown",
    href: "https://tsdown.dev",
    version: shorten(library.devDependencies.tsdown),
    text: "Builds the package as one file per component, so your app can leave out what it does not use.",
  },
  {
    name: "Oxlint",
    href: "https://oxc.rs",
    version: shorten(workspace.devDependencies.oxlint),
    text: "Checks the code style.",
  },
  {
    name: "publint",
    href: "https://publint.dev",
    version: shorten(workspace.devDependencies.publint),
    text: "Checks that the package installs well, together with Are the Types Wrong?",
  },
  {
    name: "Changesets",
    href: "https://changesets.dev",
    version: shorten(workspace.devDependencies["@changesets/cli"]),
    text: "Picks the next version number and writes the changelog.",
  },
  {
    name: "pnpm",
    href: "https://pnpm.io",
    version: shorten(workspace.packageManager),
    text: "Keeps the package and this website in one repository.",
  },
];

export const websiteTools: Tool[] = [
  {
    name: "Vite",
    href: "https://vite.dev",
    version: shorten(website.devDependencies.vite),
    text: "Builds the website. Every page is ready as HTML before any JavaScript loads.",
  },
  {
    name: "React Router",
    href: "https://reactrouter.com",
    version: shorten(website.dependencies["react-router"]),
    text: "Moves between the pages.",
  },
  {
    name: "Shiki",
    href: "https://shiki.style",
    version: shorten(website.devDependencies.shiki),
    text: "Colors the code examples while the website builds.",
  },
  {
    name: "react-docgen",
    href: "https://react-docgen.dev",
    version: shorten(website.devDependencies["react-docgen"]),
    text: "Reads the props from the source, so the tables match the code.",
  },
  {
    name: "APCA",
    href: "https://git.apcacontrast.com",
    text: "Measures how readable text is, on the [Color](/color) page and in the Accessibility tabs.",
  },
  {
    name: "GSAP",
    href: "https://gsap.com",
    version: shorten(website.dependencies.gsap),
    text: "The scroll effects on the home page. It is not in the package.",
  },
  {
    name: "Geist",
    href: "https://vercel.com/font",
    text: "The typeface of this website. The components use Readex Pro.",
  },
  {
    name: "Vercel",
    href: "https://vercel.com",
    text: "Checks each pull request and hosts the website.",
  },
];
