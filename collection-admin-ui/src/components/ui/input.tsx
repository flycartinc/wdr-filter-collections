import * as React from "react"

import { cn } from "@/src/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "wdr-rbbt-flex wdr-rbbt-h-10 wdr-rbbt-w-full wdr-rbbt-rounded-md wdr-rbbt-border wdr-rbbt-border-input wdr-rbbt-bg-background wdr-rbbt-px-3 wdr-rbbt-py-2 wdr-rbbt-text-sm wdr-rbbt-ring-offset-background file:wdr-rbbt-border-0 file:wdr-rbbt-bg-transparent file:wdr-rbbt-text-sm file:wdr-rbbt-font-medium placeholder:wdr-rbbt-text-muted-foreground focus-visible:wdr-rbbt-outline-none focus-visible:wdr-rbbt-ring-2 focus-visible:wdr-rbbt-ring-ring focus-visible:wdr-rbbt-ring-offset-2 disabled:wdr-rbbt-cursor-not-allowed disabled:wdr-rbbt-opacity-50",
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
