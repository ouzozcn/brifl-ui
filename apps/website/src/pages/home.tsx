import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import {
  BellIcon,
  CalendarDotsIcon,
  CameraIcon,
  ChatCircleDotsIcon,
  CloudSunIcon,
  CompassIcon,
  CubeIcon,
  FlowerLotusIcon,
  GearIcon,
  HeartIcon,
  type IconWeight,
  LightbulbIcon,
  PaletteIcon,
  PauseIcon,
  PlayIcon,
  PuzzlePieceIcon,
  RocketLaunchIcon,
  ShoppingBagIcon,
} from "@phosphor-icons/react";
import { Fragment, type ReactNode, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Link } from "react-router";

import { CodeBlock, CopyButton } from "../layout/code-block";
import { KeyList } from "../layout/key-list";
import { linkStyle } from "../layout/rich-text";
import { type Accent, accents, getAccentStyle, getAccentTheme } from "../lib/accents";
import { useReducedMotion } from "../lib/autoplay";
import { getPreview } from "../lib/examples";
import { aiComponents, components, generalComponents } from "../lib/pages";
// oxlint-disable-next-line import/default -- the snippet only has imports
import noTailwind from "../snippets/no-tailwind.tsx?example-code";
import setup from "../snippets/setup.css?example-code";
import { useScrollEffect } from "../lib/scroll-effects";
import { ComponentList } from "./component-list";
import { Contribute, heading } from "./contribute";
import { Showcase } from "./showcase";
import { Stack } from "./stack";

const select = generalComponents.find(({ slug }) => slug === "select")!;
const SelectDemo = getPreview(select, "demo");

const aiExamples = ["agent-steps", "approval", "suggested-edit"].map((slug) => {
  const page = aiComponents.find((item) => item.slug === slug)!;
  return { ...page, Demo: getPreview(page, "demo") };
});

