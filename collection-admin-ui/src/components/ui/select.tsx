import * as React from "react"
import * as SelectPrimitive from "@radix-ui/react-select"
import { Check, ChevronDown, ChevronUp } from "lucide-react"

import { cn } from "@/src/lib/utils"

const Select = SelectPrimitive.Root

const SelectGroup = SelectPrimitive.Group

const SelectValue = SelectPrimitive.Value

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      "wdr-rbbt-flex wdr-rbbt-h-10 wdr-rbbt-w-full wdr-rbbt-items-center wdr-rbbt-justify-between wdr-rbbt-rounded-md wdr-rbbt-border wdr-rbbt-border-input wdr-rbbt-bg-background wdr-rbbt-px-3 wdr-rbbt-py-2 wdr-rbbt-text-sm wdr-rbbt-ring-offset-background placeholder:wdr-rbbt-text-muted-foreground focus:wdr-rbbt-outline-none focus:wdr-rbbt-ring-2 focus:wdr-rbbt-ring-ring focus:wdr-rbbt-ring-offset-2 disabled:wdr-rbbt-cursor-not-allowed disabled:wdr-rbbt-opacity-50 [&>span]:wdr-rbbt-line-clamp-1",
      className
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDown className="wdr-rbbt-h-4 wdr-rbbt-w-4 wdr-rbbt-opacity-50" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
))
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName

const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn(
      "wdr-rbbt-flex wdr-rbbt-cursor-default wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-py-1",
      className
    )}
    {...props}
  >
    <ChevronUp className="wdr-rbbt-h-4 wdr-rbbt-w-4" />
  </SelectPrimitive.ScrollUpButton>
))
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName

const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn(
      "wdr-rbbt-flex wdr-rbbt-cursor-default wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-py-1",
      className
    )}
    {...props}
  >
    <ChevronDown className="wdr-rbbt-h-4 wdr-rbbt-w-4" />
  </SelectPrimitive.ScrollDownButton>
))
SelectScrollDownButton.displayName =
  SelectPrimitive.ScrollDownButton.displayName

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        "wdr-rbbt-relative wdr-rbbt-z-50 wdr-rbbt-max-h-96 wdr-rbbt-min-w-[8rem] wdr-rbbt-overflow-hidden wdr-rbbt-rounded-md wdr-rbbt-border wdr-rbbt-bg-popover wdr-rbbt-text-popover-foreground wdr-rbbt-shadow-md data-[state=open]:wdr-rbbt-animate-in data-[state=closed]:wdr-rbbt-animate-out data-[state=closed]:wdr-rbbt-fade-out-0 data-[state=open]:wdr-rbbt-fade-in-0 data-[state=closed]:wdr-rbbt-zoom-out-95 data-[state=open]:wdr-rbbt-zoom-in-95 data-[side=bottom]:wdr-rbbt-slide-in-from-top-2 data-[side=left]:wdr-rbbt-slide-in-from-right-2 data-[side=right]:wdr-rbbt-slide-in-from-left-2 data-[side=top]:wdr-rbbt-slide-in-from-bottom-2",
        position === "popper" &&
          "data-[side=bottom]:wdr-rbbt-translate-y-1 data-[side=left]:wdr-rbbt--translate-x-1 data-[side=right]:wdr-rbbt-translate-x-1 data-[side=top]:wdr-rbbt--translate-y-1",
        className
      )}
      position={position}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          "wdr-rbbt-p-1",
          position === "popper" &&
            "wdr-rbbt-h-[var(--radix-select-trigger-height)] wdr-rbbt-w-full wdr-rbbt-min-w-[var(--radix-select-trigger-width)]"
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
))
SelectContent.displayName = SelectPrimitive.Content.displayName

const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn("wdr-rbbt-py-1.5 wdr-rbbt-pl-8 wdr-rbbt-pr-2 wdr-rbbt-text-sm wdr-rbbt-font-semibold", className)}
    {...props}
  />
))
SelectLabel.displayName = SelectPrimitive.Label.displayName

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "wdr-rbbt-relative wdr-rbbt-flex wdr-rbbt-w-full wdr-rbbt-cursor-default wdr-rbbt-select-none wdr-rbbt-items-center wdr-rbbt-rounded-sm wdr-rbbt-py-1.5 wdr-rbbt-pl-8 wdr-rbbt-pr-2 wdr-rbbt-text-sm wdr-rbbt-outline-none focus:wdr-rbbt-bg-accent focus:wdr-rbbt-text-accent-foreground data-[disabled]:wdr-rbbt-pointer-events-none data-[disabled]:wdr-rbbt-opacity-50",
      className
    )}
    {...props}
  >
    <span className="wdr-rbbt-absolute wdr-rbbt-left-2 wdr-rbbt-flex wdr-rbbt-h-3.5 wdr-rbbt-w-3.5 wdr-rbbt-items-center wdr-rbbt-justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="wdr-rbbt-h-4 wdr-rbbt-w-4" />
      </SelectPrimitive.ItemIndicator>
    </span>

    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
))
SelectItem.displayName = SelectPrimitive.Item.displayName

const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn("wdr-rbbt--mx-1 wdr-rbbt-my-1 wdr-rbbt-h-px wdr-rbbt-bg-muted", className)}
    {...props}
  />
))
SelectSeparator.displayName = SelectPrimitive.Separator.displayName

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
}
