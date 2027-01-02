export interface PlainPage {
  slug: string;
  title: string;
  description: string;
}

export interface Example {
  /** File name in `src/examples/<slug>/`, without the extension. */
  file: string;
  title: string;
  description?: string;
}

/** What the Accessibility tab of an example shows next to its measurements. */
export interface Accessibility {
  keyboard: [key: string, action: string][];
  yourPart: string[];
}

/** An exported component. Give a description only when its source has no comment. */
export type Part = string | { name: string; description: string };

/**
 * A component's page. Its folder `src/examples/<slug>/` also needs two files that are not listed here:
 * `demo.tsx`, the first example, and `usage.tsx`, the import with the smallest use of every main part.
 */
export interface ComponentPage extends PlainPage {
  /** What to know to use it well, one short sentence each. Names go between backticks. */
  guidelines: string[];
  keyboard?: [key: string, action: string][];
  /** What the developer has to do to keep it accessible, for the Accessibility tab. One or two short sentences each. */
  yourPart: string[];
  examples: Example[];
  /** Exported components, in the order of the API reference. */
  parts: Part[];
  /** Default values that the prop tables cannot read from the source. */
  defaults?: Record<string, string>;
  /** The Base UI component underneath. */
  baseUi?: string;
  /** Where props that are not in the tables go. By default the Base UI component, or the HTML element without one. */
  otherProps?: "element" | "none";
}

export const home: PlainPage = {
  slug: "",
  title: "brifl UI",
  description:
    "brifl UI is an open-source library of accessible React components and icons, built on Base UI and styled with Tailwind CSS.",
};

export const guides: PlainPage[] = [
  {
    slug: "installation",
    title: "Installation",
    description: "Add brifl UI to a React app, with or without Tailwind CSS.",
  },
  {
    slug: "theming",
    title: "Theming",
    description: "Change colors for a whole app, or for one part of it, with CSS variables.",
  },
  {
    slug: "ai",
    title: "AI assistants",
    description: "Help Claude, Codex, Gemini and other assistants design and build with brifl UI.",
  },
  {
    slug: "tech-stack",
    title: "Tech stack",
    description: "The tools that brifl UI is made with, and what each one does.",
  },
  {
    slug: "changelog",
    title: "Changelog",
    description: "What is new in each version of brifl UI, and what to change in your code when you update.",
  },
];

export const foundations: PlainPage[] = [
  {
    slug: "color",
    title: "Color",
    description: "The brifl UI palette, and how readable text is on each color. Select a color to copy it.",
  },
  {
    slug: "typography",
    title: "Typography",
    description: "Headings, body text and small print, set in Readex Pro.",
  },
  {
    slug: "icons",
    title: "Icons",
    description: "Over 1,500 icons from Phosphor, in six weights. Select an icon to copy its import.",
  },
];

export const gallery: PlainPage = {
  slug: "components",
  title: "Components",
  description: "Every component in the library, with live examples, code and props.",
};

