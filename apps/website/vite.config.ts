import { readFile } from "node:fs/promises";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

import { builtPages } from "./plugins/built-pages";
import { changelogEntries } from "./plugins/changelog";
import { exampleCode } from "./plugins/example-code";
import { componentProps } from "./plugins/component-props";
import { phosphorIcons } from "./plugins/phosphor-icons";

const summary =
  "Documentation website of brifl UI, a React component library. It has the foundations, live component examples with their code, and an icon search.";

// `--mode preview` makes one HTML file that can be shared without a server.
export default defineConfig(async ({ mode }) => ({
  plugins: [
    builtPages(),
    changelogEntries(),
    exampleCode(),
    componentProps(),
    phosphorIcons(),
    react(),
    tailwindcss(),
    mode === "preview" && [
      viteSingleFile(),
      {
        name: "inline-icon",
        async transformIndexHtml(html: string) {
          const icon = await readFile(new URL("public/icon.svg", import.meta.url), "utf8");
          return html
            .replace("</title>", `</title><meta name="claude:search" content="${summary}" />`)
            .replace("/icon.svg", `data:image/svg+xml,${encodeURIComponent(icon)}`);
        },
      },
    ],
  ],
  build: mode === "preview" ? { outDir: "dist-preview", copyPublicDir: false } : {},
  ssr: { noExternal: ["@brifl/react", "@phosphor-icons/react"] },
}));
