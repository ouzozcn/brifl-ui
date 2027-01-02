import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { marked } from "marked";
import type { Plugin } from "vite";

const name = "virtual:changelog";
const changelog = fileURLToPath(new URL("../../../packages/react/CHANGELOG.md", import.meta.url));
const changesets = fileURLToPath(new URL("../../../.changeset/", import.meta.url));

interface Change {
  isFix: boolean;
  text: string;
}

interface Version {
  /** Changes that are merged but not released have none. */
  version?: string;
  changes: Change[];
}

/**
 * The changelog of `@brifl/react`, which a release writes, and the changesets that the next release adds to it.
 * Nothing on the website has to change for a release.
 */
export function changelogEntries(): Plugin {
  return {
    name: "changelog",
    resolveId: (source) => (source === name ? `\0${name}` : null),
    async load(id) {
      if (id !== `\0${name}`) return null;
      this.addWatchFile(changelog);
      const files = (await readdir(changesets)).filter((file) => file.endsWith(".md") && file !== "README.md");
      const sources = await Promise.all(
        files.toSorted().map((file) => {
          this.addWatchFile(changesets + file);
          return readFile(changesets + file, "utf8");
        }),
      );
      const upcoming = sources.map(readChangeset).filter(({ text }) => text);
      const released = readChangelog(await readFile(changelog, "utf8"));
      const all: Version[] = upcoming.length ? [{ changes: upcoming }, ...released] : released;
      const versions = all.map(sortChanges);
      const data = versions.map(({ version, changes }) => ({
        version,
        changes: changes.map(({ isFix, text }) => ({ isFix, html: marked.parse(text, { async: false }) })),
      }));
      // Two exports, so that visitors do not download the Markdown.
      return `export const versions = ${JSON.stringify(data)};\nexport const markdown = ${JSON.stringify(getMarkdown(versions))};`;
    },
  };
}

function readChangeset(source: string): Change {
  const [, settings, text] = /^---\r?\n([^]*?)---\r?\n([^]*)$/.exec(source) ?? [];
  if (settings === undefined || text === undefined) throw new Error(`Not a changeset:\n${source}`);
  return { isFix: /: patch\s*$/m.test(settings), text: text.trim() };
}

function readChangelog(source: string) {
  const versions: Version[] = [];
  let isFix = false;
  for (const token of marked.lexer(source)) {
    if (token.type === "heading" && token.depth === 2) versions.push({ version: token.text, changes: [] });
    if (token.type === "heading" && token.depth === 3) isFix = token.text === "Patch Changes";
    if (token.type === "list") {
      for (const { text } of token.items as { text: string }[]) {
        // Changesets starts a change with its commit, such as "3836969: ".
        versions.at(-1)?.changes.push({ isFix, text: text.replace(/^[0-9a-f]{7,40}: /, "").trim() });
      }
    }
  }
  if (!versions.length) throw new Error(`No versions found in ${changelog}`);
  return versions;
}

/** Breaking changes first, because people have to do something about them. Fixes last. */
function sortChanges(version: Version): Version {
  const rank = ({ isFix, text }: Change) => (text.startsWith("**Breaking:**") ? 0 : isFix ? 2 : 1);
  return { ...version, changes: version.changes.toSorted((a, b) => rank(a) - rank(b)) };
}

const getMarkdown = (versions: Version[]) =>
  versions
    .flatMap(({ version, changes }) => [`## ${version ?? "Not released yet"}`, ...changes.map(({ text }) => text)])
    .join("\n\n");