export const generalComponents: ComponentPage[] = [
  {
    slug: "accordion",
    title: "Accordion",
    description: "A list of titles that open to show more, such as frequently asked questions.",
    guidelines: [
      "Use it when people need only some of the parts. When most people need all of them, show the text.",
      "`value` identifies each item. Put the ones that start open in `defaultValue`, which is a list.",
      "For one part that opens on its own, use a [Collapsible](/collapsible).",
    ],
    keyboard: [
      ["Tab", "Moves between the titles."],
      ["Enter, Space", "Opens or closes the part."],
    ],
    yourPart: [
      "Set `headingLevel` to the level that follows the heading above it. It is 3 unless you change it.",
      "Write titles that say what is inside. People decide by the title alone whether to open it.",
    ],
    parts: ["Accordion", "AccordionItem", "AccordionTrigger", "AccordionContent"],
    baseUi: "accordion",
    examples: [
      { file: "multiple", title: "Several open" },
      { file: "icons", title: "With icons", description: "The last item is disabled." },
    ],
  },
  {
    slug: "alert-dialog",
    title: "Alert Dialog",
    description: "Asks people to confirm something before it happens, such as deleting a file.",
    guidelines: [
      "Use it only for what is hard to undo. When people can undo it, do it at once and show a [Toast](/toast) with “Undo”.",
      "A click outside does not close it. For forms and other content, use a [Dialog](/dialog).",
      "`status` on `AlertDialogHeader` adds an orange or red icon.",
    ],
    keyboard: [
      ["Esc", "Closes the dialog without an answer."],
      ["Tab", "Moves through the dialog. Focus stays inside it."],
      ["Enter", "Chooses the answer that has the focus."],
    ],
    yourPart: [
      "Always add an `AlertDialogTitle` and an `AlertDialogDescription`. Screen readers say both when it opens.",
      "Put the safe answer first, because it gets the focus.",
      "Name the buttons after what they do, such as “Delete” instead of “Yes”.",
    ],
    parts: [
      "AlertDialog",
      "AlertDialogTrigger",
      "AlertDialogContent",
      "AlertDialogHeader",
      "AlertDialogTitle",
      "AlertDialogBody",
      "AlertDialogDescription",
      "AlertDialogFooter",
      "AlertDialogClose",
    ],
    baseUi: "alert-dialog",
    examples: [
      { file: "warning", title: "Warning" },
      { file: "controlled", title: "From a menu", description: "Without a trigger, set `open` yourself." },
    ],
  },
  {
    slug: "autocomplete",
    title: "Autocomplete",
    description: "A text field that suggests answers while people type.",
    guidelines: [
      "People can also type something that is not in the list. When they have to choose from it, use a [Combobox](/combobox).",
      "Give it a label with [Field](/form), or an `aria-label` on `AutocompleteInput`.",
    ],
    keyboard: [
      ["↓ ↑", "Moves through the suggestions."],
      ["Enter", "Fills in the suggestion."],
      ["Esc", "Closes the list."],
    ],
    yourPart: [
      "Name the field with a visible label in [Field](/form), or an `aria-label`. The placeholder is not a label.",
      "Do not count on people choosing a suggestion. They can type anything, so check the value and say what is wrong.",
    ],
    parts: [
      "Autocomplete",
      { name: "AutocompleteInput", description: "The text field." },
      "AutocompleteContent",
      { name: "AutocompleteItem", description: "One suggestion." },
      { name: "AutocompleteGroup", description: "Holds suggestions that belong together." },
      { name: "AutocompleteGroupLabel", description: "Names a group." },
    ],
    baseUi: "autocomplete",
    examples: [
      { file: "groups", title: "Groups", description: "`openOnInputClick` shows all suggestions before people type." },
    ],
  },
  {
    slug: "avatar",
    title: "Avatar",
    description: "Shows a person as a photo, their initials or a placeholder.",
    guidelines: [
      "Without a photo, the avatar shows initials from `name` and picks a color that stays the same for that name.",
      "When the name is written next to the avatar, add `aria-hidden` so screen readers do not read it twice.",
    ],
    yourPart: [
      "Always pass `name`. Screen readers read it instead of the photo or initials.",
      "Add `aria-hidden` when the name is written next to it, so it is not read twice.",
      "Do not let the color of an avatar mean something, because not everyone sees the difference.",
    ],
    parts: [{ name: "Avatar", description: "One person." }, "AvatarGroup"],
    baseUi: "avatar",
    otherProps: "element",
    examples: [
      { file: "variants", title: "Sizes and content", description: "A placeholder, initials or a photo, in three sizes." },
      { file: "name", title: "With name" },
      { file: "status", title: "With status" },
      { file: "group", title: "Group", description: "People over the `max` are counted at the end." },
    ],
  },
  {
    slug: "badge",
    title: "Badge",
    description: "Shows a small count, such as unread messages or changed lines.",
    guidelines: [
      "Put it next to text that says what is counted. A number alone means little to a screen reader.",
      "Counts above `max` are shortened, such as 999+.",
    ],
    yourPart: [
      "Write what is counted next to it. A screen reader reads only the number.",
      "When the count is on an icon button, put it in the button’s `aria-label`, such as “Messages, 12 unread”.",
    ],
    parts: ["Badge"],
    examples: [{ file: "variants", title: "Variants" }],
  },
  {
    slug: "banner",
    title: "Banner",
    description: "Shows a message about the page or the app, right where people work.",
    guidelines: [
      "Keep it to one sentence. Add a `title` only when people need more detail.",
      "Screen readers announce errors at once, and other messages when they are done speaking.",
      "`onClose` adds the close button. Your code removes the banner.",
    ],
    keyboard: [
      ["Tab", "Moves to the buttons."],
      ["Enter", "Activates the button."],
    ],
    yourPart: [
      "Do not close it on a timer. People need different amounts of time to read.",
      "Name the action in the button, such as “Undo”, so it makes sense without the message.",
      "After people close it, move the focus to a sensible place if it was inside.",
    ],
    parts: ["Banner"],
    examples: [
      { file: "status", title: "Status" },
      { file: "title", title: "With title" },
      { file: "actions", title: "With actions" },
    ],
  },
  {
    slug: "breadcrumb",
    title: "Breadcrumb",
    description: "Shows where a page is, with links to the pages above it.",
    guidelines: [
      "Leave it out when there are only one or two levels.",
      "For links from a router, pass its component through `render` on `BreadcrumbLink`.",
    ],
    keyboard: [
      ["Tab", "Moves to the next link."],
      ["Enter", "Opens the page."],
    ],
    yourPart: [
      "Use `BreadcrumbPage` for the current page. Screen readers then say where people are.",
      "Give a menu of hidden pages an `aria-label` that says what is in it.",
    ],
    parts: [
      "Breadcrumb",
      { name: "BreadcrumbItem", description: "One step." },
      { name: "BreadcrumbLink", description: "The link to a page above." },
      "BreadcrumbPage",
      "BreadcrumbMenuTrigger",
    ],
    examples: [
      { file: "icons", title: "With icons" },
      { file: "menu", title: "With menu", description: "Put pages that do not fit in a [Dropdown Menu](/dropdown-menu)." },
    ],
  },
  {
    slug: "button",
    title: "Button",
    description: "Triggers an action, such as saving a brief or opening a menu.",
    guidelines: [
      "Use one `primary` button per area, for the main action.",
      "`IconButton` has no visible text, so it always needs an `aria-label`.",
      "A `loading` button ignores clicks but keeps its width and the keyboard focus.",
    ],
    keyboard: [
      ["Tab", "Moves to the button. A disabled button is skipped."],
      ["Enter", "Activates the button."],
      ["Space", "Activates the button."],
    ],
    yourPart: [
      "Name the action in the label, such as “Save brief” instead of “OK”.",
      "Give every `IconButton` an `aria-label`.",
      "When `render` makes it a link, add `role=\"link\"`. Screen readers call it a button otherwise.",
      "Say near a disabled button why it is disabled, because the `Tab` key skips it.",
      "Check the contrast again when you change the theme colors.",
    ],
    parts: [
      { name: "Button", description: "A button with a text label." },
      { name: "IconButton", description: "A square button with only an icon." },
    ],
    defaults: { variant: '"primary"', size: '"md"', loading: "false" },
    baseUi: "button",
    otherProps: "element",
    examples: [
      { file: "variants", title: "Variants" },
      {
        file: "risky",
        title: "Risky steps",
        description: "`warning` and `destructive` confirm a risky step, usually in an [Alert Dialog](/alert-dialog).",
      },
      { file: "sizes", title: "Sizes" },
      { file: "icon", title: "With icon" },
      { file: "icon-only", title: "Icon only" },
      { file: "loading", title: "Loading", description: "Select the button to see it load for two seconds." },
      { file: "disabled", title: "Disabled" },
      { file: "link", title: "As a link", description: "Use `render` to give a link the look of a button." },
    ],
  },
  {
    slug: "card",
    title: "Card",
    description: "Groups what belongs to one thing, such as a brief and its actions.",
    guidelines: [
      "Set the heading level with `render` on `CardTitle`, so it fits the page around it.",
      "When the whole card is a link, do not put buttons or other links inside it.",
    ],
    keyboard: [
      ["Tab", "Moves to the link or button."],
      ["Enter", "Opens the link or activates the button."],
    ],
    yourPart: [
      "Set the heading level with `render` on `CardTitle`, so the headings of the page stay in order.",
      'Give buttons that repeat on every card a name of their own, such as `aria-label="Open Mobile App Design"`.',
      "When the whole card is a link, keep its text short. Screen readers read all of it as the name.",
    ],
    parts: [
      { name: "Card", description: "The box. `render` turns it into another element, such as a link." },
      "CardMedia",
      { name: "CardContent", description: "The area with the title and description." },
      { name: "CardTitle", description: "An `<h3>`. `render` changes the heading level." },
      { name: "CardDescription", description: "Quiet text under the title." },
      { name: "CardFooter", description: "A row for actions." },
    ],
    examples: [
      { file: "media", title: "With a colored strip" },
      { file: "link", title: "As a link", description: "The whole card is one link, and it lifts on hover." },
    ],
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    description: "Lets people select one or more options from a list.",
    guidelines: [
      "Give every checkbox a label. Wrapping it in `FieldLabel` also makes the text clickable.",
      "For a setting that applies at once, use a [Switch](/switch).",
    ],
    keyboard: [["Space", "Checks or clears the checkbox."]],
    yourPart: [
      "Give every checkbox a visible label. Wrap both in `FieldLabel`, so a click on the text works too.",
      "Name a group of checkboxes with a `FieldsetLegend`.",
    ],
    parts: [{ name: "Checkbox", description: "One option." }, "CheckboxGroup"],
    baseUi: "checkbox",
    examples: [
      { file: "states", title: "States" },
      { file: "group", title: "Select all", description: "A checkbox with `parent` checks and clears the others." },
    ],
  },
  {
    slug: "collapsible",
    title: "Collapsible",
    description: "Hides one part of a page behind a button.",
    guidelines: [
      "Use it for what few people need, such as advanced settings. For several parts in a row, use an [Accordion](/accordion).",
      "The trigger is a line of text with an arrow. Pass a [Button](/button) through `render` to change that.",
    ],
    keyboard: [["Enter, Space", "Opens or closes the part."]],
    yourPart: [
      "Say what the button shows, such as “Advanced settings” instead of “More”.",
      "Do not hide fields that people have to fill in.",
    ],
    parts: ["Collapsible", "CollapsibleTrigger", "CollapsibleContent"],
    baseUi: "collapsible",
    examples: [{ file: "button", title: "With a button" }],
  },
  {
    slug: "combobox",
    title: "Combobox",
    description: "A text field that finds options in a long list while people type.",
    guidelines: [
      "People have to choose an option from the list. When they can also write their own, use an [Autocomplete](/autocomplete).",
      "For a short list, use a [Select](/select). A `searchable` Select shows its search field only when it is open.",
      "The options can be texts, or objects with a `value` and a `label`.",
    ],
    keyboard: [
      ["↓ ↑", "Opens the list, and moves through it."],
      ["Enter", "Chooses the option."],
      ["Esc", "Closes the list."],
      ["Backspace", "Removes the last choice in an empty field, with `multiple`."],
      ["← →", "Moves between the choices, with `multiple`."],
    ],
    yourPart: [
      "Name the field with a visible label in [Field](/form), or an `aria-label`. The placeholder is not a label.",
      "Translate `clearLabel`, `openLabel` and `getRemoveLabel`. They name the buttons in the field.",
      "Say in `emptyMessage` what people can do when nothing matches.",
    ],
    parts: [
      "Combobox",
      "ComboboxInput",
      "ComboboxContent",
      "ComboboxItem",
      "ComboboxGroup",
      "ComboboxGroupLabel",
    ],
    baseUi: "combobox",
    examples: [
      { file: "multiple", title: "Several choices", description: "Each choice becomes a tag in the field." },
      { file: "groups", title: "Groups" },
    ],
  },
  {
    slug: "comment",
    title: "Comment",
    description: "Feedback from one person, with likes and replies.",
    guidelines: [
      "Links in `CommentText` get the brifl UI look, so a mention is a normal link.",
      "The component does not store anything. Save likes and replies in your own code.",
    ],
    keyboard: [
      ["Tab", "Moves to the next button."],
      ["Enter", "Likes the comment, or shows the replies."],
      ["Space", "Does the same."],
    ],
    yourPart: [
      "Pass the author’s name to `Avatar`, or hide the avatar when the name is next to it.",
      "Set `autoFocus` on `CommentReplyForm`, so the focus moves into the form when it opens.",
      "Write the time in words, such as “30 mins ago”, or add the full date in a `<time>`.",
    ],
    parts: [
      "Comment",
      { name: "CommentText", description: "What the person wrote." },
      { name: "CommentActions", description: "Holds the buttons under the text." },
      { name: "CommentLikeButton", description: "Likes the comment, or takes the like back." },
      { name: "CommentReplyButton", description: "Shows how many replies there are. Open the form with it." },
      "CommentReplyForm",
      "CommentReplies",
    ],
    baseUi: "collapsible",
    otherProps: "element",
    examples: [
      { file: "reply", title: "With replies", description: "Write a reply to see it under the comment." },
    ],
  },
  {
    slug: "context-menu",
    title: "Context Menu",
    description: "A list of actions that opens at the pointer on a right click.",
    guidelines: [
      "Offer the same actions somewhere else too, such as in a [Dropdown Menu](/dropdown-menu). Most people never find a context menu.",
      "Its items are those of the Dropdown Menu, such as `DropdownMenuItem` and `DropdownMenuSeparator`.",
      "Do not use it over text, because people expect to copy and look up words there.",
    ],
    keyboard: [
      ["Shift + F10", "Opens the menu of what has the focus. The menu key does the same."],
      ["↓ ↑", "Moves through the menu."],
      ["→ ←", "Opens and closes a submenu."],
      ["Enter", "Runs the action."],
      ["Esc", "Closes the menu."],
    ],
    yourPart: [
      "The area cannot get the focus by itself. Put something in it that can, such as a link or a button.",
      "Say what happens in each item, such as “Delete brief”.",
    ],
    parts: ["ContextMenu", "ContextMenuTrigger", "ContextMenuContent"],
    baseUi: "context-menu",
    examples: [],
  },
  {
    slug: "date-picker",
    title: "Date Picker",
    description: "Lets people choose a day, or a start and an end, from a calendar.",
    guidelines: [
      "Give it a label with [Field](/form), or an `aria-label`.",
      "For a birthday, a text field is quicker than going back through many years.",
      "A day is a `Date`. A range is `{ from: Date, to?: Date }`, and has no `to` until people choose the end.",
      "In a form, the value is sent as `2027-01-31`. A range is sent as `2027-01-04/2027-01-31`.",
    ],
    keyboard: [
      ["Arrow keys", "Move between days."],
      ["Page Up, Page Down", "Goes to the previous or next month."],
      ["Enter", "Chooses the day."],
      ["Esc", "Closes the calendar."],
    ],
    yourPart: [
      "Name the field with a visible label in [Field](/form), or an `aria-label`.",
      "When days are blocked, say which ones in the help text. People should not have to find out one by one.",
      "Set `locale` to the language of the page, so days and months are read in it.",
    ],
    parts: [
      "DatePicker",
      "DateRangePicker",
      {
        name: "Calendar",
        description:
          'The calendar on its own, with the same props as the pickers for its days. Add `mode="range"` for a start and an end.',
      },
    ],
    baseUi: "popover",
    otherProps: "none",
    examples: [
      { file: "range", title: "Start and end" },
      { file: "limits", title: "Limits", description: "`min`, `max` and `isDateDisabled` block days." },
      { file: "language", title: "Language", description: "`locale` translates months and days." },
      { file: "inline", title: "Without a field" },
    ],
  },
  {
    slug: "dialog",
    title: "Dialog",
    description: "Asks for attention before anything else on the page can be used.",
    guidelines: [
      "Always add a `DialogTitle`. Screen readers read it when the dialog opens.",
      "To confirm something risky, use an [Alert Dialog](/alert-dialog).",
      "Set `disablePointerDismissal` when a click outside could lose what people typed.",
    ],
    keyboard: [
      ["Esc", "Closes the dialog."],
      ["Tab", "Moves through the dialog. Focus stays inside it."],
    ],
    yourPart: [
      "Always add a `DialogTitle`. Screen readers say it when the dialog opens.",
      "Name the buttons after what they do, such as “Delete” instead of “Yes”.",
      "Open it only when people ask for it, not by itself.",
    ],
    parts: [
      "Dialog",
      "DialogTrigger",
      "DialogContent",
      { name: "DialogHeader", description: "The area at the top that holds the title." },
      "DialogTitle",
      "DialogMedia",
      "DialogBody",
      "DialogDescription",
      { name: "DialogFooter", description: "Holds the buttons." },
      "DialogClose",
    ],
    baseUi: "dialog",
    examples: [
      { file: "form", title: "With form" },
      { file: "media", title: "With picture" },
    ],
  },
  {
    slug: "drawer",
    title: "Drawer",
    description: "A side panel over the page, for tasks that need more room than a dialog.",
    guidelines: [
      "Always add a `DrawerTitle`. Screen readers read it when the drawer opens.",
      "It has no close button of its own. Put a `DrawerClose` in the header or footer, because not everyone finds the swipe or the Esc key.",
      "Change its size with a class on `DrawerContent`, such as `w-120`.",
    ],
    keyboard: [
      ["Esc", "Closes the drawer."],
      ["Tab", "Moves through the drawer. Focus stays inside it."],
    ],
    yourPart: [
      "Always add a `DrawerTitle`. Screen readers say it when the drawer opens.",
      "Put a visible button in it that closes it. Not everyone can swipe.",
      "Open it only when people ask for it, not by itself.",
    ],
    parts: [
      "Drawer",
      "DrawerTrigger",
      "DrawerContent",
      { name: "DrawerHeader", description: "The area at the top that holds the title." },
      "DrawerTitle",
      "DrawerBody",
      "DrawerDescription",
      { name: "DrawerFooter", description: "Holds the buttons." },
      "DrawerClose",
    ],
    baseUi: "drawer",
    examples: [{ file: "sides", title: "Sides", description: "It opens from the right unless you set `side`." }],
  },
  {
    slug: "dropdown-menu",
    title: "Dropdown Menu",
    description: "A list of actions that opens from a button.",
    guidelines: [
      "Use it for actions. To pick a value for a form, use a [Select](/select).",
      "Pass any button through `render` on `DropdownMenuTrigger`. An `IconButton` needs an `aria-label`.",
      "Put actions that remove something last, with the `destructive` variant.",
    ],
    keyboard: [
      ["Enter", "Opens the menu, or runs the action."],
      ["↓ ↑", "Moves through the menu."],
      ["→ ←", "Opens and closes a submenu."],
      ["Esc", "Closes the menu."],
    ],
    yourPart: [
      "Give the button text, or an `aria-label` when it only has an icon.",
      "Say what happens in each item, such as “Delete brief”. Red alone does not say that something is lost.",
      "Do not put fields in the menu. The arrow keys and letters move through it.",
    ],
    parts: [
      "DropdownMenu",
      { name: "DropdownMenuTrigger", description: "The button that opens the menu." },
      { name: "DropdownMenuContent", description: "The panel that holds the items." },
      "DropdownMenuItem",
      "DropdownMenuLinkItem",
      "DropdownMenuCheckboxItem",
      "DropdownMenuRadioGroup",
      { name: "DropdownMenuRadioItem", description: "One option of a radio group." },
      { name: "DropdownMenuGroup", description: "Holds items that belong together." },
      "DropdownMenuGroupLabel",
      { name: "DropdownMenuSeparator", description: "A line between items." },
      "DropdownMenuSub",
      { name: "DropdownMenuSubTrigger", description: "The item that opens a submenu." },
      { name: "DropdownMenuSubContent", description: "The panel of a submenu." },
    ],
    baseUi: "menu",
    examples: [
      { file: "variants", title: "Variants" },
      { file: "radio", title: "With one choice", description: "The button shows the chosen option." },
      { file: "checkboxes", title: "With checkboxes", description: "The menu stays open while you choose." },
      { file: "submenu", title: "Submenu and links" },
    ],
  },
  {
    slug: "empty",
    title: "Empty",
    description: "Fills a place that has nothing to show, and says why.",
    guidelines: [
      "Say what is missing and, when people can do something about it, add an `action`.",
    ],
    yourPart: [
      "Say what is missing in the text. Screen readers skip the picture.",
      'When a search or filter leaves nothing, announce it with `role="status"`, because the page changes without a sound.',
    ],
    parts: ["Empty"],
    examples: [
      { file: "variants", title: "Variants" },
      { file: "action", title: "With action" },
      { file: "icon", title: "With another icon" },
    ],
  },
  {
    slug: "form",
    title: "Form",
    description: "Connects each control with its label, help text and error.",
    guidelines: [
      "`Field` links the label, help text and error to the control, so screen readers read them together.",
      "Errors show when the form is submitted. `match` picks the message for each kind of error.",
      "Check each rule once. An empty `required` field that also fails `validate` shows both messages.",
      "`Form` does not submit while a rule of the browser fails, such as `required` or `type=\"email\"`. Give each of these rules a `FieldError`, or the field turns red without a reason.",
      "To write all checks yourself, use `<form noValidate>` instead of `Form`. Set `invalid` on each `Field`, and give its `FieldError` a `match` without a value.",
      "Pass errors from a server to `Form` through `errors`, by field name.",
      "`FieldLabel` and `FieldError` only work inside a `Field`. A `FieldDescription` can also describe a whole `Fieldset`.",
    ],
    keyboard: [
      ["Tab", "Moves to the next control."],
      ["Enter", "Submits the form from a text field."],
      ["Space", "Changes a checkbox, radio button or switch."],
    ],
    yourPart: [
      "Put every control in a `Field` with a `FieldLabel`, so its name, help text and error are read together.",
      "Say in the error how to fix it, such as “Enter an e-mail address with an @”.",
      "Name groups of checkboxes and radio buttons with a `FieldsetLegend`.",
      "Set `autoComplete` for names, addresses and e-mail, so browsers can fill them in.",
    ],
    parts: [
      "Form",
      "Field",
      "FieldLabel",
      "FieldDescription",
      "FieldError",
      "FieldItem",
      "Fieldset",
      { name: "FieldsetLegend", description: "The title of a fieldset." },
      "ChoiceField",
    ],
    baseUi: "field",
    examples: [
      { file: "states", title: "States" },
      { file: "validation", title: "Validation", description: "Submit the empty form to see the errors." },
      { file: "choices", title: "With checkboxes, radios and a switch" },
      { file: "boxed", title: "Boxed choices" },
      { file: "tags", title: "Tags" },
    ],
  },
  {
    slug: "inline-edit",
    title: "Inline Edit",
    description: "Text that turns into a field when people click it.",
    guidelines: [
      "Always set `aria-label`. It says what the text is about.",
      "`onValueChange` runs when people save, not while they type.",
    ],
    keyboard: [
      ["Enter", "Starts editing, then saves."],
      ["Esc", "Cancels."],
    ],
    yourPart: [
      "Always set `aria-label`. Screen readers read it before the text.",
      "When saving fails, say so in a [Banner](/banner). The text looks saved already.",
    ],
    parts: ["InlineEdit"],
    otherProps: "none",
    examples: [
      { file: "buttons", title: "Without buttons", description: "The text is saved as soon as people leave the field." },
      { file: "disabled", title: "Disabled" },
    ],
  },
  {
    slug: "input",
    title: "Input",
    description: "Lets people type text, on its own or joined with icons, text and buttons.",
    guidelines: [
      "Give each input a label with [Field](/form), or an `aria-label`. A placeholder is not a label.",
      "Set `maxLength` on the input as well when you show a `CharacterCount`.",
    ],
    keyboard: [
      ["Tab", "Moves to the field, then to its buttons."],
      ["↓ ↑", "Changes a number field by one step."],
    ],
    yourPart: [
      "Name each input with a visible label in [Field](/form), or an `aria-label`. A placeholder goes away as people type.",
      "Set `type` and `autoComplete`, so phones show the right keyboard and browsers can fill it in.",
      "Give each `InputGroupIconButton` an `aria-label`.",
      "Let people paste into every field, also passwords and codes.",
    ],
    parts: [
      { name: "Input", description: "A text field on its own." },
      { name: "Textarea", description: "A text field with several lines." },
      { name: "PasswordInput", description: "A password field with a button that shows the password." },
      "CharacterCount",
      "InputGroup",
      { name: "InputGroupInput", description: "The input inside a group." },
      { name: "InputGroupAddon", description: "An icon, text or counter inside a group." },
      "InputGroupSelectTrigger",
      "InputGroupButton",
      { name: "InputGroupIconButton", description: "An icon button that fills one end of the group." },
      "NumberInput",
      "OtpInput",
      "CodeInput",
    ],
    baseUi: "input",
    examples: [
      { file: "states", title: "States" },
      { file: "icon", title: "With icon" },
      { file: "addons", title: "With text on the sides" },
      { file: "select", title: "With select" },
      { file: "button", title: "With button" },
      { file: "password", title: "Password" },
      { file: "textarea", title: "Textarea" },
      { file: "count", title: "Character count" },
      { file: "number", title: "Numbers" },
      { file: "phone", title: "Phone number" },
      { file: "otp", title: "Verification code", description: "`OtpInput` moves on by itself, and takes a pasted code." },
      { file: "between", title: "Between two values" },
      { file: "code", title: "Code", description: "`highlight` colors the code. Without it, the code is white." },
    ],
  },
  {
    slug: "menubar",
    title: "Menubar",
    description: "A row of menus, like the one at the top of a desktop app.",
    guidelines: [
      "Use it in an editor or another app with many actions. For the links of a website, use a [Navigation Menu](/navigation-menu).",
      "Put a [Dropdown Menu](/dropdown-menu) in it for each menu, with a `MenubarTrigger` as its button.",
      "For actions that people need all the time, use a [Toolbar](/toolbar).",
    ],
    keyboard: [
      ["Tab", "Moves to the bar, and out of it."],
      ["→ ←", "Moves between the menus. An open menu makes room for the next one."],
      ["↓ ↑", "Opens a menu, and moves through it."],
      ["Enter", "Runs the action."],
      ["Esc", "Closes the menu."],
    ],
    yourPart: ["Name the bar with an `aria-label`.", "Use one word for each menu, such as “File” or “Edit”."],
    parts: ["Menubar", "MenubarTrigger"],
    baseUi: "menubar",
    examples: [],
  },
  {
    slug: "meter",
    title: "Meter",
    description: "Shows how much of something is used or reached, such as storage.",
    guidelines: [
      "Use it for an amount that goes up and down. For a task that gets done, use [Progress](/progress).",
      "`children` replaces the percentage, for example with “8 of 10 GB”. Set `aria-valuetext` to the same text.",
    ],
    yourPart: [
      "Give it a `label`, or an `aria-label` when there is no room for one.",
      "Say in the text what the color means, such as “almost full”.",
    ],
    parts: ["Meter"],
    baseUi: "meter",
    examples: [
      { file: "status", title: "Status" },
      { file: "plain", title: "Without a label" },
    ],
  },
  {
    slug: "navigation-menu",
    title: "Navigation Menu",
    description: "The main links of a website, where some open a panel with more links.",
    guidelines: [
      "Use it for links to pages. For actions, use a [Menubar](/menubar) or a [Dropdown Menu](/dropdown-menu).",
      "Panels open on hover and on a click. Set their width and columns with `className` on `NavigationMenuContent`.",
      "On phones, put the links in a [Drawer](/drawer) when they do not fit in one row.",
    ],
    keyboard: [
      ["Tab", "Moves to the next link, and into an open panel."],
      ["Enter", "Opens the panel, or follows the link."],
      ["→ ←", "Moves between the links in the bar."],
      ["Esc", "Closes the panel."],
    ],
    yourPart: [
      "Name it with an `aria-label`, such as “Main”. A page can have more than one navigation.",
      "Set `active` on the link of the current page.",
    ],
    parts: [
      "NavigationMenu",
      "NavigationMenuItem",
      "NavigationMenuTrigger",
      "NavigationMenuContent",
      "NavigationMenuLink",
    ],
    baseUi: "navigation-menu",
    examples: [],
  },
  {
    slug: "page-header",
    title: "Page Header",
    description: "The top of a page, with its title and main actions.",
    guidelines: [
      "Use it once per page. `PageHeaderTitle` is the `h1`.",
      "Keep one primary button, and put the rest in a menu.",
    ],
    keyboard: [
      ["Tab", "Moves to the next link or button."],
      ["Enter", "Opens the link or activates the button."],
    ],
    yourPart: [
      "Use one `PageHeaderTitle` per page, because it is the `h1`.",
      "Start the `<title>` of the page with the same words. Screen readers read it first.",
    ],
    parts: [
      "PageHeader",
      { name: "PageHeaderTitle", description: "The name of the page." },
      "PageHeaderActions",
    ],
    examples: [{ file: "title", title: "Without actions" }],
  },
  {
    slug: "pagination",
    title: "Pagination",
    description: "Moves through a long list, one page at a time.",
    guidelines: [
      "Pass `getHref` when each page has its own address, so that people can open it in a new tab.",
      "A [Table](/table) has its own `DataTablePagination`.",
    ],
    keyboard: [
      ["Tab", "Moves to the next page number."],
      ["Enter", "Goes to the page."],
    ],
    yourPart: [
      "After the page changes, move the focus to the top of the list, or announce the new page.",
      "When a page has two of them, give each its own `aria-label`.",
    ],
    parts: [
      "Pagination",
      "PaginationPageSize",
      "PaginationJumper",
    ],
    examples: [
      { file: "many", title: "Many pages" },
      { file: "size", title: "With rows per page" },
      { file: "jumper", title: "With a page field" },
      { file: "links", title: "With links" },
    ],
  },
  {
    slug: "popover",
    title: "Popover",
    description: "A small panel next to a button.",
    guidelines: [
      "Name it with a `PopoverTitle`, or an `aria-label` on `PopoverContent`.",
      "For a list of actions, use a [Dropdown Menu](/dropdown-menu). For a short hint, use a [Tooltip](/tooltip).",
    ],
    keyboard: [
      ["Enter", "Opens the panel."],
      ["Esc", "Closes it and goes back to the button."],
    ],
    yourPart: [
      "Name it with a `PopoverTitle`, or an `aria-label` on `PopoverContent`.",
      "Give the button that opens it text, or an `aria-label` when it only has an icon.",
      "Do not hide information in it that people need to finish a task.",
    ],
    parts: [
      "Popover",
      "PopoverTrigger",
      "PopoverContent",
      { name: "PopoverTitle", description: "The title. Screen readers read it when the panel opens." },
      { name: "PopoverDescription", description: "The text under the title." },
      "PopoverClose",
    ],
    baseUi: "popover",
    examples: [
      { file: "sides", title: "Sides" },
    ],
  },
  {
    slug: "preview-card",
    title: "Preview Card",
    description: "Shows what is behind a link while people point at it.",
    guidelines: [
      "It does not open on touch screens, so show nothing in it that the linked page does not have.",
      "For a few words about a button, use a [Tooltip](/tooltip). For buttons or fields in a panel, use a [Popover](/popover).",
      "It waits 600 ms before it opens, so it does not get in the way. Change that with `delay` on `PreviewCardTrigger`.",
    ],
    keyboard: [
      ["Tab", "Opens the card when its link gets the focus."],
      ["Enter", "Follows the link."],
      ["Esc", "Closes the card."],
    ],
    yourPart: [
      "Write a link text that is clear without the card. Screen readers do not read the card.",
      "Do not put links or buttons in the card, because the keyboard does not reach them.",
    ],
    parts: ["PreviewCard", "PreviewCardTrigger", "PreviewCardContent"],
    baseUi: "preview-card",
    examples: [],
  },
  {
    slug: "progress",
    title: "Progress",
    description: "Shows how far along something is.",
    guidelines: [
      "Always set `aria-label`, or `aria-labelledby`.",
      "When you cannot tell how long it takes, pass `null` as the value. For a short wait, use a [Spinner](/spinner).",
    ],
    yourPart: [
      "Always set `aria-label`, and say what is loading, such as “Upload”.",
      "When it ends or fails, say so in text too. Screen readers do not announce a changed bar by themselves.",
    ],
    parts: [
      "Progress",
      "ProgressCircle",
    ],
    baseUi: "progress",
    examples: [
      { file: "status", title: "Status" },
      { file: "unknown", title: "Unknown length" },
      { file: "circle", title: "Circle" },
    ],
  },
  {
    slug: "radio",
    title: "Radio",
    description: "Lets people select one option from a list.",
    guidelines: [
      "Name the group with an `aria-label` or a `FieldsetLegend`, and give every option a label.",
      "When people can pick more than one option, use a [Checkbox](/checkbox).",
    ],
    keyboard: [
      ["Tab", "Moves to the selected option."],
      ["Arrow keys", "Select the next or previous option."],
    ],
    yourPart: [
      "Name the group with a `FieldsetLegend`, or an `aria-label` on `RadioGroup`.",
      "Give every option a visible label. Wrap both in `FieldLabel`, so a click on the text works too.",
    ],
    parts: [
      { name: "RadioGroup", description: "Holds the selected value." },
      { name: "Radio", description: "One option." },
    ],
    baseUi: "radio-group",
    examples: [
      { file: "description", title: "With help text" },
      { file: "disabled", title: "Disabled option" },
    ],
  },
  {
    slug: "rating",
    title: "Rating",
    description: "Lets people say how much they like something.",
    guidelines: [
      "Ask the question in `aria-label`, or in a [Field](/form) label.",
      "Use `readOnly` to show a rating that people cannot change.",
    ],
    keyboard: [
      ["Arrow keys", "Choose a lower or higher rating."],
    ],
    yourPart: [
      "Ask the question in `aria-label`, or in a [Field](/form) label.",
      "Next to a rating that people cannot change, write the number too, such as “4 of 5”.",
    ],
    parts: [
      "Rating",
      "EmojiRating",
    ],
    baseUi: "radio-group",
    examples: [
      { file: "emoji", title: "Emoji" },
      { file: "states", title: "Read only and disabled" },
    ],
  },
  {
    slug: "scroll-area",
    title: "Scroll Area",
    description: "Scrolls its content, with thin scrollbars that look the same in every browser.",
    guidelines: [
      "Give it a height, such as `h-60`, or a largest one, such as `max-h-60`.",
      "Do not use it for a whole page. People expect the scrollbar of their browser there.",
      "Menus, dialogs and a [Conversation](/conversation) scroll on their own, so they do not need it.",
    ],
    keyboard: [
      ["Tab", "Moves to the area when there is something to scroll."],
      ["Arrow keys, Page Up, Page Down", "Scrolls."],
    ],
    yourPart: [
      "Name it with `aria-label`, because the keyboard can move to it.",
      "Let the last visible row be cut off, so people see that there is more.",
    ],
    parts: ["ScrollArea"],
    baseUi: "scroll-area",
    examples: [{ file: "horizontal", title: "Sideways" }],
  },
  {
    slug: "select",
    title: "Select",
    description: "Lets people choose one or more options from a list.",
    guidelines: [
      "Give it a label with [Field](/form), or an `aria-label` on `SelectTrigger`.",
      "Pass `items` when values and labels differ, so the closed select shows the label.",
      "Use `searchable` for long lists. It searches the text of the options. When people know what they look for, a [Combobox](/combobox) is quicker. For two or three options, a [Radio](/radio) group is quicker.",
      "It is as wide as the place it is in. Next to other controls, give `SelectTrigger` a width, such as `w-48`, or use `secondary`.",
    ],
    keyboard: [
      ["Enter", "Opens the list, or chooses the option."],
      ["↓ ↑", "Moves through the options."],
      ["A–Z", "Jumps to the option that starts with what you type."],
      ["Esc", "Closes the list."],
    ],
    yourPart: [
      "Name it with a visible label in [Field](/form), or an `aria-label` on `SelectTrigger`. The placeholder is not a label.",
      "Do not open another page as soon as people choose. With the keyboard, they may still be looking.",
    ],
    parts: [
      "Select",
      "SelectTrigger",
      "SelectContent",
      { name: "SelectItem", description: "One option." },
      { name: "SelectGroup", description: "Holds options that belong together." },
      { name: "SelectGroupLabel", description: "Names a group." },
      { name: "SelectSeparator", description: "A line between options." },
    ],
    baseUi: "select",
    examples: [
      {
        file: "variants",
        title: "Variants",
        description: "`secondary` has no outline until it is used, and is only as wide as its value.",
      },
      { file: "filters", title: "Filters", description: "Above a list, next to a search field." },
      { file: "multiple", title: "Multiple", description: "Each choice becomes a tag that can be removed." },
      { file: "checkboxes", title: "With checkboxes" },
      { file: "radio", title: "With radio buttons" },
      { file: "search", title: "With search" },
      { file: "groups", title: "Groups" },
      { file: "field", title: "In a form" },
    ],
  },
  {
    slug: "separator",
    title: "Separator",
    description: "Separates content with a thin line.",
    guidelines: ["A vertical separator takes the height of its container, so give that container a height."],
    yourPart: [
      "Do not use it as the only sign that a new part starts. Add a heading when the part has a topic.",
    ],
    parts: [{ name: "Separator", description: "The line, with an optional label in the middle." }],
    baseUi: "separator",
    examples: [{ file: "orientation", title: "Orientation" }],
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    description: "Holds the place of content while it loads.",
    guidelines: [
      "Match the size and shape of the real content, so the page does not jump.",
      "Screen readers skip it. Put `aria-busy` on the area that is loading.",
    ],
    yourPart: [
      "Put `aria-busy` on the area while it loads, and remove it when the content is there.",
      "Announce a long wait with a [Spinner](/spinner), because screen readers skip the skeleton.",
    ],
    parts: ["Skeleton"],
    examples: [{ file: "card", title: "Card" }],
  },
  {
    slug: "slider",
    title: "Slider",
    description: "Lets people pick a number, or two, by moving a handle.",
    guidelines: [
      "Use it when a rough value is enough. For an exact one, use a [NumberInput](/input).",
      "Show the value next to it when people need to know it.",
    ],
    keyboard: [
      ["→ ←", "Changes the value by one step."],
      ["Page Up, Page Down", "Changes it by a larger step."],
      ["Home, End", "Goes to the lowest or highest value."],
    ],
    yourPart: [
      "Name it with `aria-label`. With two handles, name each with `thumbLabels`.",
      "Show the value as text next to it.",
      "When people need an exact number, offer a [NumberInput](/input) too. A handle is hard to place.",
    ],
    parts: ["Slider"],
    baseUi: "slider",
    examples: [
      { file: "two", title: "Two handles", description: "`thumbLabels` names each handle." },
      { file: "disabled", title: "Disabled" },
    ],
  },
  {
    slug: "spinner",
    title: "Spinner",
    description: "Shows that something is loading.",
    guidelines: [
      "Set `label` to say what is loading. Screen readers read it, and it is not visible.",
      "Inside a button, use the `loading` prop of [Button](/button).",
    ],
    yourPart: [
      "Set `label` to what is loading, such as “Loading answers”.",
      "Put text next to it when the wait is longer than a few seconds.",
    ],
    parts: ["Spinner"],
    examples: [
      { file: "sizes", title: "Sizes" },
      { file: "color", title: "Color", description: "The spinner takes the text color." },
    ],
  },
  {
    slug: "switch",
    title: "Switch",
    description: "Switches one setting on or off. It is exported as `Switch`.",
    guidelines: [
      "Use it for settings that apply at once. In a form with a submit button, use a [Checkbox](/checkbox).",
      "Give it a label that stays the same when it is on and off.",
    ],
    keyboard: [["Space", "Turns it on or off."], ["Enter", "Turns it on or off."]],
    yourPart: [
      "Give it a visible label. Wrap both in `FieldLabel`, so a click on the text works too.",
      "Keep the label the same when it is on and off. Screen readers already say the state.",
      "Say so when a change could not be saved, and turn it back.",
    ],
    parts: [{ name: "Switch", description: "The control." }],
    baseUi: "switch",
    examples: [
      { file: "controlled", title: "Controlled" },
      { file: "disabled", title: "Disabled" },
    ],
  },
  {
    slug: "table",
    title: "Table",
    description: "Shows rows of data that people can sort, search, filter and select.",
    guidelines: [
      "`useDataTable` takes the same options as [TanStack Table](https://tanstack.com/table), and returns its table with every method.",
      "Create the columns outside the component, so that they stay the same between renders.",
      "For a few rows that never change, use the plain `Table`.",
    ],
    keyboard: [
      ["Enter", "Sorts by the column in focus."],
      ["↓ ↑", "On a handle in the column settings, moves the column."],
    ],
    yourPart: [
      "Name the table with `aria-label`.",
      "Set `getRowLabel` when rows can be selected, so each checkbox says which row it is for.",
      "Give buttons in a row a name with the row in it, such as “Actions for Clara Schmidt”.",
      "Do not let color alone show a state. The text of a [Tag](/tag) says it too.",
    ],
    parts: [
      "DataTable",
      "DataTableSearch",
      { name: "DataTablePagination", description: "Moves through the pages of the table." },
      "ColumnList",
      "Table",
      { name: "TableHeader", description: "The gray row at the top." },
      { name: "TableBody", description: "Holds the rows." },
      { name: "TableRow", description: "One row." },
      "TableHead",
      { name: "TableCell", description: "One value." },
    ],
    otherProps: "element",
    examples: [
      { file: "full", title: "With search, filter and column settings" },
      { file: "plain", title: "Plain table" },
      { file: "columns", title: "Column settings on their own", description: "`lockable` lets people keep a column in its place." },
    ],
  },
  {
    slug: "tabs",
    title: "Tabs",
    description: "Organizes content within one page.",
    guidelines: [
      "Name the list with an `aria-label` on `TabsList`.",
      "Use links instead when each view has its own address.",
      "The list scrolls sideways when the tabs do not fit.",
      "A closed panel is removed, with what people typed in it. Add `keepMounted` to a `TabPanel` with a form, so that it stays.",
    ],
    keyboard: [
      ["→ ←", "Moves between tabs. In vertical tabs, use ↓ and ↑."],
      ["Enter", "Shows the tab."],
      ["Tab", "Moves into the content."],
    ],
    yourPart: [
      "Name the list with an `aria-label` on `TabsList`.",
      "Keep the labels short and different from each other.",
      "Do not hide an error in a closed tab. Say on the tab that something is wrong.",
    ],
    parts: [
      "Tabs",
      "TabsList",
      { name: "Tab", description: "Shows the panel with the same `value`." },
      { name: "TabPanel", description: "The content of one tab." },
    ],
    baseUi: "tabs",
    examples: [
      { file: "icons", title: "With icons", description: "The last tab is disabled." },
      { file: "vertical", title: "Vertical" },
    ],
  },
  {
    slug: "tag",
    title: "Tag",
    description: "Labels things so they are easy to group, recognize and find.",
    guidelines: [
      "Use `StatusTag` for the state of something. Its icon means the color is not the only sign.",
      "When the label is not plain text, set `removeLabel` to name the remove button.",
    ],
    keyboard: [
      ["Tab", "Moves to the link or remove button."],
      ["Enter", "Opens the link or removes the tag."],
    ],
    yourPart: [
      "Do not let the color alone say what a tag means. Use words, or a `StatusTag` with its icon.",
      "Set `removeLabel` when the label is not plain text, so the button says what it removes.",
      "After people remove a tag, move the focus to the next one or to the field.",
    ],
    parts: [{ name: "Tag", description: "A label, which can be a link or have a remove button." }, "StatusTag"],
    examples: [
      { file: "colors", title: "Colors" },
      { file: "status", title: "Status" },
      { file: "removable", title: "Removable" },
      { file: "link", title: "As a link" },
    ],
  },
  {
    slug: "time-picker",
    title: "Time Picker",
    description: "Lets people choose an hour and a minute.",
    guidelines: [
      "Give it a label with [Field](/form), or an `aria-label`.",
      "The value is always in 24 hours, such as `15:40`, also when people see AM and PM.",
    ],
    keyboard: [
      ["↓ ↑", "Changes the hour or minute."],
      ["Tab", "Goes to the next column."],
      ["Esc", "Closes the list."],
    ],
    yourPart: [
      "Name it with a visible label in [Field](/form), or an `aria-label`.",
      "When only some times work, say which ones in the help text.",
    ],
    parts: ["TimePicker"],
    baseUi: "radio-group",
    otherProps: "none",
    examples: [
      { file: "hours", title: "24 hours" },
      { file: "steps", title: "Fewer minutes" },
      { file: "date", title: "With a date" },
    ],
  },
  {
    slug: "toast",
    title: "Toast",
    description: "A short message in the corner that says what just happened.",
    guidelines: [
      "Put one `Toaster` in the app. Then call `toast` from anywhere, also outside React components.",
      "`toast.success`, `toast.error`, `toast.warning` and `toast.info` add an icon. `toast.promise` follows a task until it is done.",
      "A toast closes after 5 seconds, or 10 with an action. An error stays until people close it. Change that with `timeout`.",
      "For something people have to read or act on, use a [Banner](/banner) or an [Alert Dialog](/alert-dialog).",
    ],
    keyboard: [
      ["F6", "Moves to the messages and back."],
      ["Tab", "Moves between the messages and their buttons."],
      ["Esc", "Closes the message that has the focus."],
    ],
    yourPart: [
      "Say what happened in the text. Screen readers do not read the icon.",
      "Offer the action in another place too, because the message goes away.",
      "Keep it to one short sentence. The time stops while people point at it, but not everyone does.",
    ],
    parts: [
      "Toaster",
      {
        name: "toast",
        description:
          "Shows a message and returns its id. The first argument is the text. The second can have `description`, `action` with a `label` and `onClick`, `timeout` in milliseconds, `id` and `onClose`. `toast.close(id)` closes it.",
      },
    ],
    baseUi: "toast",
    otherProps: "none",
    examples: [
      { file: "status", title: "Status" },
      { file: "action", title: "With action" },
      { file: "promise", title: "Following a task", description: "The message changes when the promise is done." },
    ],
  },
  {
    slug: "toggle",
    title: "Toggle",
    description: "A button that stays pressed until people press it again.",
    guidelines: [
      "Use it for something that is on or off in a view, such as a grid or a favorite. For a setting, use a [Switch](/switch).",
      "For several that belong together, use a [Toggle Group](/toggle-group).",
    ],
    keyboard: [["Enter, Space", "Presses or releases it."]],
    yourPart: [
      "Give it text, or an `aria-label` when it only has an icon.",
      "Keep the name the same when it is pressed. Screen readers already say “pressed”.",
    ],
    parts: ["Toggle"],
    baseUi: "toggle",
    examples: [
      { file: "variants", title: "Variants and sizes" },
      { file: "disabled", title: "Disabled" },
    ],
  },
  {
    slug: "toggle-group",
    title: "Toggle Group",
    description: "A row of buttons to choose how something is shown, such as by day or by week.",
    guidelines: [
      "`value` is always a list, also when only one can be pressed.",
      "Pressing the chosen one again leaves none. To keep one, ignore an empty list in `onValueChange`, as in the first example.",
      "To switch between parts of a page, use [Tabs](/tabs). In a form, use a [Radio](/radio).",
    ],
    keyboard: [
      ["Tab", "Moves to the group."],
      ["→ ←", "Moves between the buttons."],
      ["Enter, Space", "Presses or releases a button."],
    ],
    yourPart: [
      "Name the group with `aria-label`.",
      "Give every button text, or an `aria-label` when it only has an icon.",
    ],
    parts: ["ToggleGroup", "ToggleGroupItem"],
    baseUi: "toggle-group",
    examples: [{ file: "multiple", title: "Several pressed" }],
  },
  {
    slug: "toolbar",
    title: "Toolbar",
    description: "A bar of controls that work on the same thing, such as a text.",
    guidelines: [
      "Use it for three or more controls. The Tab key stops at it once, which helps only when there are several.",
      "Put toggles that share a value in a [Toggle Group](/toggle-group), and use `ToolbarToggle` for the buttons in it.",
      "Use one text field at most, and put it last, because it needs the arrow keys itself.",
    ],
    keyboard: [
      ["Tab", "Moves to the bar, and out of it."],
      ["→ ←", "Moves between the controls."],
      ["Home, End", "Goes to the first or last control."],
    ],
    yourPart: [
      "Name the bar, and each group in it, with `aria-label`.",
      "Give every button with only an icon an `aria-label`.",
    ],
    parts: [
      "Toolbar",
      "ToolbarButton",
      "ToolbarToggle",
      "ToolbarLink",
      "ToolbarInput",
      "ToolbarGroup",
      "ToolbarSeparator",
    ],
    baseUi: "toolbar",
    examples: [{ file: "controls", title: "With a choice and a field" }],
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    description: "Explains something in a few words on hover or keyboard focus.",
    guidelines: [
      "Tooltips do not open on touch screens, so never put needed information in one.",
      "Screen readers read the tooltip after the name of the button. An `IconButton` still needs its own `aria-label`.",
      "Wrap the app in one `TooltipProvider`, so moving between tooltips has no delay.",
    ],
    keyboard: [["Tab", "Opens the tooltip when its button gets focus."], ["Esc", "Closes the tooltip."]],
    yourPart: [
      "Never put needed information in it. It does not open on touch screens.",
      "Put it on something that can have the focus, such as a button, so it also opens with the keyboard.",
      "Still give an `IconButton` its own `aria-label`.",
    ],
    parts: [
      { name: "Tooltip", description: "Wraps the element that opens it." },
      { name: "TooltipProvider", description: "Shares the opening delay between tooltips." },
    ],
    baseUi: "tooltip",
    otherProps: "none",
    examples: [
      { file: "variants", title: "Variants" },
      { file: "icon-button", title: "On an icon button" },
      { file: "sides", title: "Sides" },
    ],
  },
];

