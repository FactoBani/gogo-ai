"use client"

import { useEffect, useRef } from "react"
import { motion, useAnimation, useInView } from "framer-motion"
import {
  MessageCircle,
  Sparkles,
  Zap,
  Star,
  Play,
  Calendar,
  ArrowRight,
} from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const floatingElements = [
  {
    icon: MessageCircle,
    label: "AI Chat",
    className: "top-1/4 left-[8%] w-16 h-16 text-accent/60",
    delay: 0,
  },
  {
    icon: Sparkles,
    label: "AI Writing",
    className: "top-[15%] right-[12%] w-14 h-14 text-secondary/60",
    delay: 0.5,
  },
  {
    icon: Zap,
    label: "Automation",
    className: "bottom-[25%] right-[8%] w-16 h-16 text-highlight/60",
    delay: 1,
  },
  {
    icon: MessageCircle,
    label: "",
    className: "top-[45%] right-[5%] w-12 h-12 text-accent/40",
    delay: 0.3,
  },
  {
    icon: Sparkles,
    label: "",
    className: "bottom-[35%] left-[5%] w-10 h-10 text-secondary/40",
    delay: 0.8,
  },
]

const companies = ["TechCorp", "DataFlow", "CloudNine", "SmartSoft", "NexGen"]

const floatingVariants = (
  delay: number,
  duration: number = 6,
  distance: number = 20
) => ({
  animate: {
    y: [0, -distance, 0, distance, 0],
    x: [0, distance / 2, 0, -distance / 2, 0],
    rotate: [0, 5, 0, -5, 0],
    transition: {
      duration,
      repeat: Infinity,
      ease: "easeInOut",
      delay,
    },
  },
})

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const controls = useAnimation()

  useEffect(() => {
    if (isInView) controls.start("visible")
  }, [isInView, controls])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden section-padding"
    >
      <div className="gradient-orb -top-96 -left-96" />
      <div className="gradient-orb-2 -bottom-96 -right-96" />
      <div className="absolute inset-0 grid-bg pointer-events-none" />

      {floatingElements.map((el, i) => (
        <motion.div
          key={i}
          className={cn(
            "absolute hidden lg:flex items-center justify-center pointer-events-none",
            el.className
          )}
          variants={floatingVariants(el.delay)}
          animate="animate"
        >
          <div className="relative">
            <el.icon className="w-full h-full" strokeWidth={1.5} />
            {el.label && (
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-white/40 font-medium">
                {el.label}
              </span>
            )}
            <div className="absolute inset-0 blur-xl bg-current opacity-20" />
          </div>
        </motion.div>
      ))}

      <div className="relative z-10 max-width text-center">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="flex flex-col items-center gap-6"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-white/70"
          >
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Powered by advanced AI technology</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="max-w-4xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight tracking-tight"
          >
            <GradientText as="span" gradient="mixed" className="text-balance">
              The AI Assistant That Works Like Your Best Employee.
            </GradientText>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-lg sm:text-xl text-white/60 leading-relaxed"
          >
            Automate conversations, answer customer questions, generate content,
            analyze files, and work 24/7 with one intelligent AI chatbot.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 mt-4"
          >
            <Button variant="gradient" size="xl" className="gap-2 group">
              Start Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="glass" size="xl" className="gap-2">
              <Play className="w-5 h-5" />
              Watch Demo
            </Button>
            <Button variant="outline" size="xl" className="gap-2">
              <Calendar className="w-5 h-5" />
              Book Demo
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center gap-4 mt-8"
          >
            <div className="flex items-center gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-yellow-400 text-yellow-400"
                />
              ))}
              <span className="text-sm text-white/60 ml-2">
                4.9/5 from 2,500+ reviews
              </span>
            </div>
            <p className="text-sm text-white/40">
              Trusted by 10,000+ companies worldwide
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="w-full mt-12 pt-12 border-t border-white/5"
          >
            <p className="text-xs text-white/30 uppercase tracking-widest mb-6 text-center">
              Trusted by industry leaders
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {companies.map((name) => (
                <span
                  key={name}
                  className="text-white/20 text-lg font-semibold tracking-tight hover:text-white/40 transition-colors duration-300"
                >
                  {name}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
