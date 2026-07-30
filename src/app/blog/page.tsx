"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Calendar,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Tag,
  User,
  Search,
} from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface BlogPost {
  title: string
  excerpt: string
  author: string
  date: string
  readTime: string
  tags: string[]
  category: string
  image: string
}

const posts: BlogPost[] = [
  {
    title: "How to Supercharge Your Workflow with AI",
    excerpt: "Discover practical strategies to integrate AI into your daily workflow and boost productivity by up to 10x.",
    author: "Alex Chen",
    date: "Mar 15, 2026",
    readTime: "8 min read",
    tags: ["Productivity", "Workflow"],
    category: "Guides",
    image: "AI",
  },
  {
    title: "The Future of Conversational AI",
    excerpt: "Explore the cutting-edge advancements in conversational AI and what they mean for businesses and consumers.",
    author: "Sarah Miller",
    date: "Mar 12, 2026",
    readTime: "12 min read",
    tags: ["AI", "Trends"],
    category: "Industry",
    image: "AI",
  },
  {
    title: "10 Ways AI is Transforming Customer Support",
    excerpt: "From instant responses to personalized experiences, see how AI is revolutionizing customer service.",
    author: "James Wilson",
    date: "Mar 10, 2026",
    readTime: "6 min read",
    tags: ["Customer Support", "Automation"],
    category: "Use Cases",
    image: "AI",
  },
  {
    title: "Building Custom GPTs: A Beginner's Guide",
    excerpt: "Learn how to create and deploy custom GPT models tailored to your specific business needs.",
    author: "Emily Zhang",
    date: "Mar 8, 2026",
    readTime: "10 min read",
    tags: ["GPT", "Development"],
    category: "Tutorials",
    image: "AI",
  },
  {
    title: "AI Security Best Practices for Enterprise",
    excerpt: "Ensure your AI deployments are secure with these enterprise-grade security best practices.",
    author: "Marcus Johnson",
    date: "Mar 5, 2026",
    readTime: "9 min read",
    tags: ["Security", "Enterprise"],
    category: "Guides",
    image: "AI",
  },
  {
    title: "Comparing GPT-4o, Claude 3.5, and Gemini Pro",
    excerpt: "An in-depth comparison of the top AI models to help you choose the right one for your use case.",
    author: "Priya Patel",
    date: "Mar 3, 2026",
    readTime: "14 min read",
    tags: ["Models", "Comparison"],
    category: "Industry",
    image: "AI",
  },
]

const categories = ["All", "Guides", "Tutorials", "Industry", "Use Cases"]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

function getImageGradient(title: string) {
  const gradients = [
    "from-accent/20 to-secondary/20",
    "from-secondary/20 to-highlight/20",
    "from-highlight/20 to-accent/20",
    "from-purple-500/20 to-cyan-500/20",
    "from-emerald-500/20 to-blue-500/20",
  ]
  let hash = 0
  for (let i = 0; i < title.length; i++) {
    hash = title.charCodeAt(i) + ((hash << 5) - hash)
  }
  return gradients[Math.abs(hash) % gradients.length]
}

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredPosts =
    activeCategory === "All"
      ? posts
      : posts.filter((p) => p.category === activeCategory)

  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="gradient-orb -top-96 -left-96" />
        <div className="gradient-orb-2 -bottom-96 -right-96" />
        <div className="relative z-10 max-width text-center">
          <Badge variant="gradient" className="mb-6 px-4 py-1.5">
            Our Blog
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <GradientText gradient="mixed">Blog & Resources</GradientText>
          </h1>
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            Insights, tutorials, and news from the Gogo Ai team. Stay up to date with the latest in AI.
          </p>
        </div>
      </section>

      {/* Category filter */}
      <section className="section-padding pt-0">
        <div className="max-width">
          <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
                  activeCategory === cat
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25"
                    : "glass glass-hover text-white/60"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Blog grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredPosts.map((post, i) => (
              <motion.div key={i} variants={cardVariants} whileHover={{ y: -6 }}>
                <Card
                  variant="glass"
                  className="group h-full flex flex-col overflow-hidden cursor-pointer"
                >
                  {/* Image placeholder */}
                  <div
                    className={cn(
                      "h-48 bg-gradient-to-br flex items-center justify-center",
                      getImageGradient(post.title)
                    )}
                  >
                    <span className="text-5xl font-bold text-white/10 select-none">
                      {post.title.charAt(0)}
                    </span>
                  </div>

                  <CardContent className="p-5 flex flex-col flex-1">
                    {/* Tags */}
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-[10px]">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <h3 className="text-lg font-semibold text-white/90 mb-2 leading-snug group-hover:text-accent transition-colors duration-300">
                      {post.title}
                    </h3>

                    <p className="text-sm text-white/50 leading-relaxed mb-4 flex-1">
                      {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between text-xs text-white/40 pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-accent/30 to-secondary/30 flex items-center justify-center">
                          <span className="text-[8px] font-bold text-white">
                            {post.author.split(" ").map((n) => n[0]).join("")}
                          </span>
                        </div>
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {post.date.split(",")[0]}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime.split(" ")[0]}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-12">
            <Button variant="glass" size="sm" className="w-10 h-10 p-0" disabled>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="gradient" size="sm" className="w-10 h-10 p-0">
              1
            </Button>
            <Button variant="glass" size="sm" className="w-10 h-10 p-0">
              2
            </Button>
            <Button variant="glass" size="sm" className="w-10 h-10 p-0">
              3
            </Button>
            <span className="text-white/30 px-1">...</span>
            <Button variant="glass" size="sm" className="w-10 h-10 p-0">
              12
            </Button>
            <Button variant="glass" size="sm" className="w-10 h-10 p-0">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
