// Makes the image that apps show for a shared link, one for each page, in `public/og/`. Each has the real component.
// Run it after `pnpm build:website`, when a page is new or its component looks different, and then build again.
// For only some pages, name them: `pnpm --filter website build:images button dialog`.
// It also makes the pictures of open menus and dialogs in `public/open/`, for the component list on the home page.
import { mkdir, readFile, writeFile } from "node:fs/promises";

import { chromium } from "playwright";
import { preview } from "vite";

const root = new URL("../", import.meta.url);
const output = new URL("public/og/", root);
const openOutput = new URL("public/open/", root);

/** Components that show little until they are open: what to do, and what to take a picture of. */
const click = (selector) => (page) => page.locator(selector).first().click();
const button = "main button";
const field = "main input, main button";
const open = {
  "alert-dialog": { act: click(button), popup: "[role=alertdialog]", alone: true },
  autocomplete: { act: (page) => page.locator("main [role=combobox]").pressSequentially("a"), popup: "[role=listbox]" },
  combobox: { act: click("main [role=combobox]"), popup: "[role=listbox]" },
  "context-menu": { act: (page) => page.locator("main [data-slot=context-menu-trigger]").click({ button: "right", position: { x: 60, y: 40 } }), popup: "[role=menu]" },
  "create-dialog": { act: click(button), popup: "[role=dialog]", alone: true },
  "date-picker": { act: click(field), popup: "[role=dialog]" },
  dialog: { act: click(button), popup: "[role=dialog]", alone: true },
  drawer: { act: click(button), popup: "[role=dialog]", alone: true },
  "dropdown-menu": { act: click(button), popup: "[role=menu]" },
  "inline-edit": { act: click(button) },
  menubar: { act: click("main [role=menuitem]"), popup: "[role=menu]" },
  "navigation-menu": { act: click(button), popup: "[data-slot=navigation-menu-popup]" },
  popover: { act: click(button), popup: "[role=dialog]" },
  "preview-card": { act: (page) => page.locator("main a").hover(), popup: "[data-slot=preview-card-content]" },
  select: { act: click("main [role=combobox], main button"), popup: "[role=listbox]" },
  "time-picker": { act: click(field), popup: "[role=dialog], [role=listbox]" },
  toast: { act: click(button), popup: "[data-slot=toast]", alone: true },
  tooltip: { act: (page) => page.locator(button).first().hover(), popup: "[role=tooltip]" },
};

/** Components that the home page shows open. `src/pages/component-list.tsx` has the same list. */
const shownOpen = [
  "alert-dialog",
  "autocomplete",
  "combobox",
  "context-menu",
  "date-picker",
  "dialog",
  "drawer",
  "dropdown-menu",
  "menubar",
  "navigation-menu",
  "popover",
  "preview-card",
  "select",
  "time-picker",
  "toast",
  "tooltip",
];

/** Components that need more room than the others. */
const wide = ["table", "page-header", "create-dialog"];

/** What to show of the pages that are not about one component. */
const guides = {
  components: "article ul",
  installation: "article [role=tablist] >> xpath=..",
  theming: "article figure",
  ai: "article :text('npx skills add') >> xpath=ancestor::div[1]",
  "tech-stack": "article ul",
  // The first version, because its text does not change with the next release.
  changelog: "article section:last-of-type",
  color: "article section ul",
  typography: "article h2 + *",
  icons: "article ul",
};

const server = await preview({ root: root.pathname, preview: { port: 0 }, logLevel: "warn" });
const origin = server.resolvedUrls.local[0].replace(/\/$/, "");
const executablePath = process.env.CHROME_PATH;
const browser = await chromium.launch(executablePath ? { executablePath } : {});

const sitemap = await readFile(new URL("dist/sitemap.xml", root), "utf8");
const allSlugs = [...sitemap.matchAll(/<loc>https:\/\/[^/]+\/(.*?)<\/loc>/g)].map(([, slug]) => slug);
const names = process.argv.slice(2);
const slugs = names.length ? allSlugs.filter((slug) => names.includes(slug || "home")) : allSlugs;

/** Opens a page, without counting it as a visit in Google Analytics. */
async function newPage(options) {
  const page = await browser.newPage(options);
  page.setDefaultTimeout(5000);
  await page.route(/googletagmanager/, (route) => route.abort());
  return page;
}

/** The smallest box around the elements. */
async function getBox(locators) {
  const boxes = (await Promise.all(locators.map((locator) => locator.boundingBox()))).filter(
    // Base UI adds invisible elements around an open component.
    (box) => box && box.width > 2 && box.height > 2,
  );
  const x = Math.min(...boxes.map((box) => box.x));
  const y = Math.min(...boxes.map((box) => box.y));
  const right = Math.max(...boxes.map((box) => box.x + box.width));
  const bottom = Math.max(...boxes.map((box) => box.y + box.height));
  return { x, y, width: right - x, height: bottom - y };
}

