"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Brain, Sparkles, Bot, Cpu, Check, ChevronRight, LucideIcon } from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface AIModel {
  name: string
  description: string
  capabilities: string[]
  icon: LucideIcon
  gradient: string
}

const models: AIModel[] = [
  {
    name: "GPT-4o",
    description: "OpenAI's most advanced multimodal model with vision, audio, and text capabilities.",
    capabilities: ["Multimodal", "Reasoning", "Code"],
    icon: Brain,
    gradient: "from-accent to-cyan-400",
  },
  {
    name: "Claude 3.5",
    description: "Anthropic's powerful AI assistant with exceptional reasoning and safety features.",
    capabilities: ["Analysis", "Writing", "Safety"],
    icon: Sparkles,
    gradient: "from-secondary to-purple-400",
  },
  {
    name: "Gemini Pro",
    description: "Google's most capable AI model with deep integration and vast knowledge.",
    capabilities: ["Search", "Multimodal", "Speed"],
    icon: Bot,
    gradient: "from-highlight to-emerald-400",
  },
  {
    name: "Llama 3",
    description: "Meta's open-source LLM offering high performance and customizability.",
    capabilities: ["Open-source", "Customizable", "Efficient"],
    icon: Cpu,
    gradient: "from-orange-400 to-rose-500",
  },
  {
    name: "Mistral",
    description: "Efficient and powerful open-weight model with excellent performance.",
    capabilities: ["Fast", "Open-weight", "Lightweight"],
    icon: Brain,
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    name: "DeepSeek",
    description: "Cutting-edge AI model optimized for complex reasoning tasks.",
    capabilities: ["Reasoning", "Math", "Code"],
    icon: Cpu,
    gradient: "from-purple-400 to-pink-500",
  },
  {
    name: "Grok",
    description: "xAI's revolutionary model with real-time knowledge and witty responses.",
    capabilities: ["Real-time", "Conversational", "Fun"],
    icon: Sparkles,
    gradient: "from-emerald-400 to-teal-400",
  },
  {
    name: "OpenRouter",
    description: "Unified API gateway to access multiple AI models through one interface.",
    capabilities: ["Multi-model", "API", "Flexible"],
    icon: Bot,
    gradient: "from-accent to-secondary",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
}

export default function AIModels() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <section id="ai-models" className="relative section-padding overflow-hidden">
      <div className="gradient-orb -top-96 -right-96" />
      <div className="gradient-orb-2 -bottom-96 -left-96" />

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
              Choose Your AI Model
            </GradientText>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Access the world&apos;s most powerful AI models from one platform
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {models.map((model, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              onMouseEnter={() => setSelected(model.name)}
              onMouseLeave={() => setSelected(null)}
              className={cn(
                "group relative glass-card p-6 flex flex-col gap-4 cursor-default transition-shadow duration-300",
                selected === model.name ? "shadow-accent/10 shadow-2xl" : ""
              )}
            >
              <div
                className={cn(
                  "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
                  "bg-gradient-to-br from-white/[0.03] to-transparent"
                )}
              />

              <div className="relative z-10 flex items-center gap-3">
                <div
                  className={cn(
                    "inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br",
                    model.gradient,
                    "p-0.5"
                  )}
                >
                  <div className="w-full h-full rounded-[10px] bg-background flex items-center justify-center">
                    <model.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white/90">
                  {model.name}
                </h3>
              </div>

              <p className="relative z-10 text-sm text-white/50 leading-relaxed min-h-[48px]">
                {model.description}
              </p>

              <div className="relative z-10 flex flex-wrap gap-2">
                {model.capabilities.map((cap, i) => (
                  <Badge key={i} variant="accent" className="text-xs">
                    {cap}
                  </Badge>
                ))}
              </div>

              <div className="relative z-10 mt-auto pt-4 border-t border-white/5">
                <Button
                  variant={selected === model.name ? "gradient" : "outline"}
                  size="sm"
                  className="w-full gap-2 group/btn"
                >
                  {selected === model.name ? (
                    <>
                      <Check className="w-4 h-4" />
                      Selected
                    </>
                  ) : (
                    <>
                      Select
                      <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                    </>
                  )}
                </Button>
              </div>

              {selected === model.name && (
                <div
                  className={cn(
                    "absolute -inset-[1px] rounded-2xl opacity-60 pointer-events-none",
                    "bg-gradient-to-r",
                    model.gradient
                  )}
                  style={{
                    WebkitMask:
                      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                    padding: "1px",
                  }}
                />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
