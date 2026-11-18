import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"

import { cn, getWdrV3PortalContainer } from "@/src/lib/utils"

const Dialog = DialogPrimitive.Root

const DialogTrigger = DialogPrimitive.Trigger

const DialogPortal = DialogPrimitive.Portal

const DialogClose = DialogPrimitive.Close

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "wdr-rbbt-fixed wdr-rbbt-inset-0 wdr-rbbt-z-50 wdr-rbbt-bg-black/80 wdr-rbbt- data-[state=open]:wdr-rbbt-animate-in data-[state=closed]:wdr-rbbt-animate-out data-[state=closed]:wdr-rbbt-fade-out-0 data-[state=open]:wdr-rbbt-fade-in-0",
      className
    )}
    {...props}
  />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

type DialogContentProps = React.ComponentPropsWithoutRef<
  typeof DialogPrimitive.Content
> & {
  showCloseButton?: boolean
}

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  DialogContentProps
>(
  (
    {
      className,
      children,
      showCloseButton = true,
      onInteractOutside,
      onPointerDownOutside,
      onFocusOutside,
      ...props
    },
    ref
  ) => (
  <DialogPortal container={getWdrV3PortalContainer() ?? undefined}>
    <DialogOverlay />
    {/* Centered by a flex frame, not by translate (transform breaks position:fixed
        for portaled children such as react-select menus) and not by
        inset-0 + m-auto + h-fit (WebKit resolves that height to ~0 and the dialog
        collapses to its footer). The frame ignores pointer events so clicks
        around the panel still reach the overlay and dismiss. */}
    <div className="wdr-rbbt-fixed wdr-rbbt-inset-0 wdr-rbbt-z-50 wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-p-4 wdr-rbbt-pointer-events-none">
      <DialogPrimitive.Content
        ref={ref}
        data-wdr-dialog-content="true"
        className={cn(
          "wdr-rbbt-pointer-events-auto wdr-rbbt-relative wdr-rbbt-grid wdr-rbbt-w-full wdr-rbbt-max-w-lg wdr-rbbt-max-h-[90vh] wdr-rbbt-gap-4 wdr-rbbt-overflow-y-auto wdr-rbbt-border wdr-rbbt-bg-background wdr-rbbt-p-6 wdr-rbbt-shadow-lg wdr-rbbt-duration-200 data-[state=open]:wdr-rbbt-animate-in data-[state=closed]:wdr-rbbt-animate-out data-[state=closed]:wdr-rbbt-fade-out-0 data-[state=open]:wdr-rbbt-fade-in-0 data-[state=closed]:wdr-rbbt-zoom-out-95 data-[state=open]:wdr-rbbt-zoom-in-95 sm:wdr-rbbt-rounded-lg",
          className
        )}
        onInteractOutside={onInteractOutside}
        onPointerDownOutside={onPointerDownOutside}
        onFocusOutside={onFocusOutside}
        {...props}
      >
        {children}
        {showCloseButton ? (
          <DialogPrimitive.Close className="wdr-rbbt-absolute wdr-rbbt-right-4 wdr-rbbt-top-4 wdr-rbbt-rounded-sm wdr-rbbt-opacity-70 wdr-rbbt-ring-offset-background wdr-rbbt-transition-opacity hover:wdr-rbbt-opacity-100 focus:wdr-rbbt-outline-none focus:wdr-rbbt-ring-2 focus:wdr-rbbt-ring-ring focus:wdr-rbbt-ring-offset-2 disabled:wdr-rbbt-pointer-events-none data-[state=open]:wdr-rbbt-bg-accent data-[state=open]:wdr-rbbt-text-muted-foreground">
            <i className="wdr wdrf-x wdr-rbbt-h-4 wdr-rbbt-w-4" aria-hidden />
            <span className="wdr-rbbt-sr-only">Close</span>
          </DialogPrimitive.Close>
        ) : null}
      </DialogPrimitive.Content>
    </div>
  </DialogPortal>
))
DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-space-y-1.5 wdr-rbbt-text-center sm:wdr-rbbt-text-left",
      className
    )}
    {...props}
  />
)
DialogHeader.displayName = "DialogHeader"

const DialogFooter = ({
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
DialogFooter.displayName = "DialogFooter"

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "wdr-rbbt-text-lg wdr-rbbt-font-semibold wdr-rbbt-leading-none wdr-rbbt-tracking-tight",
      className
    )}
    {...props}
  />
))
DialogTitle.displayName = DialogPrimitive.Title.displayName

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("wdr-rbbt-text-sm wdr-rbbt-text-muted-foreground", className)}
    {...props}
  />
))
DialogDescription.displayName = DialogPrimitive.Description.displayName

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
}
