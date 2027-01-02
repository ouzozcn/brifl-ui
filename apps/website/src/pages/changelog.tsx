import { versions } from "virtual:changelog";

import { DocPage, Heading, Text } from "../layout/doc-page";
import { linkStyle } from "../layout/rich-text";
import { getPage } from "../lib/pages";

const page = getPage("changelog");
const upcoming = "Not released yet";
const toc = versions.map(({ version = upcoming }) => ({ title: version }));

export function ChangelogPage() {
  return (
    <DocPage page={page} toc={toc}>
      {versions.map(({ version, changes }) => (
        <section key={version ?? upcoming}>
          <Heading>{version ?? upcoming}</Heading>
          <Text>
            {version ? (
              <a href={`https://www.npmjs.com/package/@brifl/react/v/${version}`} className={linkStyle}>
                Version {version} on npm
              </a>
            ) : (
              "These changes come with the next version. This website already shows them, but the package on npm does not have them yet."
            )}
          </Text>
          <Changes items={changes.filter(({ isFix }) => !isFix)} />
          {changes.some(({ isFix }) => isFix) && <h3 className="mt-8 mb-3 font-brifl text-lg font-medium">Fixes</h3>}
          <Changes items={changes.filter(({ isFix }) => isFix)} />
        </section>
      ))}
    </DocPage>
  );
}

function Changes({ items }: { items: { html: string }[] }) {
  return items.map(({ html }) => (
    <div key={html} className="changelog-entry" dangerouslySetInnerHTML={{ __html: html }} />
  ));
}
