import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { OtpInput } from ".";
import { Field, FieldDescription, FieldError, FieldLabel } from "../field";

const meta = {
  title: "Components/OTP Input",
  component: OtpInput,
  decorators: [
    (Story, { parameters }) =>
      parameters.withoutField ? (
        <Story />
      ) : (
        <Field name="code">
          <FieldLabel>Code</FieldLabel>
          <Story />
          <FieldDescription>We sent it to your e-mail address.</FieldDescription>
        </Field>
      ),
  ],
} satisfies Meta<typeof OtpInput>;

export default meta;
type Story = StoryObj<typeof meta>;

/** New in code: Figma has no page for codes. The boxes are those of Input. */
export const Default: Story = {
  args: { onValueComplete: fn() },
  play: async ({ canvas, args }) => {
    const first = canvas.getByRole("textbox", { name: "Code" });
    await expect(canvas.getAllByRole("textbox")).toHaveLength(6);
    await userEvent.click(first);
    await userEvent.keyboard("12a3");
    // Letters do not count, and the focus moves on by itself.
    await expect(canvas.getByRole("textbox", { name: "Character 4 of 6" })).toHaveFocus();
    await userEvent.keyboard("456");
    await expect(args.onValueComplete).toHaveBeenCalledWith("123456", expect.anything());
  },
};

export const Paste: Story = {
  args: { groupSize: 3 },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("textbox", { name: "Code" }));
    await userEvent.paste("987 654");
    const values = canvas.getAllByRole<HTMLInputElement>("textbox").map(({ value }) => value);
    await expect(values.join("")).toBe("987654");
  },
};

export const Invalid: Story = {
  decorators: [
    (Story) => (
      <Field name="code" invalid>
        <FieldLabel>Code</FieldLabel>
        <Story />
        <FieldError match>This code is not right.</FieldError>
      </Field>
    ),
  ],
  render: () => <OtpInput length={4} defaultValue="1234" />,
};

export const Disabled: Story = { args: { disabled: true, defaultValue: "123" } };

export const WithoutVisibleLabel: Story = {
  parameters: { withoutField: true },
  render: () => (
    <div className="flex flex-col gap-4">
      <OtpInput aria-label="Code from the app" />
      <h2 id="code-from-e-mail">Code from the e-mail</h2>
      <OtpInput aria-labelledby="code-from-e-mail" />
    </div>
  ),
  play: async ({ canvas }) => {
    for (const name of ["Code from the app", "Code from the e-mail"]) {
      await expect(canvas.getByRole("group", { name })).toBeVisible();
      await expect(canvas.getByRole("textbox", { name })).toBeVisible();
    }
  },
};
