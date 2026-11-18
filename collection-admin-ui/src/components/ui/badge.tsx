import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/src/lib/utils"

const badgeVariants = cva(
  "wdr-rbbt-inline-flex wdr-rbbt-items-center wdr-rbbt-rounded-full wdr-rbbt-border wdr-rbbt-px-2.5 wdr-rbbt-py-0.5 wdr-rbbt-text-xs wdr-rbbt-font-semibold wdr-rbbt-transition-colors focus:wdr-rbbt-outline-none focus:wdr-rbbt-ring-2 focus:wdr-rbbt-ring-ring focus:wdr-rbbt-ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "wdr-rbbt-border-transparent wdr-rbbt-bg-primary wdr-rbbt-text-primary-foreground hover:wdr-rbbt-bg-primary/80",
        secondary:
          "wdr-rbbt-border-transparent wdr-rbbt-bg-secondary wdr-rbbt-text-secondary-foreground hover:wdr-rbbt-bg-secondary/80",
        destructive:
          "wdr-rbbt-border-transparent wdr-rbbt-bg-destructive wdr-rbbt-text-destructive-foreground hover:wdr-rbbt-bg-destructive/80",
        outline: "wdr-rbbt-text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