/** For apps where people work with an assistant or an agent. */
export const aiComponents: ComponentPage[] = [
  {
    slug: "agent-steps",
    title: "Agent Steps",
    description: "Shows what an agent is doing, in one line that opens to every step.",
    guidelines: [
      "While the agent works, `title` says what it does now. Afterwards it says what it did, such as “Read 4 files”.",
      "Write the steps for the person who reads them. “Read the kick-off notes” helps, and the name of a function does not.",
      "Use `AgentStepList` on its own for a plan that always stays open.",
      "It shows what you pass to it. Update the steps when your agent reports them.",
    ],
    keyboard: [["Enter", "Shows or hides the steps."], ["Space", "Does the same."]],
    yourPart: [
      "When a step fails, say why and what people can do, in the children of `AgentStep`.",
      "Translate `statusLabel` when your app is not in English. Screen readers read it instead of the icon.",
    ],
    parts: ["AgentSteps", "AgentStepList", "AgentStep"],
    baseUi: "collapsible",
    examples: [
      { file: "error", title: "With an error" },
      { file: "plan", title: "Plan", description: "`AgentStepList` without the line that opens it." },
    ],
  },
  {
    slug: "approval",
    title: "Approval",
    description: "Stops an agent until a person says yes or no.",
    guidelines: [
      "Ask before a step that sends, buys, publishes or deletes something. Do not ask for steps that are easy to undo, or people stop reading.",
      "Write the title as a question with real names and numbers, and say on the button what happens, such as “Send brief”.",
      "Show the values that the agent will use in `ApprovalDetails`, not a summary of them.",
      "The card only asks. Your server has to hold the step until the answer arrives, and check that this person may approve it.",
      "For a question that your own app asks, use an [Alert Dialog](/alert-dialog).",
    ],
    keyboard: [["Tab", "Moves to the next button."], ["Enter", "Presses the button."], ["Space", "Does the same."]],
    yourPart: [
      "Do not move the focus to the card. People may be typing, and could approve it by accident. Screen readers read the title when it appears.",
      "Keep the answered card in the conversation with its `status` and `outcome`, so people can look up what they agreed to.",
      "When an answer has a time limit, say so, and give people enough time.",
    ],
    parts: ["Approval", "ApprovalDetails"],
    otherProps: "element",
    examples: [
      { file: "risky", title: "Risky step", description: "For something that cannot be undone." },
      { file: "options", title: "With an option", description: "`loading` blocks both buttons while the step starts." },
      { file: "answered", title: "Answered" },
    ],
  },
  {
    slug: "attachment",
    title: "Attachment",
    description: "A file that goes with a message.",
    guidelines: [
      "Use it in the `attachments` of a [Prompt Input](/prompt-input), and in a [Message](/message).",
      "It only shows the file. Choosing and uploading it is up to your app.",
      "For a picture, pass a small version as `icon`, such as `<img src={url} alt=\"\" />`.",
    ],
    keyboard: [["Enter", "Removes the file, on its remove button."], ["Space", "Does the same."]],
    yourPart: [
      "Say in `detail` what went wrong, such as “Larger than 50 MB”. The red box alone does not say it.",
      "After a file is removed, move the focus to the text field or the next file.",
    ],
    parts: ["AttachmentList", "Attachment"],
    otherProps: "element",
    examples: [{ file: "status", title: "Status" }],
  },
  {
    slug: "conversation",
    title: "Conversation",
    description: "Holds the messages between a person and an assistant, and scrolls them.",
    guidelines: [
      "Give it a height, or put it in a flex column with a height, above a [Prompt Input](/prompt-input).",
      "It follows a reply while it is written. When people scroll up it stays where they are, and shows a button to the newest message.",
      "It works with any AI service. Keep the messages in your app, and render a [Message](/message) for each.",
    ],
    keyboard: [["↓ ↑", "Scrolls the messages."], ["Home, End", "Goes to the first or the newest message."]],
    yourPart: [
      "Each message starts with a hidden `h3`. Put an `h2` above the conversation, such as its title.",
      "Leave the focus in the text field when a reply arrives.",
    ],
    parts: ["Conversation"],
    otherProps: "element",
    examples: [
      { file: "follow", title: "Following a reply", description: "Select “Reply again”, then scroll up while the reply is written." },
    ],
  },
  {
    slug: "message",
    title: "Message",
    description: "One message from a person or an assistant.",
    guidelines: [
      "`MessageText` styles the HTML inside it. Turn Markdown from a model into elements with a renderer that removes unsafe HTML.",
      "Set `streaming` from the moment people send their message, so that the dot shows before the first words arrive.",
      "When a reply stops early, keep what was written and say why below it. Use a [Banner](/banner) for an error.",
      "For feedback between people, use a [Comment](/comment).",
    ],
    yourPart: [
      "Set `streaming` to `false` when the reply is complete. Screen readers hear when it starts and ends, not every word.",
      "Give every button in `MessageActions` an `aria-label`.",
      "Set `author` to the name of your assistant. Screen readers read it above each message.",
    ],
    parts: ["Message", "MessageText", "MessageActions"],
    otherProps: "element",
    examples: [
      { file: "streaming", title: "Streaming", description: "Before the first words, and while the reply is written." },
      { file: "formatting", title: "Formatting", description: "Headings, lists, tables, links and code." },
      { file: "files", title: "With a file" },
    ],
  },
  {
    slug: "prompt-input",
    title: "Prompt Input",
    description: "Where people write to an assistant.",
    guidelines: [
      "It grows with the text, up to 240 px.",
      "Set `running` while a reply is written. The send button becomes a stop button, and people can already type the next message.",
      "On phones, Enter starts a new line, because their keyboards have no Shift + Enter.",
      "For other long text, use the `Textarea` of [Input](/input).",
    ],
    keyboard: [
      ["Enter", "Sends the message."],
      ["Shift + Enter", "Starts a new line."],
      ["Tab", "Moves to the buttons below the text."],
    ],
    yourPart: [
      "Name the field with an `aria-label`. The placeholder is not a label.",
      "Give every button in `tools` an `aria-label`, or visible text.",
      "Make `onStop` stop the reply at once, and keep what was already written.",
    ],
    parts: ["PromptInput"],
    otherProps: "element",
    examples: [
      { file: "running", title: "Stopping a reply", description: "Send the message, then stop it." },
      { file: "files", title: "With a file and tools" },
    ],
  },
  {
    slug: "sources",
    title: "Sources",
    description: "Shows what a reply is based on, next to the sentence and at its end.",
    guidelines: [
      "Put a `Citation` right after the sentence, without a space before it.",
      "Quote the words that support the sentence, so people can check it without opening the source.",
      "The order of the sources in `SourceList` gives them their numbers. Use the same numbers in `Citation`.",
      "Only show sources that the assistant really used. Check links from a model before you show them.",
    ],
    keyboard: [["Enter", "Opens the quote."], ["Space", "Does the same."], ["Esc", "Closes the quote."]],
    yourPart: [
      "Give each source a title that makes sense on its own. Screen readers read it with the number.",
      "Do not count on people opening a citation. List every source in `SourceList` too.",
    ],
    parts: ["Citation", "SourceList", "Source"],
    baseUi: "popover",
    otherProps: "none",
    examples: [{ file: "plain", title: "Without links", description: "For sources that people cannot open." }],
  },
  {
    slug: "suggested-edit",
    title: "Suggested Edit",
    description: "A change to a text that people accept or discard.",
    guidelines: [
      "Use it where an assistant changes text outside a chat, such as in an editor or a form.",
      "Pass the whole old and new text. It marks the words that changed by itself.",
      "Show one paragraph at a time. A long text with many changes is hard to read.",
      "Change the real text only in `onAccept`, and let people undo it.",
    ],
    keyboard: [["Tab", "Moves to the next button."], ["Enter", "Presses the button."], ["Space", "Does the same."]],
    yourPart: [
      "Say in `title` what changes, such as “Shorter goal”, so people can tell several edits apart.",
      "Translate `removedLabel` and `addedLabel` when your app is not in English. Screen readers read them before each change.",
    ],
    parts: ["SuggestedEdit"],
    otherProps: "element",
    examples: [{ file: "field", title: "In a form", description: "The field only changes when people accept the edit." }],
  },
  {
    slug: "suggestion",
    title: "Suggestion",
    description: "A request that people can send without typing it.",
    guidelines: [
      "Show three or four before the first message, or one to three after a reply.",
      "Word it as the person would say it, such as “Write a brief from my notes”.",
      "Put the text in the [Prompt Input](/prompt-input) when people may want to change it. Send it right away when they will not.",
    ],
    keyboard: [["Tab", "Moves to the next suggestion."], ["Enter", "Uses it."], ["Space", "Does the same."]],
    yourPart: [
      "When the suggestions go away after a click, move the focus to the text field.",
      "Write the whole request in the text. An icon alone does not say enough.",
    ],
    parts: ["SuggestionList", "Suggestion"],
    otherProps: "element",
    examples: [{ file: "prompt", title: "With a prompt input", description: "A suggestion fills in the text, so people can change it first." }],
  },
];

