import * as React from "react"

import { cn } from "@/src/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, onWheel, ...props }, ref) => {
    return (
      <input
        type={type}
        // A focused number input takes the wheel and changes its own value, so a
        // scroll over the page silently edits a quantity. Blurring on wheel is how
        // the editors have always guarded this; doing it here covers every field,
        // including the ones that forgot (bulk Min Qty, simple BOGO Customer Buys).
        onWheel={(event) => {
          if (type === "number") (event.target as HTMLInputElement)?.blur();
          onWheel?.(event);
        }}
        className={cn(
          // h40/r8/#d5d7db per the design tokens. `!min-h-10` is required
          // because wp-admin's forms.css sets min-height on every text input,
          // which outranks a plain height class.
          "wdr-rbbt-flex wdr-rbbt-h-10 !wdr-rbbt-min-h-10 wdr-rbbt-w-full !wdr-rbbt-rounded-control !wdr-rbbt-border !wdr-rbbt-border-border-strong wdr-rbbt-bg-surface wdr-rbbt-px-3 wdr-rbbt-text-sm wdr-rbbt-text-fg file:wdr-rbbt-border-0 file:wdr-rbbt-bg-transparent file:wdr-rbbt-text-sm file:wdr-rbbt-font-medium placeholder:wdr-rbbt-text-placeholder focus:!wdr-rbbt-border-2 focus:!wdr-rbbt-border-ink focus:!wdr-rbbt-shadow-none focus:!wdr-rbbt-outline-none disabled:wdr-rbbt-cursor-not-allowed disabled:wdr-rbbt-opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
