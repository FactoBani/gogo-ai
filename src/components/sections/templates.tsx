"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  FileText,
  Mail,
  FileBadge,
  Briefcase,
  Receipt,
  Megaphone,
  Share2,
  Search,
  ClipboardList,
  FileSignature,
  PhoneCall,
  Headphones,
  ArrowRight,
  LucideIcon,
} from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface TemplateItem {
  icon: LucideIcon
  title: string
  description: string
  uses: string
}

const templates: TemplateItem[] = [
  {
    icon: FileText,
    title: "Blog Writer",
    description: "Generate SEO-optimized blog posts with AI",
    uses: "2.5k+ uses",
  },
  {
    icon: Mail,
    title: "Email Writer",
    description: "Craft professional emails in seconds",
    uses: "3.1k+ uses",
  },
  {
    icon: FileBadge,
    title: "Resume Builder",
    description: "Create standout resumes with AI assistance",
    uses: "1.8k+ uses",
  },
  {
    icon: Briefcase,
    title: "Business Proposal",
    description: "Generate compelling business proposals",
    uses: "1.2k+ uses",
  },
  {
    icon: Receipt,
    title: "Invoice Generator",
    description: "Create professional invoices instantly",
    uses: "2.2k+ uses",
  },
  {
    icon: Megaphone,
    title: "Marketing Copy",
    description: "Write persuasive marketing content",
    uses: "2.8k+ uses",
  },
  {
    icon: Share2,
    title: "Social Media",
    description: "Generate engaging social media posts",
    uses: "3.5k+ uses",
  },
  {
    icon: Search,
    title: "SEO Articles",
    description: "Write search-engine-optimized content",
    uses: "1.5k+ uses",
  },
  {
    icon: ClipboardList,
    title: "Meeting Notes",
    description: "Summarize meetings and action items",
    uses: "1.9k+ uses",
  },
  {
    icon: FileSignature,
    title: "Contract Generator",
    description: "Generate legal contracts and agreements",
    uses: "0.9k+ uses",
  },
  {
    icon: PhoneCall,
    title: "Sales Script",
    description: "Create effective sales call scripts",
    uses: "1.1k+ uses",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "Build AI-powered support responses",
    uses: "2.0k+ uses",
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
}

export default function Templates() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="templates" className="relative section-padding overflow-hidden">
      <div className="gradient-orb -bottom-96 -right-96" />
      <div className="gradient-orb-2 -top-96 -left-96" />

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
              Ready-Made Templates
            </GradientText>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Start with a template, customize with AI
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          {templates.map((template, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="group relative glass-card p-5 flex flex-col gap-3 cursor-pointer transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-white/10 group-hover:border-accent/30 transition-all duration-300">
                  <template.icon className="w-5 h-5 text-white/70 group-hover:text-accent transition-colors duration-300" />
                </div>
                <Badge variant="outline" className="text-[10px]">
                  {template.uses}
                </Badge>
              </div>

              <h3 className="text-base font-semibold text-white/90">
                {template.title}
              </h3>

              <p className="text-xs text-white/50 leading-relaxed flex-1">
                {template.description}
              </p>

              <span className="inline-flex items-center gap-1 text-xs text-accent/70 opacity-0 group-hover:opacity-100 transition-all duration-300 mt-1">
                Use template
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex justify-center mt-12"
        >
          <Button variant="glass" size="lg" className="gap-2 group">
            View All Templates
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