async function takePicture(stage, slug, theme = "light", room = 6) {
  const viewport = { width: wide.includes(slug) ? 660 : 480, height: slug === "drawer" ? 400 : 760 };
  await stage.setViewportSize(viewport);
  const guide = guides[slug];
  await stage.goto(`${origin}/${guide ? `${slug}/` : `preview/${slug}/demo/`}`);
  await stage.evaluate((dark) => document.documentElement.classList.toggle("dark", dark), theme === "dark");
  await stage.addStyleTag({
    content: "main { background: var(--background) !important } header.sticky { display: none } * { caret-color: transparent !important }",
  });
  await stage.evaluate(() => document.fonts.ready);
  let targets;
  if (guide) {
    targets = [stage.locator(guide).first()];
    await targets[0].scrollIntoViewIfNeeded();
    await targets[0].evaluate((element) => window.scrollBy(0, element.getBoundingClientRect().top - 20));
  } else {
    let panel;
    if (open[slug]) {
      const { act, popup } = open[slug];
      await act(stage);
      if (popup) {
        panel = stage.locator(popup).first();
        await panel.waitFor();
      }
    }
    // Looked up now, because an open component adds elements next to its button.
    targets = panel && open[slug].alone ? [panel] : await stage.locator("main > div > *").all();
    if (panel && !open[slug].alone) targets.push(panel);
  }
  await stage.waitForTimeout(400);
  const box = await getBox(targets);
  // Room for shadows and focus outlines. A dialog has the dimmed page around it, so it gets none.
  const margin = open[slug]?.alone ? 0 : room;
  const x = Math.max(0, box.x - margin);
  const y = Math.max(0, box.y - margin);
  const clip = {
    x,
    y,
    width: Math.min(viewport.width - x, box.width + margin * 2),
    height: Math.min(viewport.height - y, box.height + margin * 2),
  };
  // Long lists run out of the picture at the bottom.
  const isLong = guide && clip.height > clip.width * 0.8;
  if (isLong) clip.height = Math.min(clip.height, clip.width * 0.9);
  const image = await stage.screenshot({ clip });
  return { ...clip, image, isLong, isAlone: open[slug]?.alone, url: `data:image/png;base64,${image.toString("base64")}` };
}

async function makeImage(stage, canvas, slug) {
  if (shownOpen.includes(slug)) {
    for (const theme of ["light", "dark"]) {
      const { image } = await takePicture(stage, slug, theme, 24);
      await writeFile(new URL(`${slug}-${theme}.png`, openOutput), image);
    }
  }
  const picture = slug ? await takePicture(stage, slug) : undefined;
  await canvas.goto(origin);
  const title = slug && (await readFile(new URL(`dist/${slug}/index.html`, root), "utf8")).match(/<h1[^>]*>([^<]*)/)[1];
  await canvas.evaluate(
    ({ name, shot }) => {
      const add = (parent, style, text = "") => {
        const element = document.createElement("div");
        element.style.cssText = style;
        element.textContent = text;
        parent.append(element);
        return element;
      };
      const logo = document.querySelector("header svg");
      const showcase = document.querySelector("h1").closest(".rounded-3xl").lastElementChild;
      const sheet = add(
        document.body,
        "position:fixed;left:0;top:0;width:1200px;height:630px;z-index:99;overflow:hidden;background:#1f4fde;color:white;font-family:var(--font-brifl)",
      );
      logo.style.cssText = "position:absolute;left:64px;top:56px;height:50px;color:white";
      sheet.append(logo);
      const heading = "position:absolute;left:62px;font-weight:600;letter-spacing:-.035em;line-height:1.06;";

      if (!shot) {
        add(sheet, `${heading}top:132px;width:900px;font-size:78px`, "React components with a friendly face");
        add(sheet, "position:absolute;left:64px;top:346px;width:1340px;scale:.8;transform-origin:0 0").append(showcase);
        return;
      }
      const words = add(sheet, `${heading}bottom:112px;width:400px;font-size:84px`, name);
      for (let size = 84; words.scrollWidth > 400; size -= 2) words.style.fontSize = `${size}px`;
      add(sheet, "position:absolute;left:64px;bottom:60px;font-size:26px", "brifl UI for React");
      const panel = add(
        sheet,
        "position:absolute;left:500px;top:56px;right:56px;bottom:56px;display:flex;justify-content:center;overflow:hidden;border-radius:28px;background:white",
      );
      panel.style.alignItems = shot.isLong ? "start" : "center";
      if (shot.isLong) panel.style.paddingTop = "40px";
      const scale = Math.min(2.6, 556 / shot.width, shot.isLong ? 9 : 430 / shot.height);
      const demo = document.createElement("img");
      demo.src = shot.url;
      demo.style.cssText = `max-width:none;width:${shot.width * scale}px;border-radius:${shot.isAlone ? 12 * scale : 12}px`;
      if (shot.isAlone) demo.style.boxShadow = "0 0 0 1px #e1e4ea, 0 12px 40px #1b213026";
      panel.append(demo);
      return demo.decode();
    },
    { name: title, shot: picture && { ...picture, image: undefined } },
  );
  await canvas.evaluate(() => document.fonts.ready);
  await canvas.waitForTimeout(150);
  await canvas.screenshot({
    path: new URL(`${slug || "home"}.png`, output).pathname,
    clip: { x: 0, y: 0, width: 1200, height: 630 },
  });
}

await mkdir(output, { recursive: true });
await mkdir(openOutput, { recursive: true });
const queue = [...slugs];
const failed = [];
async function work() {
  // Large enough for a sharp picture after a small component is enlarged.
  const stage = await newPage({ deviceScaleFactor: 3, reducedMotion: "reduce" });
  const canvas = await newPage({ viewport: { width: 1440, height: 800 }, reducedMotion: "reduce" });
  while (queue.length) {
    const slug = queue.shift();
    await makeImage(stage, canvas, slug).catch((error) => failed.push(`${slug}: ${error.message.split("\n")[0]}`));
  }
}
await Promise.all([work(), work(), work()]);

await browser.close();
await server.close();
console.log(`Made ${slugs.length - failed.length} images`);
if (failed.length) {
  console.error(`No image for:\n${failed.join("\n")}`);
  process.exitCode = 1;
}
