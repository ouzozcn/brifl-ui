# Contributing

Thank you for helping with brifl UI. The [README](README.md) explains how to use the library, and this guide how to change it.

Everyone who takes part follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Set up

The project needs Node 22.13 or later and pnpm 10.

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
| `pnpm --filter website build:readme` | Makes the pictures in the README, after `pnpm build:website` |
| `pnpm test` | Runs every story in a browser, with accessibility checks |
| `pnpm typecheck` | Checks types |
| `pnpm lint` | Checks code style |
| `pnpm check` | Runs the code style, type and package checks together |
| `pnpm check:package` | Checks that the built package installs and resolves correctly |
| `pnpm changeset` | Describes a change for the next release |

The tests need a browser. Run `pnpm --filter @brifl/react exec playwright install chromium` once, or set `CHROME_PATH` to an installed Chrome.

| Folder | Contents |
| --- | --- |
| `packages/react` | The package `@brifl/react`: components, stories, tests and the theme |
| `apps/website` | The website, with live examples of every component |
| `skills` | The skill that teaches AI assistants to use brifl UI |

The changelog page of the website follows the changelog of the package and the changesets by itself.

## Pull requests

1. Work on a branch, [named by its type](#branch-names), and open a pull request to `main`.
2. If you changed `@brifl/react` in a way its users will notice, run `pnpm changeset`. Pick the version bump, write one line for the changelog, and commit the file it creates.
3. If you changed the package's source but nothing its users will notice, run `pnpm changeset --empty` and commit that file.
4. Merge when the **Vercel** check passes.

## Branch names

Name a branch `<type>/<short-description>`, in lowercase words joined by hyphens.

| Type | Use it for | Example |
| --- | --- | --- |
| `feat` | A new component, variant, prop or other feature | `feat/date-range-picker` |
| `fix` | A bug or a visual flaw | `fix/modal-scroll` |
| `docs` | Documentation only | `docs/theming-guide` |
| `refactor` | Code changes that don't change behavior | `refactor/shared-popover` |
| `test` | Tests only | `test/select-keyboard` |
| `chore` | Dependencies, tooling and settings | `chore/update-storybook` |
| `release` | A version release, named by its version number | `release/0.1.0` |

## Checks

The project does not use GitHub Actions. The checks run in two other places:

| Where | What it checks |
| --- | --- |
| Your computer, before each `git push` | Changeset, build, code style, types, package and browser tests |
| Vercel, on each pull request and on `main` | Build, code style, types, package and website |

- `pnpm install` turns on the check before a push. It also blocks direct pushes to `main`.
- Vercel does not run the browser tests or look for a changeset. For a pull request from someone else, check out the branch, then run `pnpm test` and `pnpm changeset status --since=origin/main`.
- A change to the package's source needs a changeset. Stories, tests and the website do not.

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
5. Add it to the list of components in the [README](README.md#components).
6. Use theme colors such as `bg-primary`, not hex values.
7. Take icons from `@phosphor-icons/react`. Leave the weight at `regular`, and use `bold` for icons of 16 px or smaller that a component draws itself. Those also need `aria-hidden`.

## Documentation for AI assistants

- The skill is `skills/build-ui-with-brifl/SKILL.md`. Its rules are also in `llms.txt` and in the package, so change them only there.
- The component pages come from the website's source. The guides, such as Theming, have a separate text in `apps/website/src/lib/docs.ts`.
- `brifl-design.md`, the design guide that people download, is also written there. Its sizes are typed by hand, so update them when a component's size changes.

## The README

- The package has its own README, `packages/react/README.md`, for its page on npm. npm shows it as it was at the last release. When you change how to install or set up brifl UI, change both, and the [installation page](https://briflui.dev/installation).
- Pictures in the README of the package need a full address, because npm does not find relative ones.
- The examples show the same code as the ones in `apps/website/src/examples`, where the pictures come from.

## Which version bump

`@brifl/react` follows [Semantic Versioning](https://semver.org).

| Change | Before 1.0 | From 1.0 |
| --- | --- | --- |
| Fixes a bug or a visual flaw | patch | patch |
| Adds a component, variant or prop | minor | minor |
| Removes or renames a component, prop, variant, export or theme color, or raises the needed React version | minor | major |

Before 1.0, start the changeset of a breaking change with **Breaking:** and say what to change. Never pick `major` before 1.0, because that releases 1.0.0.

## Releases

Nobody edits version numbers by hand.

1. Make the release pull request. This sets the next version number and writes the changelog. Run `pnpm changeset status --verbose` to see the next version, and use it in place of `0.1.0` below.
   ```sh
   git switch main && git pull
   git switch -c release/0.1.0
   pnpm changeset version
   git add -A && git commit -m "Release"
   git push -u origin release/0.1.0
   ```
2. Merge it.
3. Publish. This runs every check, publishes to npm, and pushes a tag such as `@brifl/react@0.1.0`.
   ```sh
   git switch main && git pull
   pnpm release
   ```

Publishing needs an npm account in the `brifl` organization, with two-factor authentication. Run `npm login` first, because a sign-in only lasts about two hours.
