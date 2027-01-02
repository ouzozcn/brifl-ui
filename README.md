<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/hero-dark.png">
  <img src=".github/readme/hero-light.png" alt="React components with a friendly face: a chat, a form, a calendar, file uploads and other brifl UI components">
</picture>

# brifl UI

[![npm version](https://img.shields.io/npm/v/@brifl/react?color=1f4fde)](https://www.npmjs.com/package/@brifl/react)
[![MIT License](https://img.shields.io/badge/license-MIT-1f4fde)](LICENSE)

brifl UI is an open-source React library with more than 60 accessible components, for everyday apps and for AI products. It is built with [Base UI](https://base-ui.com) and [Tailwind CSS](https://tailwindcss.com), and Tailwind is optional in your app.

**[Documentation](https://briflui.dev)** · **[Components](https://briflui.dev/components)** · **[Changelog](https://briflui.dev/changelog)** · **[Discussions](https://github.com/ouzozcn/brifl-ui/discussions)**

- **Accessible:** designed for WCAG 2.2 level AA. Every control works with the keyboard, and each component page lists what is left for you to do.
- **Light and dark:** both themes are included, and a few CSS variables change the look of everything.
- **Made for AI products:** chats, agent steps, approvals and sources are part of the library.
- **Ready for AI assistants:** Claude Code, Codex and Gemini CLI can learn how to use it with one command.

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

brifl UI also works with React Server Components, such as in the Next.js App Router. Start files that use hooks or handlers such as `onClick` with `"use client"`, and in server components import icons from `@phosphor-icons/react/ssr`.

## Examples

### A form with validation

A `Field` connects the label, the control and the errors, also for screen readers.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/form-dark.png">
  <img src=".github/readme/form-light.png" alt="The form after sending it empty, with an error under each field">
</picture>

```tsx
import { Button, Field, FieldError, FieldLabel, Form, Input } from "@brifl/react";

export function InviteForm() {
  return (
    <Form onFormSubmit={(values) => console.log(values)}>
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input required />
        <FieldError match="valueMissing">Enter a name</FieldError>
      </Field>
      <Field name="email">
        <FieldLabel>E-mail address</FieldLabel>
        <Input type="email" required />
        <FieldError match="valueMissing">Enter an e-mail address</FieldError>
        <FieldError match="typeMismatch">Enter an address like name@example.com</FieldError>
      </Field>
      <Button type="submit">Send invite</Button>
    </Form>
  );
}
```

### A dialog

Parts that open something take your own element through `render`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/dialog-dark.png">
  <img src=".github/readme/dialog-light.png" alt="A dialog that asks: Send this brief? With the buttons Skip and Confirm">
</picture>

```tsx
import {
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@brifl/react";

export function SendBrief() {
  return (
    <Dialog>
      <DialogTrigger render={<Button>Send brief</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Send this brief?</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>Everyone you invited gets an e-mail with a link to it.</DialogDescription>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="text">Skip</Button>} />
          <DialogClose render={<Button>Confirm</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

### A table

Describe the columns, and `DataTable` adds sorting, selection and pages.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/table-dark.png">
  <img src=".github/readme/table-light.png" alt="A table of four people with their title and permission. The first row is selected">
</picture>

<details>
<summary>Show the code</summary>

```tsx
import {
  Avatar,
  createDataTableColumns,
  DataTable,
  DataTablePagination,
  Tag,
  useDataTable,
} from "@brifl/react";

interface Person {
  name: string;
  email: string;
  title: string;
  permission: "Owner" | "Contributor" | "Viewer";
}

const people: Person[] = [
  { name: "Clara Schmidt", email: "clara@example.com", title: "Product Designer", permission: "Owner" },
  { name: "Franz Ulke", email: "franz@example.com", title: "Content Writer", permission: "Viewer" },
  { name: "Wade Warren", email: "wade@example.com", title: "UI Designer", permission: "Viewer" },
  { name: "Helmut Kohl", email: "helmut@example.com", title: "Developer Lead", permission: "Contributor" },
  { name: "Anne Becker", email: "anne@example.com", title: "UX Writer", permission: "Viewer" },
  { name: "Elif Demir", email: "elif@example.com", title: "Researcher", permission: "Contributor" },
  { name: "Mert Kaya", email: "mert@example.com", title: "UX Designer", permission: "Viewer" },
];

const colors = { Owner: "orange", Contributor: "brand", Viewer: "gray" } as const;

const column = createDataTableColumns<Person>();
const columns = column.columns([
  column.accessor("name", {
    header: "Full Name",
    cell: ({ getValue }) => (
      <span className="flex items-center gap-2 whitespace-nowrap">
        <Avatar aria-hidden name={getValue()} />
        {getValue()}
      </span>
    ),
  }),
  column.accessor("title", { header: "Title" }),
  column.accessor("permission", {
    header: "Permission",
    cell: ({ getValue }) => <Tag color={colors[getValue()]}>{getValue()}</Tag>,
  }),
]);

export function Team() {
  const table = useDataTable({
    columns,
    data: people,
    initialState: { pagination: { pageIndex: 0, pageSize: 4 } },
  });
  return (
    <div className="flex w-full flex-col gap-4">
      <DataTable table={table} selectable getRowLabel={(person) => person.name} aria-label="Team" />
      <DataTablePagination table={table} />
    </div>
  );
}
```

</details>

### An agent that asks first

The components for AI products work with any AI service, and do not fetch or store anything.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/approval-dark.png">
  <img src=".github/readme/approval-light.png" alt="An approval that asks: Send the brief to Anna Berg? It shows the recipient, the subject and the attached file">
</picture>

<details>
<summary>Show the code</summary>

```tsx
import { Approval, ApprovalDetails } from "@brifl/react";
import { useState } from "react";

export function SendApproval() {
  const [status, setStatus] = useState<"pending" | "approved" | "rejected">("pending");
  return (
    <Approval
      className="max-w-120"
      title="Send the brief to Anna Berg?"
      status={status}
      approveLabel="Send brief"
      rejectLabel="Don’t send"
      outcome={status === "approved" ? "You approved this. The brief is on its way." : "You said no. Nothing was sent."}
      onApprove={() => setStatus("approved")}
      onReject={() => setStatus("rejected")}
    >
      <ApprovalDetails
        items={[
          ["To", "anna@studio-nord.example"],
          ["Subject", "Brief for your booking app"],
          ["Attached", "Booking app brief.pdf"],
        ]}
      />
    </Approval>
  );
}
```

</details>

Each [component page](https://briflui.dev/components) has more examples to try, with their code.

## Components

<table>
  <tr>
    <td><a href="https://briflui.dev/date-picker"><img src="apps/website/public/og/date-picker.png" alt="Date Picker"></a></td>
    <td><a href="https://briflui.dev/select"><img src="apps/website/public/og/select.png" alt="Select"></a></td>
    <td><a href="https://briflui.dev/dialog"><img src="apps/website/public/og/dialog.png" alt="Dialog"></a></td>
  </tr>
  <tr>
    <td><a href="https://briflui.dev/table"><img src="apps/website/public/og/table.png" alt="Table"></a></td>
    <td><a href="https://briflui.dev/toast"><img src="apps/website/public/og/toast.png" alt="Toast"></a></td>
    <td><a href="https://briflui.dev/navigation-menu"><img src="apps/website/public/og/navigation-menu.png" alt="Navigation Menu"></a></td>
  </tr>
  <tr>
    <td><a href="https://briflui.dev/message"><img src="apps/website/public/og/message.png" alt="Message"></a></td>
    <td><a href="https://briflui.dev/agent-steps"><img src="apps/website/public/og/agent-steps.png" alt="Agent Steps"></a></td>
    <td><a href="https://briflui.dev/pricing-card"><img src="apps/website/public/og/pricing-card.png" alt="Pricing Card"></a></td>
  </tr>
</table>

| | |
| --- | --- |
| **Forms** | [Autocomplete](https://briflui.dev/autocomplete), [Checkbox](https://briflui.dev/checkbox), [Combobox](https://briflui.dev/combobox), [Date Picker](https://briflui.dev/date-picker), [Form](https://briflui.dev/form), [Inline Edit](https://briflui.dev/inline-edit), [Input](https://briflui.dev/input), [Radio](https://briflui.dev/radio), [Rating](https://briflui.dev/rating), [Select](https://briflui.dev/select), [Slider](https://briflui.dev/slider), [Switch](https://briflui.dev/switch), [Time Picker](https://briflui.dev/time-picker) |
| **Actions and menus** | [Button](https://briflui.dev/button), [Context Menu](https://briflui.dev/context-menu), [Dropdown Menu](https://briflui.dev/dropdown-menu), [Menubar](https://briflui.dev/menubar), [Toggle](https://briflui.dev/toggle), [Toggle Group](https://briflui.dev/toggle-group), [Toolbar](https://briflui.dev/toolbar) |
| **Overlays** | [Alert Dialog](https://briflui.dev/alert-dialog), [Dialog](https://briflui.dev/dialog), [Drawer](https://briflui.dev/drawer), [Popover](https://briflui.dev/popover), [Preview Card](https://briflui.dev/preview-card), [Toast](https://briflui.dev/toast), [Tooltip](https://briflui.dev/tooltip) |
| **Navigation** | [Breadcrumb](https://briflui.dev/breadcrumb), [Navigation Menu](https://briflui.dev/navigation-menu), [Page Header](https://briflui.dev/page-header), [Pagination](https://briflui.dev/pagination), [Tabs](https://briflui.dev/tabs) |
| **Content** | [Accordion](https://briflui.dev/accordion), [Avatar](https://briflui.dev/avatar), [Badge](https://briflui.dev/badge), [Banner](https://briflui.dev/banner), [Card](https://briflui.dev/card), [Collapsible](https://briflui.dev/collapsible), [Comment](https://briflui.dev/comment), [Empty](https://briflui.dev/empty), [Meter](https://briflui.dev/meter), [Progress](https://briflui.dev/progress), [Scroll Area](https://briflui.dev/scroll-area), [Separator](https://briflui.dev/separator), [Skeleton](https://briflui.dev/skeleton), [Spinner](https://briflui.dev/spinner), [Table](https://briflui.dev/table), [Tag](https://briflui.dev/tag) |
| **AI products** | [Agent Steps](https://briflui.dev/agent-steps), [Approval](https://briflui.dev/approval), [Attachment](https://briflui.dev/attachment), [Conversation](https://briflui.dev/conversation), [Message](https://briflui.dev/message), [Prompt Input](https://briflui.dev/prompt-input), [Sources](https://briflui.dev/sources), [Suggested Edit](https://briflui.dev/suggested-edit), [Suggestion](https://briflui.dev/suggestion) |
| **Blocks** | [List Item](https://briflui.dev/list-item), [Pricing Card](https://briflui.dev/pricing-card), [Template Card](https://briflui.dev/template-card), [Create Dialog](https://briflui.dev/create-dialog) |

## Make it yours

Components take their colors from CSS variables. Set the ones you want to change after the import, for the light and the dark theme.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/themes-dark.png">
  <img src=".github/readme/themes-light.png" alt="The same card with a calendar in teal, purple and raspberry">
</picture>

```css
@import "tailwindcss";
@import "@brifl/react/theme.css";

:root {
  --primary: #0f766e;
  --primary-hover: #115e59;
  --primary-active-border: #042f2e;
  --accent: #f0fdfa;
  --accent-strong: #d5f5f0;
  --accent-foreground: #0f766e;
  --ring: #0f766e;
}

.dark {
  --primary: #0f7f76;
  --primary-hover: #0c6b63;
  --primary-active-border: #6fdccf;
  --accent: #172a2f;
  --accent-strong: #163b40;
  --accent-foreground: #6fdccf;
  --ring: #6fdccf;
}
```

To turn on the dark theme, add the class `dark` to the `html` element. [Theming](https://briflui.dev/theming) lists every variable, and shows how to follow the setting of the device.

## Good to know

- **Labels:** put every form control in a `Field` with a `FieldLabel`. A placeholder is not a label.
- **Icon buttons:** use `IconButton` with an `aria-label`.
- **Your own elements:** pass them to `render`, such as a router link. There is no `asChild`.
- **Colors:** use theme colors such as `bg-primary` and `text-muted-foreground`, so your own parts follow the theme too.
- **Look and layout:** use `className` for width and margins, and `variant`, `size` and the theme for the look.
- **Main action:** use one `primary` button per view, and `secondary` or `text` for the others.

## AI assistants

Teach Claude Code, Codex, Gemini CLI and others to build with brifl UI:

```sh
npx skills add ouzozcn/brifl-ui
```

The documentation is also in the package as Markdown, so an assistant reads the version you have installed. See [AI assistants](https://briflui.dev/ai) for all options.

## Updating

Versions before 1.0 can have breaking changes. The [changelog](https://briflui.dev/changelog) lists them, and says what to change in your code.

Coming from 0.1? Some components have new names: `Modal` is now `Dialog`, `CreateModal` is `CreateDialog`, `Range` is `Slider` and `Divider` is `Separator`. Their parts changed with them, such as `DialogContent`. The props stay the same.

## Help and contributing

- Ask a question or share an idea in [Discussions](https://github.com/ouzozcn/brifl-ui/discussions).
- Report a bug in [Issues](https://github.com/ouzozcn/brifl-ui/issues). For a security problem, follow the [security policy](SECURITY.md) instead.
- To change the code, start with the [contributing guide](CONTRIBUTING.md). It covers the setup, the checks and how to add a component.

To run the website and its examples on your computer, you need Node 22.13 or later and pnpm 10:

```sh
pnpm install
pnpm website     # http://localhost:5173
```

## License

The code is under the [MIT License](LICENSE). The icons are from [Phosphor](https://phosphoricons.com), also under the MIT License.
