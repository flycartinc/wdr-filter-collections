import * as React from "react"
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu"

import { cn } from "@/src/lib/utils"

const DropdownMenu = DropdownMenuPrimitive.Root

const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger

const DropdownMenuGroup = DropdownMenuPrimitive.Group

const DropdownMenuPortal = DropdownMenuPrimitive.Portal

const DropdownMenuSub = DropdownMenuPrimitive.Sub

const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup

const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean
  }
>(({ className, inset, children, ...props }, ref) => (
  <DropdownMenuPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "wdr-rbbt-flex wdr-rbbt-cursor-default wdr-rbbt-select-none wdr-rbbt-items-center wdr-rbbt-rounded-sm wdr-rbbt-px-2 wdr-rbbt-py-1.5 wdr-rbbt-text-sm wdr-rbbt-outline-none focus:wdr-rbbt-bg-accent data-[state=open]:wdr-rbbt-bg-accent",
      inset && "wdr-rbbt-pl-8",
      className
    )}
    {...props}
  >
    {children}
    <i className="wdr wdrf-chevron-small-right wdr-rbbt-ml-auto wdr-rbbt-h-4 wdr-rbbt-w-4" aria-hidden />
  </DropdownMenuPrimitive.SubTrigger>
))
DropdownMenuSubTrigger.displayName =
  DropdownMenuPrimitive.SubTrigger.displayName

const DropdownMenuSubContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
  <DropdownMenuPrimitive.SubContent
    ref={ref}
    className={cn(
      "wdr-rbbt-font-sans wdr-rbbt-z-50 wdr-rbbt-min-w-[8rem] wdr-rbbt-overflow-hidden wdr-rbbt-rounded-md wdr-rbbt-border wdr-rbbt-bg-popover wdr-rbbt-p-1 wdr-rbbt-text-popover-foreground wdr-rbbt-shadow-lg data-[state=open]:wdr-rbbt-animate-in data-[state=closed]:wdr-rbbt-animate-out data-[state=closed]:wdr-rbbt-fade-out-0 data-[state=open]:wdr-rbbt-fade-in-0 data-[state=closed]:wdr-rbbt-zoom-out-95 data-[state=open]:wdr-rbbt-zoom-in-95 data-[side=bottom]:wdr-rbbt-slide-in-from-top-2 data-[side=left]:wdr-rbbt-slide-in-from-right-2 data-[side=right]:wdr-rbbt-slide-in-from-left-2 data-[side=top]:wdr-rbbt-slide-in-from-bottom-2",
      className
    )}
    {...props}
  />
  </DropdownMenuPrimitive.Portal>
))
DropdownMenuSubContent.displayName =
  DropdownMenuPrimitive.SubContent.displayName

const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "wdr-rbbt-font-sans wdr-rbbt-z-50 wdr-rbbt-min-w-[8rem] wdr-rbbt-overflow-hidden wdr-rbbt-rounded-md wdr-rbbt-border wdr-rbbt-bg-popover wdr-rbbt-p-1 wdr-rbbt-text-popover-foreground wdr-rbbt-shadow-md data-[state=open]:wdr-rbbt-animate-in data-[state=closed]:wdr-rbbt-animate-out data-[state=closed]:wdr-rbbt-fade-out-0 data-[state=open]:wdr-rbbt-fade-in-0 data-[state=closed]:wdr-rbbt-zoom-out-95 data-[state=open]:wdr-rbbt-zoom-in-95 data-[side=bottom]:wdr-rbbt-slide-in-from-top-2 data-[side=left]:wdr-rbbt-slide-in-from-right-2 data-[side=right]:wdr-rbbt-slide-in-from-left-2 data-[side=top]:wdr-rbbt-slide-in-from-bottom-2",
        className
      )}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
))
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName

const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn(
      "wdr-rbbt-relative wdr-rbbt-flex wdr-rbbt-cursor-default wdr-rbbt-select-none wdr-rbbt-items-center wdr-rbbt-rounded-sm wdr-rbbt-px-2 wdr-rbbt-py-1.5 wdr-rbbt-text-sm wdr-rbbt-outline-none wdr-rbbt-transition-colors focus:wdr-rbbt-bg-accent focus:wdr-rbbt-text-accent-foreground data-[disabled]:wdr-rbbt-pointer-events-none data-[disabled]:wdr-rbbt-opacity-50",
      inset && "wdr-rbbt-pl-8",
      className
    )}
    {...props}
  />
))
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName

const DropdownMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      "wdr-rbbt-relative wdr-rbbt-flex wdr-rbbt-cursor-default wdr-rbbt-select-none wdr-rbbt-items-center wdr-rbbt-rounded-sm wdr-rbbt-py-1.5 wdr-rbbt-pl-8 wdr-rbbt-pr-2 wdr-rbbt-text-sm wdr-rbbt-outline-none wdr-rbbt-transition-colors focus:wdr-rbbt-bg-accent focus:wdr-rbbt-text-accent-foreground data-[disabled]:wdr-rbbt-pointer-events-none data-[disabled]:wdr-rbbt-opacity-50",
      className
    )}
    checked={checked}
    {...props}
  >
    <span className="wdr-rbbt-absolute wdr-rbbt-left-2 wdr-rbbt-flex wdr-rbbt-h-3.5 wdr-rbbt-w-3.5 wdr-rbbt-items-center wdr-rbbt-justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <i className="wdr wdrf-tick wdr-rbbt-h-4 wdr-rbbt-w-4" aria-hidden />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.CheckboxItem>
))
DropdownMenuCheckboxItem.displayName =
  DropdownMenuPrimitive.CheckboxItem.displayName

const DropdownMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <DropdownMenuPrimitive.RadioItem
    ref={ref}
    className={cn(
      "wdr-rbbt-relative wdr-rbbt-flex wdr-rbbt-cursor-default wdr-rbbt-select-none wdr-rbbt-items-center wdr-rbbt-rounded-sm wdr-rbbt-py-1.5 wdr-rbbt-pl-8 wdr-rbbt-pr-2 wdr-rbbt-text-sm wdr-rbbt-outline-none wdr-rbbt-transition-colors focus:wdr-rbbt-bg-accent focus:wdr-rbbt-text-accent-foreground data-[disabled]:wdr-rbbt-pointer-events-none data-[disabled]:wdr-rbbt-opacity-50",
      className
    )}
    {...props}
  >
    <span className="wdr-rbbt-absolute wdr-rbbt-left-2 wdr-rbbt-flex wdr-rbbt-h-3.5 wdr-rbbt-w-3.5 wdr-rbbt-items-center wdr-rbbt-justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <i className="wdr wdrf-radio wdr-rbbt-h-2 wdr-rbbt-w-2 wdr-rbbt-text-current" aria-hidden />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.RadioItem>
))
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName

const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Label
    ref={ref}
    className={cn(
      "wdr-rbbt-px-2 wdr-rbbt-py-1.5 wdr-rbbt-text-sm wdr-rbbt-font-semibold",
      inset && "wdr-rbbt-pl-8",
      className
    )}
    {...props}
  />
))
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName

const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator
    ref={ref}
    className={cn("wdr-rbbt--mx-1 wdr-rbbt-my-1 wdr-rbbt-h-px wdr-rbbt-bg-muted", className)}
    {...props}
  />
))
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName

const DropdownMenuShortcut = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      className={cn("wdr-rbbt-ml-auto wdr-rbbt-text-xs wdr-rbbt-tracking-widest wdr-rbbt-opacity-60", className)}
      {...props}
    />
  )
}
DropdownMenuShortcut.displayName = "DropdownMenuShortcut"

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
}