export function HomePage() {
  const page = useRef<HTMLDivElement>(null);
  useScrollEffect(page, ({ startScrollEffects }, element) => startScrollEffects(element));
  const [accent, setAccent] = useState(accents[0]!);
  const reducedMotion = useReducedMotion();
  const [choice, setChoice] = useState<"play" | "pause">();
  const paused = choice ? choice === "pause" : reducedMotion;

  return (
    <div ref={page} className="mx-auto w-full max-w-360 overflow-x-clip px-2 pb-20 sm:px-4 md:pb-28 lg:px-8">
      <div
        style={getAccentStyle(accent)}
        className="rounded-3xl bg-primary px-3 pt-10 pb-3 text-white sm:px-6 sm:pb-6 md:pt-16"
      >
        <div className="grid items-end gap-x-12 gap-y-6 px-2 lg:grid-cols-[1fr_22rem]">
          <h1 className="font-brifl text-[clamp(2.5rem,5.6vw,5.25rem)] leading-[1.04] text-balance font-semibold tracking-[-0.035em]">
            React components with a friendly face
          </h1>
          <div>
            <p className="max-w-md text-lg leading-relaxed text-pretty">
              brifl UI gives you {components.length} accessible components to build with. Free, open source, and made
              with Base UI and Tailwind CSS.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/installation" className={`${heroButton} bg-white text-primary hover:bg-white/90`}>
                Get started
              </Link>
              <Link to="/components" className={`${heroButton} border border-white/60 hover:bg-white/15`}>
                Browse components
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-10 mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-2 md:mt-12">
          <AccentPicker accent={accent} onChange={setAccent} />
          <button
            type="button"
            onClick={() => setChoice(paused ? "play" : "pause")}
            className="-mx-2 flex h-8 cursor-pointer items-center gap-2 rounded-lg px-2 text-sm outline-2 outline-transparent transition-colors hover:bg-white/15 focus-visible:outline-white"
          >
            {paused ? <PlayIcon aria-hidden weight="fill" /> : <PauseIcon aria-hidden weight="fill" />}
            {paused ? "Play the demo" : "Pause the demo"}
          </button>
        </div>
        <Showcase paused={paused} />
      </div>

      <div className="px-2 sm:px-4 lg:px-0">
        <section aria-labelledby="all" className="py-20 md:py-28">
          <h2 id="all" className={heading}>
            Everything from Autocomplete to Tooltip
          </h2>
          <ComponentList />
        </section>

        <div data-scroll="pair" className="grid gap-x-16 gap-y-20 border-t border-line py-16 md:py-24 lg:grid-cols-2">
          <Feature
            title="Change one color, and the rest follows"
            text="Components take their colors from CSS variables. This is the theme you picked at the top of the page. Use it for a whole app, or for one part of it."
            to="/theming"
            link="Change the theme"
          >
            <AccentCode accent={accent} />
          </Feature>
          <Feature
            title="Tailwind is optional"
            text="Add the theme to your own Tailwind CSS setup, or import one ready-made stylesheet."
            to="/installation"
            link="Install brifl UI"
          >
            <div className="flex flex-col gap-4">
              <CodeBlock title="app.css, with Tailwind CSS" {...setup} />
              <CodeBlock title="main.tsx, without it" {...noTailwind} />
            </div>
          </Feature>
        </div>

        <section aria-labelledby="ai" className="border-t border-line py-16 md:py-24">
          <div className="max-w-2xl">
            <h2 id="ai" className={heading}>
              Ready for AI products, and for the AI that builds them
            </h2>
            <p className="mt-4 text-pretty text-quiet">
              {aiComponents.length} components cover chats, agents and approvals. Claude, Codex and Gemini can read every
              page here as plain text, and learn the rules from one skill.
            </p>
            <Link to="/ai" className={`${linkStyle} mt-4 inline-block`}>
              Set up your assistant
            </Link>
          </div>
          <ul data-scroll="cards" className="mt-10 grid gap-4 md:grid-cols-3">
            {aiExamples.map(({ slug, title, Demo }) => (
              <li key={slug} className="canvas flex min-w-0 flex-col rounded-2xl border border-line p-4">
                <div className="flex flex-1 items-center justify-center py-4">
                  <Demo />
                </div>
                <Link
                  to={`/${slug}`}
                  className="focusable mt-2 self-start rounded-xs font-sans text-sm text-muted-foreground underline underline-offset-4"
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div data-scroll="pair" className="grid gap-x-16 gap-y-20 border-t border-line pt-16 md:pt-24 lg:grid-cols-2">
          <Feature
            title="Works from the keyboard"
            text="Every component goes through automated accessibility checks, and each page lists its keys. Try them on this one."
            to="/select"
            link="See Select"
          >
            <div className="canvas mb-4 flex justify-center rounded-xl border border-line px-4 py-8">
              <SelectDemo />
            </div>
            <KeyList keys={select.keyboard ?? []} />
          </Feature>
          <Feature
            title="Icons included"
            text="Over 1,500 Phosphor icons in six weights, from thin to filled and two-tone."
            to="/icons"
            link="Find an icon"
          >
            <IconSampler />
          </Feature>
        </div>

        <Stack />

        <Contribute />
      </div>
    </div>
  );
}

const heroButton =
  "inline-flex h-11 items-center rounded-lg px-5 text-sm font-medium transition-colors outline-2 outline-offset-2 outline-transparent focus-visible:outline-white";

/** Shows a change as a circle that grows from an element, in browsers that can. */
function spread(from: Element, change: () => void) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return change();
  const swatch = from.closest("[role=radio]") ?? from;
  const box = swatch.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(() => flushSync(change));
  transition.ready.then(
    () =>
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      ),
    // Another color was chosen before this one was shown.
    () => {},
  );
}

function AccentPicker({ accent, onChange }: { accent: Accent; onChange: (accent: Accent) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
      <span id="accent" className="whitespace-nowrap">Try another color</span>
      <RadioGroup
        aria-labelledby="accent"
        value={accent.name}
        onValueChange={(name, { event }) =>
          spread(event.target as Element, () => onChange(accents.find((item) => item.name === name)!))
        }
        className="flex gap-1"
      >
        {accents.map(({ name, color }) => (
          <Radio.Root
            key={name}
            value={name}
            aria-label={name}
            className="group flex size-8 cursor-pointer items-center justify-center rounded-full outline-2 -outline-offset-2 outline-transparent focus-visible:outline-white"
          >
            <span
              style={{ backgroundColor: color }}
              className="flex size-6 items-center justify-center rounded-full border-2 border-white/70 transition-colors group-hover:border-white group-data-checked:border-white"
            >
              <Radio.Indicator className="size-2 rounded-full bg-white" />
            </span>
          </Radio.Root>
        ))}
      </RadioGroup>
    </div>
  );
}

function Feature(props: { title: string; text: string; to: string; link: string; children: ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col">
      <h2 className="font-brifl text-2xl font-semibold tracking-tight text-balance">{props.title}</h2>
      <p className="mt-3 max-w-prose text-pretty text-quiet">{props.text}</p>
      <Link to={props.to} className={`${linkStyle} mt-4 mb-8 self-start`}>
        {props.link}
      </Link>
      {props.children}
    </section>
  );
}

function AccentCode({ accent }: { accent: Accent }) {
  const themes = [
    [":root", getAccentTheme(accent, "light")],
    [".dark", getAccentTheme(accent, "dark")],
  ] as const;
  const source = themes
    .map(([selector, theme]) => `${selector} {\n${theme.map(([name, value]) => `  ${name}: ${value};`).join("\n")}\n}\n`)
    .join("\n");
  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-panel">
      <figcaption className="flex h-10 items-center justify-between border-b border-line pr-0.5 pl-4 font-mono text-xs text-quiet">
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-3 rounded-full" style={{ backgroundColor: accent.color }} />
          {accent.name}
        </span>
        <CopyButton text={source} />
      </figcaption>
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- lets the keyboard scroll long lines */}
      <pre tabIndex={0} aria-label="Theme code" className="shiki">
        <code>
          {themes.map(([selector, theme], index) => (
            <Fragment key={selector}>
              {index > 0 && "\n\n"}
              {`${selector} {\n`}
              {theme.map(([name, value]) => (
                <span key={name}>
                  {"  "}
                  <span className="text-(--code-token-constant)">{name}</span>: {value};{"\n"}
                </span>
              ))}
              {"}"}
            </Fragment>
          ))}
        </code>
      </pre>
    </figure>
  );
}

