import * as React from "react"
import { cn } from "@/lib/utils"

interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "vertical" | "horizontal" | "both"
  hideScrollbar?: boolean
}

const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  ({ className, orientation = "vertical", hideScrollbar = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "overflow-hidden",
          orientation === "horizontal" && "overflow-x-auto",
          orientation === "both" && "overflow-auto",
          hideScrollbar && "no-scrollbar",
          className
        )}
        {...props}
      >
        <div
          className={cn(
            "h-full w-full",
            orientation !== "horizontal" && "overflow-y-auto",
            orientation === "both" && "overflow-auto",
            "scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent",
            "hover:scrollbar-thumb-white/20"
          )}
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(255,255,255,0.1) transparent",
          }}
        >
          {children}
        </div>
      </div>
    )
  }
)
ScrollArea.displayName = "ScrollArea"

const ScrollBar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex touch-none select-none transition-colors",
      "h-full w-2.5 border-l border-l-transparent p-[1px]",
      className
    )}
    {...props}
  >
    <div className="h-full w-full rounded-full bg-white/10" />
  </div>
))
ScrollBar.displayName = "ScrollBar"

export { ScrollArea, ScrollBar }
