import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"

import { cn } from "@/src/lib/utils"

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      "wdr-rbbt-peer wdr-rbbt-h-4 wdr-rbbt-w-4 wdr-rbbt-shrink-0 wdr-rbbt-rounded-sm wdr-rbbt-border wdr-rbbt-border-primary wdr-rbbt-ring-offset-background focus-visible:wdr-rbbt-outline-none focus-visible:wdr-rbbt-ring-2 focus-visible:wdr-rbbt-ring-ring focus-visible:wdr-rbbt-ring-offset-2 disabled:wdr-rbbt-cursor-not-allowed disabled:wdr-rbbt-opacity-50 data-[state=checked]:wdr-rbbt-bg-primary data-[state=checked]:wdr-rbbt-text-primary-foreground data-[state=indeterminate]:wdr-rbbt-bg-primary data-[state=indeterminate]:wdr-rbbt-text-primary-foreground",
      className
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator
      className={cn("wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-text-current")}
    >
      {props.checked === "indeterminate" ? (
        <span className="wdr-rbbt-block wdr-rbbt-h-[2px] wdr-rbbt-w-2 wdr-rbbt-rounded-sm wdr-rbbt-bg-current" aria-hidden />
      ) : (
        <i className="wdr wdrf-tick wdr-rbbt-h-4 wdr-rbbt-w-4" aria-hidden />
      )}
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
))
Checkbox.displayName = CheckboxPrimitive.Root.displayName

export { Checkbox }
