declare module "*?example-code" {
  const code: { source: string; html: string };
  export default code;
}

declare module "virtual:component-props" {
  export interface ComponentProp {
    name: string;
    type: string;
    required: boolean;
    /** Only plain values, such as `"md"` or `false`. */
    defaultValue?: string;
    description: string;
  }
  const docs: Record<string, { description: string; props: ComponentProp[] }>;
  export default docs;
}

declare module "virtual:phosphor-icons/names" {
  const icons: { name: string; words: string }[];
  export default icons;
}

declare module "virtual:phosphor-icons/*" {
  /** The inside of each SVG, in the order of `virtual:phosphor-icons/names`. */
  const drawings: string[];
  export default drawings;
}

declare module "virtual:changelog" {
  /** The newest first. Changes that are merged but not released have no `version`. */
  export const versions: { version?: string; changes: { isFix: boolean; html: string }[] }[];
  /** The same as Markdown, with a heading for each version. */
  export const markdown: string;
}
