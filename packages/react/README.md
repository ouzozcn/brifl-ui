<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ouzozcn/brifl-ui/main/.github/readme/hero-dark.png">
  <img src="https://raw.githubusercontent.com/ouzozcn/brifl-ui/main/.github/readme/hero-light.png" alt="React components with a friendly face: a chat, a form, a calendar, file uploads and other brifl UI components">
</picture>

# @brifl/react

brifl UI is an open-source React library with more than 60 accessible components, for everyday apps and for AI products. It is built with [Base UI](https://base-ui.com) and [Tailwind CSS](https://tailwindcss.com), and Tailwind is optional in your app.

**[Documentation](https://briflui.dev)** · **[Components](https://briflui.dev/components)** · **[Changelog](https://briflui.dev/changelog)** · **[GitHub](https://github.com/ouzozcn/brifl-ui)**

## Get started

### 1. Install the packages

```sh
npm install @brifl/react @phosphor-icons/react
```

You need React 19. The second package has the icons.

### 2. Add the styles

**With Tailwind CSS 4**, import the theme after Tailwind in your main stylesheet:

```css
@import "tailwindcss";
@import "@brifl/react/theme.css";
@import "@brifl/react/font.css"; /* Readex Pro, optional */
```

**Without Tailwind CSS**, import the ready-made stylesheet once, where your app starts:

```tsx
import "@brifl/react/styles.css";
import "@brifl/react/font.css"; // Readex Pro, optional
```

Use one of the two, not both. The ready-made stylesheet only has the classes that brifl UI uses itself, so write your own CSS for the layout of your pages.

### 3. Set up your app

`TooltipProvider` lets tooltips share their delay, and `Toaster` shows the toasts. brifl UI does not style the page itself, so give it the background, font and text color of the theme.

```tsx
import { Toaster, TooltipProvider } from "@brifl/react";
import { CreateBrief } from "./create-brief";

export default function App() {
  return (
    <TooltipProvider>
      <main className="min-h-dvh bg-background p-6 font-brifl text-foreground">
        <CreateBrief />
      </main>
      <Toaster />
    </TooltipProvider>
  );
}
```

Without Tailwind CSS, set `var(--background)`, `var(--font-brifl)` and `var(--foreground)` in your own CSS instead.

### 4. Use a component

```tsx
import { Button, toast } from "@brifl/react";
import { PlusIcon } from "@phosphor-icons/react";

export function CreateBrief() {
  return (
    <Button startIcon={<PlusIcon />} onClick={() => toast.success("Brief created")}>
      Create Brief
    </Button>
  );
}
```

## Components

<table>
  <tr>
    <td><a href="https://briflui.dev/date-picker"><img src="https://raw.githubusercontent.com/ouzozcn/brifl-ui/main/apps/website/public/og/date-picker.png" alt="Date Picker"></a></td>
    <td><a href="https://briflui.dev/select"><img src="https://raw.githubusercontent.com/ouzozcn/brifl-ui/main/apps/website/public/og/select.png" alt="Select"></a></td>
    <td><a href="https://briflui.dev/dialog"><img src="https://raw.githubusercontent.com/ouzozcn/brifl-ui/main/apps/website/public/og/dialog.png" alt="Dialog"></a></td>
  </tr>
  <tr>
    <td><a href="https://briflui.dev/table"><img src="https://raw.githubusercontent.com/ouzozcn/brifl-ui/main/apps/website/public/og/table.png" alt="Table"></a></td>
    <td><a href="https://briflui.dev/toast"><img src="https://raw.githubusercontent.com/ouzozcn/brifl-ui/main/apps/website/public/og/toast.png" alt="Toast"></a></td>
    <td><a href="https://briflui.dev/navigation-menu"><img src="https://raw.githubusercontent.com/ouzozcn/brifl-ui/main/apps/website/public/og/navigation-menu.png" alt="Navigation Menu"></a></td>
  </tr>
  <tr>
    <td><a href="https://briflui.dev/message"><img src="https://raw.githubusercontent.com/ouzozcn/brifl-ui/main/apps/website/public/og/message.png" alt="Message"></a></td>
    <td><a href="https://briflui.dev/agent-steps"><img src="https://raw.githubusercontent.com/ouzozcn/brifl-ui/main/apps/website/public/og/agent-steps.png" alt="Agent Steps"></a></td>
    <td><a href="https://briflui.dev/pricing-card"><img src="https://raw.githubusercontent.com/ouzozcn/brifl-ui/main/apps/website/public/og/pricing-card.png" alt="Pricing Card"></a></td>
  </tr>
</table>

[See all components](https://briflui.dev/components), with live examples, code and props.

## Themes

Every component has a light and a dark theme. Add the class `dark` to the `html` element to turn on the dark one. To change the colors, set CSS variables such as `--primary`. [Theming](https://briflui.dev/theming) lists them all.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ouzozcn/brifl-ui/main/.github/readme/themes-dark.png">
  <img src="https://raw.githubusercontent.com/ouzozcn/brifl-ui/main/.github/readme/themes-light.png" alt="The same card with a calendar in teal, purple and raspberry">
</picture>

## AI assistants

The documentation is in this package as Markdown, in `dist/docs/README.md`. To teach your assistant how to use it, run `npx skills add ouzozcn/brifl-ui`.

## Updating

Versions before 1.0 can have breaking changes. The [changelog](https://briflui.dev/changelog) lists them, and says what to change in your code.

## License

MIT
