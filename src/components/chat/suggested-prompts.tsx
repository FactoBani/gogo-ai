"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import { motion } from "framer-motion"
import { RefreshCw, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

const PROMPT_POOL = [
  "Write a professional email",
  "Summarize this document",
  "Generate React code",
  "Analyze sales data",
  "Translate to Spanish",
  "Create a marketing plan",
  "Explain quantum computing",
  "Debug my code",
  "Draft a blog post",
  "Compare two frameworks",
  "Write a SQL query",
  "Design a REST API",
  "Optimize this algorithm",
  "Create a color palette",
  "Write unit tests",
  "Explain this concept simply",
  "Generate regex pattern",
  "Plan a project roadmap",
  "Review my resume",
  "Create a data dashboard",
]

function getRandomPrompts(count: number, exclude?: string[]): string[] {
  const pool = exclude ? PROMPT_POOL.filter((p) => !exclude.includes(p)) : PROMPT_POOL
  const shuffled = [...pool].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

interface SuggestedPromptsProps {
  onPromptClick: (prompt: string) => void
}

export function SuggestedPrompts({ onPromptClick }: SuggestedPromptsProps) {
  const [prompts, setPrompts] = useState<string[]>([])
  const [refreshing, setRefreshing] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [showLeftFade, setShowLeftFade] = useState(false)
  const [showRightFade, setShowRightFade] = useState(true)

  useEffect(() => {
    setPrompts(getRandomPrompts(8))
  }, [])

  const handleScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setShowLeftFade(el.scrollLeft > 4)
    setShowRightFade(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }, [])

  const refresh = useCallback(() => {
    setRefreshing(true)
    setTimeout(() => {
      setPrompts(getRandomPrompts(8, prompts))
      setRefreshing(false)
    }, 400)
  }, [prompts])

  return (
    <div className="relative">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-3.5 h-3.5 text-accent" />
        <span className="text-xs text-white/50 font-medium">Suggestions</span>
        <button
          onClick={refresh}
          className={cn(
            "ml-auto w-6 h-6 rounded-lg flex items-center justify-center",
            "hover:bg-white/10 transition-colors",
            "text-white/30 hover:text-white/60"
          )}
        >
          <motion.div
            animate={refreshing ? { rotate: 360 } : {}}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <RefreshCw className="w-3 h-3" />
          </motion.div>
        </button>
      </div>

      <div className="relative">
        {showLeftFade && (
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#050816] to-transparent z-10 pointer-events-none" />
        )}
        {showRightFade && (
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#050816] to-transparent z-10 pointer-events-none" />
        )}

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          {prompts.map((prompt, i) => (
            <motion.button
              key={prompt}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.2 }}
              onClick={() => onPromptClick(prompt)}
              className={cn(
                "flex-shrink-0 px-3.5 py-2 rounded-xl text-xs whitespace-nowrap",
                "glass glass-hover",
                "text-white/60 hover:text-white/90",
                "border border-white/[0.06] hover:border-accent/30",
                "transition-all duration-200"
              )}
            >
              {prompt}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
