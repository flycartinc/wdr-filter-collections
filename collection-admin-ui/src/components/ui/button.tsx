import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/src/lib/utils"

const buttonVariants = cva(
  "wdr-rbbt-inline-flex wdr-rbbt-items-center wdr-rbbt-justify-center active:wdr-rbbt-brightness-95 !wdr-rbbt-transition-all wdr-rbbt-ease-in-out wdr-rbbt-duration-150 active:wdr-rbbt-scale-[0.95] wdr-rbbt-whitespace-nowrap wdr-rbbt-rounded-md wdr-rbbt-text-sm wdr-rbbt-font-medium wdr-rbbt-ring-offset-background wdr-rbbt-transition-colors focus-visible:wdr-rbbt-outline-none focus-visible:wdr-rbbt-ring-2 focus-visible:wdr-rbbt-ring-ring focus-visible:wdr-rbbt-ring-offset-2 disabled:wdr-rbbt-pointer-events-none disabled:wdr-rbbt-opacity-50",
  {
    variants: {
      variant: {
        default: "wdr-rbbt-bg-primary wdr-rbbt-text-primary-foreground hover:wdr-rbbt-bg-primary/90",
        destructive:
          "wdr-rbbt-bg-destructive wdr-rbbt-text-destructive-foreground hover:wdr-rbbt-bg-destructive/90",
        outline:
          "wdr-rbbt-border wdr-rbbt-border-input wdr-rbbt-bg-background hover:wdr-rbbt-bg-accent hover:wdr-rbbt-text-accent-foreground",
        secondary:
          "wdr-rbbt-bg-secondary wdr-rbbt-text-secondary-foreground hover:wdr-rbbt-bg-secondary/80",
        ghost: "hover:wdr-rbbt-bg-accent hover:wdr-rbbt-text-accent-foreground",
        link: "wdr-rbbt-text-primary wdr-rbbt-underline-offset-4 hover:wdr-rbbt-underline",
      },
      size: {
        default: "wdr-rbbt-h-10 wdr-rbbt-px-4 wdr-rbbt-py-2",
        sm: "wdr-rbbt-h-9 wdr-rbbt-rounded-md wdr-rbbt-px-3",
        lg: "wdr-rbbt-h-11 wdr-rbbt-rounded-md wdr-rbbt-px-8",
        icon: "wdr-rbbt-h-10 wdr-rbbt-w-10",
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
