import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/src/lib/utils"

const buttonVariants = cva(
  "wdr-rbbt-inline-flex wdr-rbbt-items-center wdr-rbbt-justify-center active:wdr-rbbt-brightness-95 !wdr-rbbt-transition-all wdr-rbbt-ease-in-out wdr-rbbt-duration-150 active:wdr-rbbt-scale-[0.95] wdr-rbbt-whitespace-nowrap wdr-rbbt-rounded-control wdr-rbbt-text-sm wdr-rbbt-font-medium wdr-rbbt-transition-colors focus-visible:wdr-rbbt-outline-none focus-visible:wdr-rbbt-shadow-focus disabled:wdr-rbbt-pointer-events-none disabled:wdr-rbbt-opacity-50",
  {
    variants: {
      variant: {
        default: "wdr-rbbt-bg-ink wdr-rbbt-text-white hover:wdr-rbbt-bg-ink-hover",
        destructive:
          "wdr-rbbt-bg-danger wdr-rbbt-text-white hover:wdr-rbbt-brightness-95",
        outline:
          "wdr-rbbt-border wdr-rbbt-border-border-strong wdr-rbbt-bg-surface wdr-rbbt-text-fg hover:wdr-rbbt-bg-subtle",
        secondary:
          "wdr-rbbt-border wdr-rbbt-border-border-strong wdr-rbbt-bg-surface wdr-rbbt-text-fg hover:wdr-rbbt-bg-subtle",
        ghost: "wdr-rbbt-text-fg-muted hover:wdr-rbbt-bg-subtle",
        link: "wdr-rbbt-text-link wdr-rbbt-underline-offset-4 hover:wdr-rbbt-text-link-hover hover:wdr-rbbt-underline",
      },
      size: {
        default: "wdr-rbbt-h-10 wdr-rbbt-px-4",
        /* header bar buttons */
        header: "wdr-rbbt-h-[38px] wdr-rbbt-px-4",
        /* buttons that sit inside a row (filter row, empty state) */
        row: "wdr-rbbt-h-9 wdr-rbbt-rounded-row wdr-rbbt-px-3 wdr-rbbt-text-xs",
        sm: "wdr-rbbt-h-8 wdr-rbbt-px-3",
        lg: "wdr-rbbt-h-11 wdr-rbbt-px-5",
        icon: "wdr-rbbt-h-8 wdr-rbbt-w-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
