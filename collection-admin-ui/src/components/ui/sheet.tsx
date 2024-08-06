import * as React from "react"
import * as SheetPrimitive from "@radix-ui/react-dialog"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"

import { cn } from "@/src/lib/utils"

const Sheet = SheetPrimitive.Root

const SheetTrigger = SheetPrimitive.Trigger

const SheetClose = SheetPrimitive.Close

const SheetPortal = SheetPrimitive.Portal

const SheetOverlay = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Overlay
    className={cn(
      "wdr-rbbt-fixed wdr-rbbt-inset-0 wdr-rbbt-z-50 wdr-rbbt-bg-black/80 wdr-rbbt- data-[state=open]:wdr-rbbt-animate-in data-[state=closed]:wdr-rbbt-animate-out data-[state=closed]:wdr-rbbt-fade-out-0 data-[state=open]:wdr-rbbt-fade-in-0",
      className
    )}
    {...props}
    ref={ref}
  />
))
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName

const sheetVariants = cva(
  "wdr-rbbt-fixed wdr-rbbt-z-50 wdr-rbbt-gap-4 wdr-rbbt-bg-background wdr-rbbt-p-6 wdr-rbbt-shadow-lg wdr-rbbt-transition wdr-rbbt-ease-in-out data-[state=open]:wdr-rbbt-animate-in data-[state=closed]:wdr-rbbt-animate-out data-[state=closed]:wdr-rbbt-duration-300 data-[state=open]:wdr-rbbt-duration-500",
  {
    variants: {
      side: {
        top: "wdr-rbbt-inset-x-0 wdr-rbbt-top-0 wdr-rbbt-border-b data-[state=closed]:wdr-rbbt-slide-out-to-top data-[state=open]:wdr-rbbt-slide-in-from-top",
        bottom:
          "wdr-rbbt-inset-x-0 wdr-rbbt-bottom-0 wdr-rbbt-border-t data-[state=closed]:wdr-rbbt-slide-out-to-bottom data-[state=open]:wdr-rbbt-slide-in-from-bottom",
        left: "wdr-rbbt-inset-y-0 wdr-rbbt-left-0 wdr-rbbt-h-full wdr-rbbt-w-3/4 wdr-rbbt-border-r data-[state=closed]:wdr-rbbt-slide-out-to-left data-[state=open]:wdr-rbbt-slide-in-from-left sm:wdr-rbbt-max-w-sm",
        right:
          "wdr-rbbt-inset-y-0 wdr-rbbt-right-0 wdr-rbbt-h-full wdr-rbbt-w-3/4 wdr-rbbt- wdr-rbbt-border-l data-[state=closed]:wdr-rbbt-slide-out-to-right data-[state=open]:wdr-rbbt-slide-in-from-right sm:wdr-rbbt-max-w-sm",
      },
    },
    defaultVariants: {
      side: "right",
    },
  }
)

interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content>,
    VariantProps<typeof sheetVariants> {}

const SheetContent = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Content>,
  SheetContentProps
>(({ side = "right", className, children, ...props }, ref) => (
  <SheetPortal>
    <SheetOverlay />
    <SheetPrimitive.Content
      ref={ref}
      className={cn(sheetVariants({ side }), className)}
      {...props}
    >
      {children}
      <SheetPrimitive.Close className="wdr-rbbt-absolute wdr-rbbt-right-4 wdr-rbbt-top-4 wdr-rbbt-rounded-sm wdr-rbbt-opacity-70 wdr-rbbt-ring-offset-background wdr-rbbt-transition-opacity hover:wdr-rbbt-opacity-100 focus:wdr-rbbt-outline-none focus:wdr-rbbt-ring-2 focus:wdr-rbbt-ring-ring focus:wdr-rbbt-ring-offset-2 disabled:wdr-rbbt-pointer-events-none data-[state=open]:wdr-rbbt-bg-secondary">
        <X className="wdr-rbbt-h-4 wdr-rbbt-w-4" />
        <span className="wdr-rbbt-sr-only">Close</span>
      </SheetPrimitive.Close>
    </SheetPrimitive.Content>
  </SheetPortal>
))
SheetContent.displayName = SheetPrimitive.Content.displayName

const SheetHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-space-y-2 wdr-rbbt-text-center sm:wdr-rbbt-text-left",
      className
    )}
    {...props}
  />
)
SheetHeader.displayName = "SheetHeader"

const SheetFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "wdr-rbbt-flex wdr-rbbt-flex-col-reverse sm:wdr-rbbt-flex-row sm:wdr-rbbt-justify-end sm:wdr-rbbt-space-x-2",
      className
    )}
    {...props}
  />
)
SheetFooter.displayName = "SheetFooter"

const SheetTitle = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Title
    ref={ref}
    className={cn("wdr-rbbt-text-lg wdr-rbbt-font-semibold wdr-rbbt-text-foreground", className)}
    {...props}
  />
))
SheetTitle.displayName = SheetPrimitive.Title.displayName

const SheetDescription = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Description
    ref={ref}
    className={cn("wdr-rbbt-text-sm wdr-rbbt-text-muted-foreground", className)}
    {...props}
  />
))
SheetDescription.displayName = SheetPrimitive.Description.displayName

export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