/** Larger pieces, made of the components above. */
export const blocks: ComponentPage[] = [
  {
    slug: "list-item",
    title: "List Item",
    description: "One row of a list, with a picture, a title and actions.",
    guidelines: [
      "Use it for things that people open, choose or act on. To compare values in columns, use a [Table](/table).",
      "Pass a link or a button to `render` on `ListItemTitle`, and a click anywhere on the row uses it.",
      "Use `plain` inside a panel that already has a border, such as a Popover.",
      "On a pastel color, give the icon `text-brifl-ink`, so it is easy to see.",
    ],
    keyboard: [
      ["Tab", "Moves to the next row that people can open, and to the buttons in it."],
      ["Enter", "Opens the row or activates the button."],
    ],
    yourPart: [
      "Put every `ListItem` in a `List`, so screen readers say how many there are.",
      'Give buttons that repeat on every row a name of their own, such as `aria-label="Connect Calendar"`.',
      "Give a logo or picture an empty `alt` when the title says the same.",
    ],
    parts: [
      "List",
      "ListItem",
      "ListItemMedia",
      "ListItemContent",
      "ListItemTitle",
      "ListItemDescription",
      "ListItemActions",
    ],
    defaults: { "List.variant": '"card"' },
    otherProps: "element",
    examples: [
      { file: "selectable", title: "Selectable", description: "A click anywhere on a row selects it. The menu button works on its own." },
      { file: "picker", title: "In a popover", description: "A search field, tabs and a `plain` list make a picker." },
    ],
  },
  {
    slug: "pricing-card",
    title: "Pricing Card",
    description: "One plan, with its price and what it includes.",
    guidelines: [
      "Put the cards in a grid. They get the same height, and their prices and buttons line up.",
      "Use a `primary` button for the plan you recommend, and `secondary` for the others.",
      "Start the list with what the plan adds, such as “Everything in Free, plus:”.",
    ],
    keyboard: [
      ["Tab", "Moves to the button."],
      ["Enter", "Activates the button."],
    ],
    yourPart: [
      "Set `headingLevel`, so the headings of the page stay in order.",
      "Name the plan in its button, such as “Upgrade to Pro”. “Upgrade” alone does not say which plan.",
      "Write the currency and the period, so the price makes sense when people hear it.",
    ],
    parts: ["PricingCard"],
    otherProps: "element",
    examples: [{ file: "plans", title: "Plans", description: "Three cards, with a switch for monthly or yearly prices." }],
  },
  {
    slug: "template-card",
    title: "Template Card",
    description: "Something people can start from, such as a template for a form.",
    guidelines: [
      "Say in the description when to use the template, in one sentence.",
      "Put the cards in a grid. They get the same height, and their buttons line up.",
      "To choose a template in a dialog, use a [Create Dialog](/create-dialog). It is made of these cards.",
    ],
    keyboard: [
      ["Tab", "Moves to the next button."],
      ["Enter", "Activates the button."],
    ],
    yourPart: [
      "Set `headingLevel`, so the headings of the page stay in order.",
      'Give buttons that repeat on every card a name of their own, such as `aria-label="Use template: UX audit brief"`.',
    ],
    parts: ["TemplateCard"],
    otherProps: "element",
    examples: [{ file: "gallery", title: "Gallery", description: "The cards share the width, and go under each other on a phone." }],
  },
  {
    slug: "create-dialog",
    title: "Create Dialog",
    description: "Starts something new, from scratch or from a template.",
    guidelines: [
      "Use it when people create the same kind of thing again and again, such as a form or a project.",
      "Keep the names of templates short, and say in the description when to use them.",
      "For a few templates, pass `categories={[]}` to hide the categories.",
      "For any other dialog, use a [Dialog](/dialog).",
    ],
    keyboard: [
      ["Tab", "Moves through the choices, the categories, the search field and the templates."],
      ["Enter", "Uses the button that has the focus."],
      ["Esc", "Closes the dialog."],
    ],
    yourPart: [
      "After people choose, move the focus to what you created, or open its page.",
      "Translate the labels, such as `searchLabel` and `getResultsText`, when the app is not in English.",
    ],
    parts: ["CreateDialog"],
    otherProps: "none",
    examples: [{ file: "templates", title: "Only templates", description: "Without `onStartBlank` and `onPreview`, and with no categories." }],
  },
];

export const components = [...generalComponents, ...aiComponents, ...blocks];

/** The sidebar, and the order of the previous and next links. */
export const sections: { title: string; pages: PlainPage[] }[] = [
  { title: "Get started", pages: guides },
  { title: "Foundations", pages: foundations },
  { title: "Components", pages: generalComponents },
  { title: "AI products", pages: aiComponents },
  { title: "Blocks", pages: blocks },
];

export const allPages: PlainPage[] = [home, gallery, ...sections.flatMap(({ pages }) => pages)];

export function getPage(slug: string) {
  const page = allPages.find((other) => other.slug === slug);
  if (!page) throw new Error(`No page ${slug}`);
  return page;
}

/** The id of a heading, for links to it. */
export function getId(title: string) {
  return title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-");
}
