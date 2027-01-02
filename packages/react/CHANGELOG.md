# @brifl/react

## 0.2.1

### Patch Changes

- 7ec39eb: `OtpInput` now names its first box when you use `aria-label` or `aria-labelledby`. Before, screen readers only got a name from a `FieldLabel`.

## 0.2.0

### Minor Changes

- f4a8e97: **Breaking:** Some components have new names, to match Base UI and shadcn/ui. Change the names in your code. The props stay the same.
  
  - `Modal` is now `Dialog`. This includes its parts, so `ModalContent` is now `DialogContent`.
  - `CreateModal` is now `CreateDialog`.
  - `Range` is now `Slider`.
  - `Divider` is now `Separator`.
  
  If you select components by `data-slot` in your CSS, change those names too, such as `modal-content` to `dialog-content`.
- 3836969: Five new components:
  
  - **Combobox:** a text field that finds options while people type. With `multiple`, each choice becomes a tag.
  - **Context Menu:** a list of actions that opens on a right click or a long press. It takes the items of `DropdownMenu`.
  - **Menubar:** a row of menus, like the one at the top of a desktop app.
  - **Navigation Menu:** the main links of a website, with panels for more links.
  - **Preview Card:** shows what is behind a link while people point at it.
- b856ce8: Four new components:
  
  - **Toast:** short messages about what just happened. Put one `Toaster` in the app, and call `toast("Saved")` from anywhere.
  - **Alert Dialog:** asks people to confirm something risky. Unlike a Dialog, a click outside does not close it.
  - **Accordion:** a list of titles that open to show more.
  - **Collapsible:** hides one part of a page behind a button.
- bae5d46: Six new components:
  
  - **Toggle:** a button that stays pressed until people press it again. For a setting, keep using `Switch`.
  - **Toggle Group:** a row of toggles, with one or several pressed.
  - **Toolbar:** a bar of controls that is one stop for the Tab key.
  - **Meter:** shows how much of something is used, such as storage.
  - **Scroll Area:** scrolls its content, with the same thin scrollbars in every browser.
  - **OTP Input:** a field for a verification code. People can paste it, and phones can fill it in.

### Patch Changes

- 5f7ba19: `Empty` now works in React Server Components, such as in the Next.js App Router. Before, it stopped the build.

## 0.1.0

### Minor Changes

- The first release of brifl UI: React components built on Base UI and Tailwind CSS.
  
  - **Forms:** Autocomplete, Checkbox, Date Picker, Field, Inline Edit, Input, Radio, Range, Rating, Select, Switch and Time Picker.
  - **Actions and menus:** Button, Dropdown Menu, Drawer, Modal, Popover and Tooltip.
  - **Navigation:** Breadcrumb, Page Header, Pagination and Tabs.
  - **Content:** Avatar, Badge, Banner, Card, Comment, Divider, Empty, Progress, Skeleton, Spinner, Table and Tag.
  - **AI products:** Conversation, Message, Prompt Input, Attachment, Agent Steps, Approval, Sources, Suggestion and Suggested Edit.
  - **Blocks:** List Item, Pricing Card, Template Card and Create Modal, which are larger pieces made of several components.
  - **Styles:** a light and a dark theme for Tailwind CSS 4, or a ready-made stylesheet for apps without Tailwind.
  - **Accessibility:** designed for WCAG 2.2 level AA, with automatic checks on every component, and made for small and touch screens too.
  - **Documentation:** every page is included as Markdown in `dist/docs`, so AI assistants can read it.
