import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-purple-500/20 text-purple-300 hover:bg-purple-500/30",
        secondary:
          "border-transparent bg-white/10 text-white/80 hover:bg-white/20",
        accent:
          "border-transparent bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30",
        outline:
          "border-white/20 text-white/70 hover:bg-white/5",
        gradient:
          "border-transparent bg-gradient-to-r from-purple-500/30 to-cyan-500/30 text-white hover:from-purple-500/40 hover:to-cyan-500/40",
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
