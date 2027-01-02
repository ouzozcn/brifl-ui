# brifl UI

An open-source React component library, built with Tailwind CSS and [Base UI](https://base-ui.com), starting from [shadcn/ui](https://ui.shadcn.com).

```sh
npm install @brifl/react @phosphor-icons/react
```

[The documentation](https://briflui.dev) covers setup and every component. Versions before 1.0 can have breaking changes, which the [changelog](packages/react/CHANGELOG.md) lists.

| Package | Contents |
| --- | --- |
| `@brifl/react` | Components, Tailwind theme and a ready-made stylesheet |

The website with live examples of every component is in `apps/website`.
Its changelog page follows the changelog of the package and the changesets by itself.

## Develop

Needs Node 22.13 or later and pnpm 10.

```sh
pnpm install
pnpm website     # http://localhost:5173
pnpm storybook   # http://localhost:6006
```

| Command | What it does |
| --- | --- |
| `pnpm build` | Builds the package, with the documentation as Markdown inside it |
| `pnpm build:website` | Builds the website into `apps/website/dist` |
| `pnpm --filter website build:images` | Makes the images for shared links, after `pnpm build:website` |
| `pnpm test` | Runs every story in a browser, with accessibility checks |
| `pnpm typecheck` | Checks types |
| `pnpm lint` | Checks code style |
| `pnpm check` | Runs the code style, type and package checks together |
| `pnpm check:package` | Checks that the built package installs and resolves correctly |
| `pnpm changeset` | Describes a change for the next release |

The tests need a browser. Run `pnpm --filter @brifl/react exec playwright install chromium` once, or set `CHROME_PATH` to an installed Chrome.

## Add a component

1. Create `packages/react/src/components/<name>/` with the component, its stories and an `index.ts`.
2. Export it from `packages/react/src/index.ts`.
3. Give every variant and state from Figma a story. Behavior goes in the story's `play` function.
4. Add its page to the website:
   - List it in `apps/website/src/lib/pages.ts`, with its guidelines, keyboard keys, examples, exported parts and `yourPart`: what a developer has to do to keep it accessible.
   - In `apps/website/src/examples/<slug>/`, add `demo.tsx` (the first example, also shown in the component gallery, with one instance of the component), `usage.tsx` (the import and the smallest use) and one file per listed example.
   - The Accessibility tab shows the keys and `yourPart`. It measures the rest from each example, also in the menus and dialogs that open.
   - Every prop needs a comment in its source, or the build stops. Props that mean the same everywhere, such as `disabled`, have one in `apps/website/src/lib/api.ts`.
   - Prop tables, search, the sidebar and the Markdown versions follow by themselves.
   - Run `pnpm build:website` and then `pnpm --filter website build:images <slug>` to make the image for shared links. If the component shows little until it is open, add it to `open` in `apps/website/scripts/link-previews.mjs`.
5. Use theme colors such as `bg-primary`, not hex values.
6. Take icons from `@phosphor-icons/react`. Leave the weight at `regular`, and use `bold` for icons of 16 px or smaller that a component draws itself. Those also need `aria-hidden`.

## AI assistants

`npx skills add ouzozcn/brifl-ui` teaches Claude Code, Codex, Gemini CLI and others to build with brifl UI. The [AI assistants page](https://briflui.dev/ai) explains the options.

- The skill is `skills/build-ui-with-brifl/SKILL.md`. Its rules are also in `llms.txt` and in the package, so change them only there.
- The component pages come from the website's source. The guides, such as Theming, have a separate text in `apps/website/src/lib/docs.ts`.
- `brifl-design.md`, the design guide that people download, is also written there. Its sizes are typed by hand, so update them when a component's size changes.

## Versions and releases

`@brifl/react` follows [Semantic Versioning](https://semver.org). A change to the package needs a changeset, which sets the next version number and the changelog. [CONTRIBUTING.md](CONTRIBUTING.md) explains which bump to pick and how a release works.

## Licenses

The code is under the [MIT License](LICENSE). The icons are from [Phosphor](https://phosphoricons.com), also under the MIT License.
