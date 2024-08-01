import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/src/lib/utils"

const Tabs = TabsPrimitive.Root

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "wdr-rbbt-inline-flex wdr-rbbt-h-10 wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-rounded-md wdr-rbbt-bg-muted wdr-rbbt-p-1 wdr-rbbt-text-muted-foreground",
      className
    )}
    {...props}
  />
))
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "wdr-rbbt-inline-flex wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-whitespace-nowrap wdr-rbbt-rounded-sm wdr-rbbt-px-3 wdr-rbbt-py-1.5 wdr-rbbt-text-sm wdr-rbbt-font-medium wdr-rbbt-ring-offset-background wdr-rbbt-transition-all focus-visible:wdr-rbbt-outline-none focus-visible:wdr-rbbt-ring-2 focus-visible:wdr-rbbt-ring-ring focus-visible:wdr-rbbt-ring-offset-2 disabled:wdr-rbbt-pointer-events-none disabled:wdr-rbbt-opacity-50 data-[state=active]:wdr-rbbt-bg-background data-[state=active]:wdr-rbbt-text-foreground data-[state=active]:wdr-rbbt-shadow-sm",
      className
    )}
    {...props}
  />
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "wdr-rbbt-mt-2 wdr-rbbt-ring-offset-background focus-visible:wdr-rbbt-outline-none focus-visible:wdr-rbbt-ring-2 focus-visible:wdr-rbbt-ring-ring focus-visible:wdr-rbbt-ring-offset-2",
      className
    )}
    {...props}
  />
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }
