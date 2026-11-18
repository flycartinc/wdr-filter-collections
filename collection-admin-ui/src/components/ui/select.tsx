import * as React from "react"
import * as SelectPrimitive from "@radix-ui/react-select"

import {cn, getWdrV3PortalContainer} from "@/src/lib/utils"

const Select = SelectPrimitive.Root

const SelectGroup = SelectPrimitive.Group

const SelectValue = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Value>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Value>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Value
    ref={ref}
    className={cn(
      "wdr-rbbt-block wdr-rbbt-min-w-0 wdr-rbbt-max-w-full wdr-rbbt-overflow-hidden wdr-rbbt-text-ellipsis wdr-rbbt-whitespace-nowrap",
      className
    )}
    {...props}
  />
))
SelectValue.displayName = SelectPrimitive.Value.displayName

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      "wdr-rbbt-inline-flex wdr-rbbt-h-10 wdr-rbbt-w-max wdr-rbbt-max-w-full wdr-rbbt-min-w-0 wdr-rbbt-shrink-0 wdr-rbbt-items-center wdr-rbbt-justify-between wdr-rbbt-gap-2 wdr-rbbt-overflow-hidden wdr-rbbt-rounded-control wdr-rbbt-border wdr-rbbt-border-border-strong wdr-rbbt-bg-surface wdr-rbbt-px-3 wdr-rbbt-text-sm wdr-rbbt-text-fg placeholder:wdr-rbbt-text-placeholder focus:wdr-rbbt-border-2 focus:wdr-rbbt-border-ink focus:wdr-rbbt-outline-none disabled:wdr-rbbt-cursor-not-allowed disabled:wdr-rbbt-opacity-50 [&>span]:wdr-rbbt-min-w-0 [&>span]:wdr-rbbt-flex-1 [&>span]:wdr-rbbt-overflow-hidden [&>span]:wdr-rbbt-text-ellipsis [&>span]:wdr-rbbt-whitespace-nowrap [&>span>*]:wdr-rbbt-max-w-full [&>span>*]:wdr-rbbt-overflow-hidden [&>span>*]:wdr-rbbt-text-ellipsis [&>span>*]:wdr-rbbt-whitespace-nowrap",
      className,
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <i className="wdr wdrf-arrow-down wdr-rbbt-h-4 wdr-rbbt-w-4 wdr-rbbt-opacity-50" aria-hidden />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
));
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName

const SelectScrollUpButton = React.forwardRef<
    React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
    React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({className, ...props}, ref) => (
    <SelectPrimitive.ScrollUpButton
        ref={ref}
        className={cn(
            "wdr-rbbt-flex wdr-rbbt-cursor-default wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-py-1",
            className
        )}
        {...props}
    >
        <i className="wdr wdrf-sort_up wdr-rbbt-h-4 wdr-rbbt-w-4" aria-hidden />
    </SelectPrimitive.ScrollUpButton>
))
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName

const SelectScrollDownButton = React.forwardRef<
    React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
    React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({className, ...props}, ref) => (
    <SelectPrimitive.ScrollDownButton
        ref={ref}
        className={cn(
            "wdr-rbbt-flex wdr-rbbt-cursor-default wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-py-1",
            className
        )}
        {...props}
    >
        <i className="wdr wdrf-sort_down wdr-rbbt-h-4 wdr-rbbt-w-4" aria-hidden />
    </SelectPrimitive.ScrollDownButton>
))
SelectScrollDownButton.displayName =
    SelectPrimitive.ScrollDownButton.displayName

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Portal container={getWdrV3PortalContainer() ?? undefined}>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        // Keep select popup inside viewport and avoid "spilling" outside cards.
        "wdr-rbbt-relative wdr-rbbt-z-50 wdr-rbbt-w-auto wdr-rbbt-max-h-72 wdr-rbbt-min-w-0 wdr-rbbt-max-w-[calc(100vw-24px)] wdr-rbbt-overflow-hidden wdr-rbbt-rounded-lg wdr-rbbt-border wdr-rbbt-bg-popover wdr-rbbt-text-popover-foreground wdr-rbbt-shadow-md data-[state=open]:wdr-rbbt-animate-in data-[state=closed]:wdr-rbbt-animate-out data-[state=closed]:wdr-rbbt-fade-out-0 data-[state=open]:wdr-rbbt-fade-in-0 data-[state=closed]:wdr-rbbt-zoom-out-95 data-[state=open]:wdr-rbbt-zoom-in-95 data-[side=bottom]:wdr-rbbt-slide-in-from-top-2 data-[side=left]:wdr-rbbt-slide-in-from-right-2 data-[side=right]:wdr-rbbt-slide-in-from-left-2 data-[side=top]:wdr-rbbt-slide-in-from-bottom-2",
        position === "popper" &&
          "wdr-rbbt-w-auto wdr-rbbt-min-w-[var(--radix-select-trigger-width)] data-[side=bottom]:wdr-rbbt-translate-y-1 data-[side=left]:wdr-rbbt--translate-x-1 data-[side=right]:wdr-rbbt-translate-x-1 data-[side=top]:wdr-rbbt--translate-y-1",
        className,
      )}
      position={position}
      avoidCollisions
      collisionPadding={12}
      sticky="partial"
      {...props}
    >
      <SelectPrimitive.Viewport
        className={cn(
          "wdr-rbbt-max-h-[18rem] wdr-rbbt-p-1 wdr-rbbt-overflow-y-auto wdr-condition-modal-scroll",
          position === "popper" &&
            "wdr-rbbt-w-full",
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));
SelectContent.displayName = SelectPrimitive.Content.displayName

const SelectLabel = React.forwardRef<
    React.ElementRef<typeof SelectPrimitive.Label>,
    React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({className, ...props}, ref) => (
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
>(({className, children, ...props}, ref) => (
    <SelectPrimitive.Item
        ref={ref}
        className={cn(
            "wdr-rbbt-relative wdr-rbbt-flex wdr-rbbt-w-full wdr-rbbt-cursor-default wdr-rbbt-select-none wdr-rbbt-items-start wdr-rbbt-rounded-sm wdr-rbbt-py-1.5 wdr-rbbt-pl-8 wdr-rbbt-pr-2 wdr-rbbt-text-sm wdr-rbbt-leading-snug wdr-rbbt-outline-none focus:wdr-rbbt-bg-accent focus:wdr-rbbt-text-accent-foreground data-[disabled]:wdr-rbbt-pointer-events-none data-[disabled]:wdr-rbbt-opacity-50",
            className
        )}
        {...props}
    >
    <span
        className="wdr-rbbt-absolute wdr-rbbt-left-2 wdr-rbbt-flex wdr-rbbt-h-3.5 wdr-rbbt-w-3.5 wdr-rbbt-items-center wdr-rbbt-justify-center">
      <SelectPrimitive.ItemIndicator>
        <i className="wdr wdrf-tick wdr-rbbt-h-4 wdr-rbbt-w-4" aria-hidden />
      </SelectPrimitive.ItemIndicator>
    </span>

        <SelectPrimitive.ItemText>
          <span className="wdr-rbbt-whitespace-normal wdr-rbbt-break-words">
            {children}
          </span>
        </SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
))
SelectItem.displayName = SelectPrimitive.Item.displayName

const SelectSeparator = React.forwardRef<
    React.ElementRef<typeof SelectPrimitive.Separator>,
    React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({className, ...props}, ref) => (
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
