import type React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const gradientTextVariants = cva(
  "inline-block bg-clip-text text-transparent",
  {
    variants: {
      gradient: {
        cyan: "bg-gradient-to-r from-cyan-400 to-blue-500",
        purple: "bg-gradient-to-r from-purple-400 to-pink-500",
        mixed: "bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-500",
        warm: "bg-gradient-to-r from-orange-400 to-rose-500",
        mint: "bg-gradient-to-r from-emerald-400 to-teal-400",
      },
    },
    defaultVariants: {
      gradient: "mixed",
    },
  }
)

export interface GradientTextProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof gradientTextVariants> {
  as?: "span" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p"
}

function GradientText({ className, gradient, as: Component = "span", ...props }: GradientTextProps) {
  return (
    <Component
      className={cn(gradientTextVariants({ gradient }), className)}
      {...props}
    />
  )
}
GradientText.displayName = "GradientText"

export { GradientText, gradientTextVariants }
