import * as React from "react"
import * as SwitchPrimitives from "@radix-ui/react-switch"

import { cn } from "@/src/lib/utils"

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "wdr-rbbt-peer wdr-rbbt-inline-flex wdr-rbbt-h-6 wdr-rbbt-w-11 wdr-rbbt-shrink-0 wdr-rbbt-cursor-pointer wdr-rbbt-items-center wdr-rbbt-rounded-full wdr-rbbt-border-2 wdr-rbbt-border-transparent wdr-rbbt-transition-colors focus-visible:wdr-rbbt-outline-none focus-visible:wdr-rbbt-ring-2 focus-visible:wdr-rbbt-ring-ring focus-visible:wdr-rbbt-ring-offset-2 focus-visible:wdr-rbbt-ring-offset-background disabled:wdr-rbbt-cursor-not-allowed disabled:wdr-rbbt-opacity-50 data-[state=checked]:wdr-rbbt-bg-primary data-[state=unchecked]:wdr-rbbt-bg-input",
      className
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "wdr-rbbt-pointer-events-none wdr-rbbt-block wdr-rbbt-h-5 wdr-rbbt-w-5 wdr-rbbt-rounded-full wdr-rbbt-bg-background wdr-rbbt-shadow-lg wdr-rbbt-ring-0 wdr-rbbt-transition-transform data-[state=checked]:wdr-rbbt-translate-x-5 data-[state=unchecked]:wdr-rbbt-translate-x-0"
      )}
    />
  </SwitchPrimitives.Root>
))
Switch.displayName = SwitchPrimitives.Root.displayName

export { Switch }
