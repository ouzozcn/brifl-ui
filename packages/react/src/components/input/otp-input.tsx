"use client";

import { OTPField } from "@base-ui/react/otp-field";
import { cn } from "cn";
import { Fragment, type ReactElement, useId } from "react";

import { fieldBox } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export interface OtpInputProps extends Omit<WithClassName<OTPField.Root.Props>, "children" | "render" | "length"> {
  /** How many characters the code has. */
  length?: number;
  /** Adds a gap after this many characters, such as 3 for a code like 123 456. */
  groupSize?: number;
  /** Called with the code when its last character is in. */
  onValueComplete?: OTPField.Root.Props["onValueComplete"];
  /** Names each box after the first, which has the name of the field. */
  getSlotLabel?: (position: number, length: number) => string;
}

/** A field for a code from an e-mail or an app. People can paste it, and phones can fill it in. */
export function OtpInput({
  length = 6,
  groupSize,
  getSlotLabel = (position, count) => `Character ${position} of ${count}`,
  className,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  ...props
}: OtpInputProps): ReactElement {
  const labelId = useId();
  return (
    <OTPField.Root
      data-slot="otp-input"
      length={length}
      {...props}
      aria-label={label}
      aria-labelledby={labelledBy}
      className={cn("flex w-fit max-w-full gap-2", className)}
    >
      {/* Base UI names the first box after a FieldLabel, but ignores its aria-label. */}
      {label && <span hidden id={labelId}>{label}</span>}
      {Array.from({ length }, (_, index) => (
        <Fragment key={index}>
          {groupSize && index > 0 && index % groupSize === 0 ? (
            <span aria-hidden data-slot="otp-input-gap" className="w-2 shrink-0" />
          ) : null}
          <OTPField.Input
            data-slot="otp-input-slot"
            aria-label={index > 0 ? getSlotLabel(index + 1, length) : undefined}
            aria-labelledby={index > 0 ? undefined : (labelledBy ?? (label && labelId))}
            className={cn(
              fieldBox,
              "h-12 w-10 min-w-0 shrink text-center font-medium tabular-nums sm:text-base",
              "not-data-disabled:not-focus:hover:border-foreground/70",
              "focus:border-ring focus:outline-1 focus:outline-ring",
              "data-invalid:border-destructive-strong data-invalid:focus:outline-destructive-strong",
              "data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-disabled data-disabled:text-muted-foreground",
            )}
          />
        </Fragment>
      ))}
    </OTPField.Root>
  );
}
