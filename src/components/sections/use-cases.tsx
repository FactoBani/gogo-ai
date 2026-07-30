"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import {
  Building2,
  GraduationCap,
  HeartPulse,
  Scale,
  Megaphone,
  TrendingUp,
  Code2,
  BookOpen,
  Palette,
  Briefcase,
  User,
  CreditCard,
  HeadphonesIcon,
  ArrowRight,
  LucideIcon,
} from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { cn } from "@/lib/utils"

interface UseCaseItem {
  icon: LucideIcon
  title: string
  category: string
}

const useCases: UseCaseItem[] = [
  { icon: Building2, title: "Business", category: "Business" },
  { icon: GraduationCap, title: "Education", category: "Creative" },
  { icon: HeartPulse, title: "Healthcare", category: "Business" },
  { icon: Scale, title: "Legal", category: "Business" },
  { icon: Megaphone, title: "Marketing", category: "Creative" },
  { icon: TrendingUp, title: "Sales", category: "Business" },
  { icon: Code2, title: "Developers", category: "Technical" },
  { icon: BookOpen, title: "Students", category: "Creative" },
  { icon: Palette, title: "Content Creators", category: "Creative" },
  { icon: Briefcase, title: "Agencies", category: "Business" },
  { icon: User, title: "Freelancers", category: "Creative" },
  { icon: CreditCard, title: "Finance", category: "Business" },
  { icon: HeadphonesIcon, title: "Customer Support", category: "Technical" },
]

const categories = ["All", "Business", "Creative", "Technical"]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
}

export default function UseCases() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState("All")

  const filtered =
    activeCategory === "All"
      ? useCases
      : useCases.filter((uc) => uc.category === activeCategory)

  return (
    <section id="use-cases" className="relative section-padding overflow-hidden">
      <div className="gradient-orb top-1/3 -left-96 -translate-y-1/2" />
      <div className="gradient-orb-2 top-2/3 -right-96 -translate-y-1/2" />

      <div className="relative z-10 max-width">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <GradientText gradient="mixed">
              Built for Every Industry
            </GradientText>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            From startups to enterprises, our AI adapts to your needs
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === cat
                  ? "bg-accent text-accent-foreground shadow-lg shadow-accent/20"
                  : "glass glass-hover text-white/60 hover:text-white/90"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
        >
          {filtered.map((uc, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              layout
              className="group relative glass-card p-5 flex flex-col items-center text-center gap-3 hover:border-accent/20 transition-all duration-300 cursor-pointer"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 group-hover:border-accent/30 group-hover:bg-accent/5 transition-all duration-300">
                <uc.icon className="w-6 h-6 text-white/70 group-hover:text-accent transition-colors duration-300" />
              </div>
              <h3 className="text-sm font-semibold text-white/80">
                {uc.title}
              </h3>
              <span className="inline-flex items-center gap-1 text-xs text-accent/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn more
                <ArrowRight className="w-3 h-3" />
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