const icons = [
  RocketLaunchIcon,
  PaletteIcon,
  HeartIcon,
  ChatCircleDotsIcon,
  CameraIcon,
  CalendarDotsIcon,
  BellIcon,
  LightbulbIcon,
  CubeIcon,
  CompassIcon,
  PuzzlePieceIcon,
  CloudSunIcon,
  ShoppingBagIcon,
  GearIcon,
  FlowerLotusIcon,
];
const weights: IconWeight[] = ["thin", "light", "regular", "bold", "fill", "duotone"];

/** Scrolling takes the icons through their weights, until someone chooses one. */
function IconSampler() {
  const box = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState<IconWeight>("duotone");
  const [chosen, setChosen] = useState<IconWeight>();
  const weight = chosen ?? scrolled;
  useScrollEffect(box, ({ watchProgress }, element) =>
    watchProgress(element, (progress) => setScrolled(weights[Math.round(progress * (weights.length - 1))]!)),
  );
  return (
    <div ref={box} className="flex flex-1 flex-col rounded-xl border border-line">
      <ul aria-hidden className="grid flex-1 grid-cols-5 place-items-center gap-y-8 px-4 py-8 text-brand">
        {icons.map((Icon, index) => (
          <li key={index}>
            <Icon weight={weight} className="size-9 sm:size-11" />
          </li>
        ))}
      </ul>
      <RadioGroup
        aria-label="Icon weight"
        value={weight}
        onValueChange={(next) => setChosen(next as IconWeight)}
        className="flex flex-wrap gap-1 border-t border-line p-2"
      >
        {weights.map((name) => (
          <Radio.Root
            key={name}
            value={name}
            className="focusable cursor-pointer rounded-md px-3 py-1.5 text-sm text-quiet capitalize transition-colors hover:text-ink data-checked:bg-panel data-checked:font-medium data-checked:text-ink"
          >
            {name}
          </Radio.Root>
        ))}
      </RadioGroup>
    </div>
  );
}
