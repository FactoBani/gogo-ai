"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { UserPlus, Cpu, Upload, MessageSquare, TrendingUp, LucideIcon } from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { cn } from "@/lib/utils"

interface StepItem {
  icon: LucideIcon
  title: string
  description: string
}

const steps: StepItem[] = [
  {
    icon: UserPlus,
    title: "Create Account",
    description: "Sign up free, no credit card required",
  },
  {
    icon: Cpu,
    title: "Choose AI Model",
    description: "Pick from GPT, Claude, Gemini, and more",
  },
  {
    icon: Upload,
    title: "Upload Your Files",
    description: "Upload PDFs, images, code, or documents",
  },
  {
    icon: MessageSquare,
    title: "Start Chatting",
    description: "Ask questions, get answers, generate content",
  },
  {
    icon: TrendingUp,
    title: "Boost Productivity",
    description: "Let AI handle the heavy lifting",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
}

const stepVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="how-it-works" className="relative section-padding overflow-hidden">
      <div className="gradient-orb top-1/2 -left-96 -translate-y-1/2" />
      <div className="gradient-orb-2 top-1/2 -right-96 -translate-y-1/2" />

      <div className="relative z-10 max-width">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <GradientText gradient="mixed">
              How Gogo Ai Works
            </GradientText>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Get started in minutes, not hours
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative max-w-3xl mx-auto"
        >
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-secondary to-highlight hidden md:block" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={stepVariants}
              className={cn(
                "relative flex flex-col md:flex-row items-start gap-6 pb-12 last:pb-0",
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              )}
            >
              <div className="relative z-10 flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-full glass border-accent/20 shadow-lg shadow-accent/5">
                <step.icon className="w-7 h-7 text-accent" />
                <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center shadow-lg">
                  {index + 1}
                </div>
              </div>

              <div className="glass-card p-6 flex-1 group hover:border-accent/20 transition-all duration-300">
                <h3 className="text-xl font-semibold text-white/90 mb-2">
                  {step.title}
                </h3>
                <p className="text-white/50">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
