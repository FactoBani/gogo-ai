import * as React from "react"
import { motion, type Variants, type HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedIconProps extends Omit<HTMLMotionProps<"span">, "children"> {
  icon: React.ReactNode
  size?: "sm" | "md" | "lg"
  animation?: "pulse" | "bounce" | "rotate" | "scale" | "none"
  hoverEffect?: boolean
  tapEffect?: boolean
}

const sizeMap = {
  sm: "h-5 w-5",
  md: "h-6 w-6",
  lg: "h-8 w-8",
}

const animationVariants: Record<string, Variants> = {
  pulse: {
    initial: { scale: 1 },
    animate: {
      scale: [1, 1.1, 1],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
    },
  },
  bounce: {
    initial: { y: 0 },
    animate: {
      y: [0, -3, 0],
      transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
    },
  },
  rotate: {
    initial: { rotate: 0 },
    animate: {
      rotate: 360,
      transition: { duration: 3, repeat: Infinity, ease: "linear" },
    },
  },
  scale: {
    initial: { scale: 1 },
    animate: {
      scale: [1, 1.15, 1],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
    },
  },
  none: {},
}

const AnimatedIcon = React.forwardRef<HTMLSpanElement, AnimatedIconProps>(
  (
    {
      icon,
      size = "md",
      animation = "none",
      hoverEffect = true,
      tapEffect = true,
      className,
      whileHover,
      whileTap,
      ...props
    },
    ref
  ) => {
    const variants = animationVariants[animation]
    const hasAnimation = animation !== "none"

    return (
      <motion.span
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center text-white",
          sizeMap[size]
        )}
        initial={hasAnimation ? "initial" : undefined}
        animate={hasAnimation ? "animate" : undefined}
        variants={hasAnimation ? variants : undefined}
        whileHover={hoverEffect ? (whileHover ?? { scale: 1.15 }) : undefined}
        whileTap={tapEffect ? (whileTap ?? { scale: 0.9 }) : undefined}
        {...props}
      >
        {icon}
      </motion.span>
    )
  }
)
AnimatedIcon.displayName = "AnimatedIcon"

export { AnimatedIcon }
