import type { ReactNode } from "react";
import { Link } from "react-router";

import { BaseUiMark, ReactMark, TailwindMark, TypeScriptMark } from "../layout/credit-logos";
import { Face } from "../layout/face";
import { linkStyle } from "../layout/rich-text";
import { heading } from "./contribute";

// Each layer is a little wider than the one above it.
const layers: { name: string; text: string; logo: ReactNode; look: string }[] = [
  {
    name: "brifl UI",
    text: "The friendly face",
    logo: <Face />,
    look: "w-[80%] bg-brifl-secondary-10",
  },
  { name: "Tailwind CSS", text: "The looks", logo: <TailwindMark />, look: "w-[85%] bg-brifl-secondary-6" },
  { name: "Base UI", text: "The behavior", logo: <BaseUiMark />, look: "w-[90%] bg-brifl-secondary-5" },
  { name: "React", text: "The components", logo: <ReactMark />, look: "w-[95%] bg-brifl-secondary-4" },
  { name: "TypeScript", text: "The types", logo: <TypeScriptMark />, look: "w-full bg-brifl-secondary-11" },
];

/** Shows what brifl UI stands on, as an actual stack. */
export function Stack() {
  return (
    <section
      aria-labelledby="stack"
      className="mt-16 grid items-center gap-x-16 gap-y-10 border-t border-line pt-16 md:mt-24 md:pt-24 lg:grid-cols-2"
    >
      <div>
        <h2 id="stack" className={heading}>
          Stacked on tools you can trust
        </h2>
        <p className="mt-4 max-w-prose text-pretty text-quiet">
          brifl UI does not reinvent focus, keyboard keys or types. It builds on open-source projects that do them well,
          and adds the looks.
        </p>
        <Link to="/tech-stack" className={`${linkStyle} mt-4 inline-block`}>
          See the whole tech stack
        </Link>
      </div>
      <ul data-scroll="stack" className="flex flex-col items-center gap-1.5 font-brifl">
        <li className="flex h-14 w-3/4 items-center justify-center rounded-2xl border-2 border-dashed border-quiet/60 font-medium text-quiet">
          Your app
        </li>
        {layers.map(({ name, text, logo, look }) => (
          <li
            key={name}
            className={`${look} flex h-16 items-center gap-3 rounded-2xl px-4 text-brifl-ink sm:gap-4 sm:px-6`}
          >
            {/* The logos have their own colors elsewhere. Here they take the color of the text. */}
            <span className="flex w-8 shrink-0 justify-center [&_svg]:h-7 [&_svg]:w-auto [&_svg]:text-current">
              {logo}
            </span>
            <span className="text-lg font-semibold whitespace-nowrap">{name}</span>
            <span className="ml-auto text-right text-sm">{text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
