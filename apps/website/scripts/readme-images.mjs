// Makes the pictures in the README, in `.github/readme/`, for the light and the dark theme of GitHub.
// Run it after `pnpm build:website`, when something in them looks different: `pnpm --filter website build:readme`.
// The README also uses pictures from `public/og/`, which `build:images` makes.
import { mkdir } from "node:fs/promises";

import { chromium } from "playwright";
import { preview } from "vite";

const root = new URL("../", import.meta.url);
const output = new URL("../../.github/readme/", root);

const server = await preview({ root: root.pathname, preview: { port: 0 }, logLevel: "warn" });
const origin = server.resolvedUrls.local[0].replace(/\/$/, "");
const executablePath = process.env.CHROME_PATH;
const browser = await chromium.launch(executablePath ? { executablePath } : {});

/** Examples next to their code, and what to do before the picture. */
const examples = {
  form: { path: "form/validation", act: (page) => page.locator("main button").click() },
  table: { path: "table/demo", act: (page) => page.getByRole("checkbox").nth(1).click() },
  dialog: { path: "dialog/demo", act: openDialog, height: 300 },
  approval: { path: "approval/demo" },
};

/** Opens the dialog on the plain panel, without the button and the dimmed page behind it. */
async function openDialog(page) {
  await page.locator("main button").click();
  await page.locator("[role=dialog]").waitFor();
  await page.addStyleTag({
    content: "main.canvas { min-height: 100vh } main.canvas > *, [data-slot=dialog-backdrop] { visibility: hidden }",
  });
}

/** The main color of each card, in the light and the dark theme. The first is the one in the README's code. */
const accents = [
  ["#0f766e", "#0f7f76"],
  ["#5f27cd", "#8055e6"],
  ["#b4235a", "#cf3a72"],
];

/** Opens a page in one theme, without counting it as a visit in Google Analytics. */
async function open(path, theme, viewport, deviceScaleFactor = 2) {
  const page = await browser.newPage({ viewport, deviceScaleFactor, reducedMotion: "reduce" });
  page.setDefaultTimeout(5000);
  await page.route(/googletagmanager/, (route) => route.abort());
  await page.goto(`${origin}${path}`);
  await page.evaluate((dark) => document.documentElement.classList.toggle("dark", dark), theme === "dark");
  // A panel with round corners, and nothing behind it.
  await page.addStyleTag({
    content: `html, body { background: transparent !important }
      main.canvas { min-height: 0; padding: 40px; border: 1px solid var(--border); border-radius: 16px; background: var(--background) !important }
      * { caret-color: transparent !important }`,
  });
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function save(page, element, name, theme) {
  await page.waitForTimeout(400);
  await element.screenshot({ path: new URL(`${name}-${theme}.png`, output).pathname, omitBackground: true });
  await page.close();
}

async function makeExample(name, theme) {
  const { path, act, height = 900 } = examples[name];
  const page = await open(`/preview/${path}/`, theme, { width: 800, height });
  await act?.(page);
  // Without the focus outline of what was clicked.
  await page.evaluate(() => document.activeElement?.blur());
  await page.mouse.move(0, 0);
  await save(page, page.locator("main"), name, theme);
}

/** One tile of the home page, in three colors. */
async function makeThemes(theme) {
  const page = await open("/", theme, { width: 1440, height: 1200 });
  await page.evaluate(
    ({ colors, dark }) => {
      const card = [...document.querySelectorAll("[data-scroll=tile]")]
        .find((tile) => tile.querySelector("h3")?.textContent === "Launch dates")
        .firstElementChild;
      const mix = (amount, other) => `color-mix(in oklab, var(--primary) ${amount}%, ${other})`;
      const row = document.createElement("div");
      row.id = "themes";
      row.className = "font-brifl text-foreground";
      row.style.cssText = `width:1100px;display:grid;grid-template-columns:repeat(3,1fr);gap:28px;padding:36px;
        border:1px solid var(--border);border-radius:16px;background:var(--background)`;
      row.append(
        ...colors.map((color) => {
          const area = document.createElement("div");
          area.style.setProperty("--primary", color);
          area.style.setProperty("--accent", dark ? mix(12, "var(--card)") : mix(7, "white"));
          area.style.setProperty("--accent-strong", dark ? mix(30, "var(--card)") : mix(12, "white"));
          area.style.setProperty("--accent-foreground", dark ? mix(35, "white") : "var(--primary)");
          area.append(card.cloneNode(true));
          return area;
        }),
      );
      document.body.replaceChildren(row);
    },
    { colors: accents.map((pair) => pair[theme === "dark" ? 1 : 0]), dark: theme === "dark" },
  );
  await save(page, page.locator("#themes"), "themes", theme);
}

/** The top of the home page: the logo, the headline and the components in use. */
async function makeHero(theme) {
  const page = await open("/", theme, { width: 1440, height: 1200 }, 1.5);
  await page.evaluate(() => {
    const hero = document.querySelector("h1").closest(".rounded-3xl");
    const showcase = hero.lastElementChild;
    const title = document.querySelector("h1");
    const logo = document.querySelector("header svg");
    logo.style.cssText = "height:56px;color:white;margin:0 8px 28px";
    title.style.margin = "0 8px 44px";
    title.style.fontSize = "84px";
    hero.replaceChildren(logo, title, showcase);
    hero.style.padding = "56px 48px 48px";
    hero.id = "hero";
    document.querySelector("header").remove();
  });
  await save(page, page.locator("#hero"), "hero", theme);
}

await mkdir(output, { recursive: true });
try {
  await Promise.all(
    ["light", "dark"].flatMap((theme) => [
      makeHero(theme),
      makeThemes(theme),
      ...Object.keys(examples).map((name) => makeExample(name, theme)),
    ]),
  );
} finally {
  await browser.close();
  await server.close();
}
console.log("Made the pictures in .github/readme");
