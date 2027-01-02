import type { ReactNode } from "react";
import { Link } from "react-router";

import { repositoryUrl } from "../lib/site";
import { BaseUiMark, ClaudeMark, O10nLogo, ReactMark, TailwindMark, TypeScriptMark } from "./credit-logos";
import { Logo } from "./logo";

/** Tells the other website that the visitor came from the footer of this one. */
function withUtm(address: string) {
  const url = new URL(address);
  url.searchParams.set("utm_source", "briflui.dev");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "footer");
  return url.href;
}

function Credit({ href, name, logo }: { href: string; name?: string; logo: ReactNode }) {
  return (
    <a
      href={withUtm(href)}
      target="_blank"
      rel="noopener"
      className="focusable inline-flex items-center gap-1.5 rounded-xs font-medium whitespace-nowrap text-ink decoration-quiet/50 underline-offset-4 hover:underline"
    >
      {name}
      {logo}
    </a>
  );
}

export function Footer({ links }: { links: { to: string; title: string }[] }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-360 flex-col items-center gap-6 px-4 py-12 text-center text-sm text-quiet lg:px-8">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {links.map(({ to, title }) => (
            <li key={to}>
              <Link to={to} className={footerLink}>
                {title}
              </Link>
            </li>
          ))}
          <li>
            <a href={repositoryUrl} className={footerLink}>
              GitHub
            </a>
          </li>
        </ul>
        <p className="leading-7 text-balance">
          Designed by <Credit href="https://o10n.design" logo={<O10nLogo />} />, developed by{" "}
          <Credit href="https://claude.com" name="Claude" logo={<ClaudeMark />} /> with{" "}
          <Credit href="https://base-ui.com" name="Base UI" logo={<BaseUiMark />} />,{" "}
          <Credit href="https://tailwindcss.com" name="Tailwind CSS" logo={<TailwindMark />} /> and{" "}
          <Credit href="https://www.typescriptlang.org" name="TypeScript" logo={<TypeScriptMark />} /> for{" "}
          <Credit href="https://react.dev" name="React" logo={<ReactMark />} />.
        </p>
        <Link to="/" aria-label="brifl UI, home" className="group/logo focusable rounded-sm">
          <Logo />
        </Link>
      </div>
    </footer>
  );
}

const footerLink = "focusable rounded-xs transition-colors hover:text-ink";
