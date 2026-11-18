import * as React from "react"
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog"

import { cn, getWdrV3PortalContainer } from "@/src/lib/utils"
import { buttonVariants } from "@/src/components//ui/button"

const AlertDialog = AlertDialogPrimitive.Root

const AlertDialogTrigger = AlertDialogPrimitive.Trigger

const AlertDialogPortal = AlertDialogPrimitive.Portal

const AlertDialogOverlay = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Overlay
    className={cn(
      "wdr-rbbt-fixed wdr-rbbt-inset-0 wdr-rbbt-z-50 wdr-rbbt-bg-black/80 wdr-rbbt- data-[state=open]:wdr-rbbt-animate-in data-[state=closed]:wdr-rbbt-animate-out data-[state=closed]:wdr-rbbt-fade-out-0 data-[state=open]:wdr-rbbt-fade-in-0",
      className
    )}
    {...props}
    ref={ref}
  />
))
AlertDialogOverlay.displayName = AlertDialogPrimitive.Overlay.displayName

const AlertDialogContent = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>
>(({ className, ...props }, ref) => (
  <AlertDialogPortal container={getWdrV3PortalContainer() ?? undefined}>
    <AlertDialogOverlay />
    <AlertDialogPrimitive.Content
      ref={ref}
      className={cn(
        "wdr-rbbt-fixed wdr-rbbt-left-[50%] wdr-rbbt-top-[50%] wdr-rbbt-z-50 wdr-rbbt-grid wdr-rbbt-w-full wdr-rbbt-max-w-lg wdr-rbbt-translate-x-[-50%] wdr-rbbt-translate-y-[-50%] wdr-rbbt-gap-4 wdr-rbbt-border wdr-rbbt-bg-background wdr-rbbt-p-6 wdr-rbbt-shadow-lg wdr-rbbt-duration-200 data-[state=open]:wdr-rbbt-animate-in data-[state=closed]:wdr-rbbt-animate-out data-[state=closed]:wdr-rbbt-fade-out-0 data-[state=open]:wdr-rbbt-fade-in-0 data-[state=closed]:wdr-rbbt-zoom-out-95 data-[state=open]:wdr-rbbt-zoom-in-95 data-[state=closed]:wdr-rbbt-slide-out-to-left-1/2 data-[state=closed]:wdr-rbbt-slide-out-to-top-[48%] data-[state=open]:wdr-rbbt-slide-in-from-left-1/2 data-[state=open]:wdr-rbbt-slide-in-from-top-[48%] sm:wdr-rbbt-rounded-lg",
        className
      )}
      {...props}
    />
  </AlertDialogPortal>
))
AlertDialogContent.displayName = AlertDialogPrimitive.Content.displayName

const AlertDialogHeader = ({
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
AlertDialogHeader.displayName = "AlertDialogHeader"

const AlertDialogFooter = ({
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
AlertDialogFooter.displayName = "AlertDialogFooter"

const AlertDialogTitle = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Title
    ref={ref}
    className={cn("wdr-rbbt-text-lg wdr-rbbt-font-semibold", className)}
    {...props}
  />
))
AlertDialogTitle.displayName = AlertDialogPrimitive.Title.displayName

const AlertDialogDescription = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Description
    ref={ref}
    className={cn("wdr-rbbt-text-sm wdr-rbbt-text-muted-foreground", className)}
    {...props}
  />
))
AlertDialogDescription.displayName =
  AlertDialogPrimitive.Description.displayName

const AlertDialogAction = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Action>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Action
    ref={ref}
    className={cn(buttonVariants(), className)}
    {...props}
  />
))
AlertDialogAction.displayName = AlertDialogPrimitive.Action.displayName

const AlertDialogCancel = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Cancel>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Cancel
    ref={ref}
    className={cn(
      buttonVariants({ variant: "outline" }),
      "wdr-rbbt-mt-2 sm:wdr-rbbt-mt-0",
      className
    )}
    {...props}
  />
))
AlertDialogCancel.displayName = AlertDialogPrimitive.Cancel.displayName

export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
}
