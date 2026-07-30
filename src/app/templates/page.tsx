"use client"

import { useState } from "react"
import { motion } from "framer-motion"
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
  Sparkles,
  ArrowRight,
  LucideIcon,
} from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface TemplateItem {
  icon: LucideIcon
  title: string
  description: string
  uses: string
  category: string
}

const templates: TemplateItem[] = [
  { icon: FileText, title: "Blog Writer", description: "Generate SEO-optimized blog posts with AI", uses: "2.5k+ uses", category: "Content" },
  { icon: Mail, title: "Email Writer", description: "Craft professional emails in seconds", uses: "3.1k+ uses", category: "Communication" },
  { icon: FileBadge, title: "Resume Builder", description: "Create standout resumes with AI assistance", uses: "1.8k+ uses", category: "Career" },
  { icon: Briefcase, title: "Business Proposal", description: "Generate compelling business proposals", uses: "1.2k+ uses", category: "Business" },
  { icon: Receipt, title: "Invoice Generator", description: "Create professional invoices instantly", uses: "2.2k+ uses", category: "Business" },
  { icon: Megaphone, title: "Marketing Copy", description: "Write persuasive marketing content", uses: "2.8k+ uses", category: "Marketing" },
  { icon: Share2, title: "Social Media", description: "Generate engaging social media posts", uses: "3.5k+ uses", category: "Marketing" },
  { icon: Search, title: "SEO Articles", description: "Write search-engine-optimized content", uses: "1.5k+ uses", category: "Content" },
  { icon: ClipboardList, title: "Meeting Notes", description: "Summarize meetings and action items", uses: "1.9k+ uses", category: "Productivity" },
  { icon: FileSignature, title: "Contract Generator", description: "Generate legal contracts and agreements", uses: "0.9k+ uses", category: "Business" },
  { icon: PhoneCall, title: "Sales Script", description: "Create effective sales call scripts", uses: "1.1k+ uses", category: "Sales" },
  { icon: Headphones, title: "Customer Support", description: "Build AI-powered support responses", uses: "2.0k+ uses", category: "Support" },
]

const categories = ["All", "Content", "Marketing", "Business", "Communication", "Productivity", "Sales", "Support", "Career"]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.15 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
}

export default function TemplatesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")

  const filtered = templates.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === "All" || t.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="gradient-orb -top-96 -left-96" />
        <div className="gradient-orb-2 -bottom-96 -right-96" />
        <div className="relative z-10 max-width text-center">
          <Badge variant="gradient" className="mb-6 px-4 py-1.5">
            AI Templates
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <GradientText gradient="mixed">AI Templates</GradientText>
          </h1>
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed mb-10">
            Start with a template, customize with AI. Choose from 12 powerful templates designed for every use case.
          </p>

          {/* Search bar */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search templates..."
              className="w-full h-14 pl-12 pr-4 rounded-2xl glass text-white placeholder:text-white/30 text-base focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all duration-300"
            />
          </div>
        </div>
      </section>

      {/* Templates */}
      <section className="section-padding pt-0">
        <div className="max-width">
          {/* Category chips */}
          <div className="flex items-center gap-2 flex-wrap mb-10 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300",
                  activeCategory === cat
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25"
                    : "glass glass-hover text-white/50"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            {filtered.map((template, i) => {
              const Icon = template.icon
              return (
                <motion.div
                  key={i}
                  variants={cardVariants}
                  whileHover={{ y: -6 }}
                  className="group relative"
                >
                  <div
                    className={cn(
                      "absolute inset-0 rounded-2xl bg-gradient-to-r from-accent via-secondary to-highlight opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                      "-z-10 blur-[1px]"
                    )}
                  />
                  <Card
                    variant="glass"
                    className="p-5 h-full flex flex-col gap-3 relative bg-background/90 backdrop-blur-xl"
                  >
                    <div className="flex items-start justify-between">
                      <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-white/10 group-hover:border-accent/30 transition-all duration-300">
                        <Icon className="w-5 h-5 text-white/70 group-hover:text-accent transition-colors duration-300" />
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

                    <Button
                      variant="glass"
                      size="sm"
                      className="w-full gap-1 group/btn mt-1"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-accent" />
                      Use Template
                      <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                    </Button>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <Search className="w-12 h-12 text-white/10 mx-auto mb-4" />
              <p className="text-white/40 text-lg">No templates found</p>
              <p className="text-white/30 text-sm mt-1">Try a different search or category</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
