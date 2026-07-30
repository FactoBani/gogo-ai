"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  MessageCircle,
  PenLine,
  Image,
  Mic,
  FileText,
  FileCode,
  FileSearch,
  BarChart3,
  Globe,
  Zap,
  LucideIcon,
} from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { cn } from "@/lib/utils"

interface FeatureItem {
  icon: LucideIcon
  title: string
  description: string
  gradient: string
}

const features: FeatureItem[] = [
  {
    icon: MessageCircle,
    title: "AI Chat",
    description:
      "Engage in natural, context-aware conversations that understand your business needs and provide accurate responses instantly.",
    gradient: "from-accent to-cyan-400",
  },
  {
    icon: PenLine,
    title: "AI Writing",
    description:
      "Generate high-quality content from blog posts to marketing copy with AI that adapts to your brand voice and style.",
    gradient: "from-secondary to-purple-400",
  },
  {
    icon: Image,
    title: "Image Understanding",
    description:
      "Upload and analyze images with AI that can describe, extract text, recognize objects, and provide deep visual insights.",
    gradient: "from-highlight to-emerald-400",
  },
  {
    icon: Mic,
    title: "Voice Chat",
    description:
      "Speak naturally with AI voice recognition and response. Perfect for hands-free operation and accessibility.",
    gradient: "from-accent to-secondary",
  },
  {
    icon: FileText,
    title: "File Analysis",
    description:
      "Upload PDFs, spreadsheets, and documents for instant analysis, summarization, and data extraction.",
    gradient: "from-secondary to-highlight",
  },
  {
    icon: FileSearch,
    title: "Document AI",
    description:
      "Intelligent document processing that extracts, organizes, and analyzes information from any document format.",
    gradient: "from-highlight to-accent",
  },
  {
    icon: FileCode,
    title: "Code Assistant",
    description:
      "Get real-time code suggestions, debugging help, and full code generation across 50+ programming languages.",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    icon: BarChart3,
    title: "Data Analysis",
    description:
      "Transform raw data into actionable insights with AI-powered analytics, visualization, and reporting.",
    gradient: "from-purple-400 to-pink-500",
  },
  {
    icon: Globe,
    title: "Workflow Automation",
    description:
      "Automate repetitive tasks, create custom workflows, and integrate with your favorite tools and platforms.",
    gradient: "from-emerald-400 to-teal-400",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

export default function Features() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="features" className="relative section-padding overflow-hidden">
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
              Everything You Need to Succeed
            </GradientText>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Powerful AI features to transform your workflow
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group relative glass-card p-6 overflow-hidden cursor-default"
            >
              <div
                className={cn(
                  "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl",
                  "bg-gradient-to-br from-transparent via-white/[0.02] to-transparent"
                )}
              />
              <div
                className={cn(
                  "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                  "bg-gradient-to-r from-white/5 via-transparent to-white/5"
                )}
              />

              <div className="relative z-10 flex flex-col gap-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 group-hover:border-accent/30 transition-all duration-300">
                  <feature.icon className="w-6 h-6 text-white/80 group-hover:text-accent transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-white/90">
                  {feature.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div
                className={cn(
                  "absolute inset-0 rounded-2xl p-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
                  "bg-gradient-to-r",
                  feature.gradient
                )}
                style={{
                  WebkitMask:
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
