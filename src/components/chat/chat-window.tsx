"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "next-themes"
import {
  Send,
  Mic,
  Image,
  X,
  ChevronDown,
  Bot,
  User,
  Sparkles,
  Sun,
  Moon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { ChatMessage, type ChatMessageData } from "./chat-message"
import { ModelSelector } from "./model-selector"
import { VoiceInput } from "./voice-input"
import { FileUpload } from "./file-upload"
import { SuggestedPrompts } from "./suggested-prompts"

const MOCK_RESPONSES: Record<string, string[]> = {
  default: [
    "I understand what you're looking for. Let me help you with that. Based on my analysis, here's what I recommend:\n\n1. **First step** - Start by identifying the core requirements\n2. **Second step** - Evaluate available options against your criteria\n3. **Third step** - Implement the solution with proper testing\n\nWould you like me to elaborate on any of these steps?",
    "Great question! Here's a comprehensive breakdown:\n\n```typescript\nconst solution = {\n  approach: \"modular\",\n  tools: [\"React\", \"TypeScript\", \"Tailwind\"],\n  status: \"ready\"\n}\n```\n\nThe key consideration here is scalability. By using a modular approach, you ensure that future modifications won't require rewriting the entire codebase.",
    "That's an interesting perspective. Let me share some thoughts:\n\n**Key Points:**\n- Efficiency is paramount in modern development\n- User experience should drive technical decisions\n- Testing ensures long-term maintainability\n\nHere's a simple example:\n```\nfunction optimize(input: string): string {\n  return input.trim().toLowerCase()\n}\n```\n\nThis pattern is commonly used in form handling and data normalization tasks.",
  ],
  "Write a professional email": ["Certainly! Here's a professional email template:\n\n---\n\n**Subject:** Proposal for Collaboration\n\nDear [Recipient],\n\nI hope this message finds you well. I'm reaching out to discuss a potential collaboration opportunity that I believe would be mutually beneficial.\n\nOur team specializes in [your expertise], and we've been following [their company]'s impressive work in [their field]. We have an idea that combines our strengths:\n\n- Leverage our **technical expertise** in AI/ML\n- Combine with your **market presence**\n- Create a **unique value proposition**\n\nWould you be available for a brief call next week to discuss this further?\n\nBest regards,\n[Your Name]"],
  "Summarize this document": ["Here's a concise summary:\n\n**Main Points:**\n\n1. **Core Concept** - The document discusses modern approaches to problem-solving using AI-powered tools and methodologies\n2. **Methodology** - It proposes a hybrid approach combining traditional practices with emerging technologies\n3. **Key Findings** - Teams that adopt this hybrid model see a 40% improvement in efficiency\n4. **Recommendations** - Start with small pilot projects, measure results, then scale gradually\n\n**Bottom Line:** The document advocates for incremental adoption of AI tools while maintaining human oversight."],
  "Generate React code": ["Here's a production-ready React component:\n\n```tsx\nimport { useState, useEffect } from 'react'\nimport { motion } from 'framer-motion'\n\ninterface DataPoint {\n  id: string\n  value: number\n  label: string\n}\n\nfunction DataDashboard({ data }: { data: DataPoint[] }) {\n  const [selected, setSelected] = useState<string | null>(null)\n  const [isLoading, setIsLoading] = useState(true)\n\n  useEffect(() => {\n    const timer = setTimeout(() => setIsLoading(false), 1000)\n    return () => clearTimeout(timer)\n  }, [])\n\n  if (isLoading) {\n    return (\n      <div className=\"flex items-center justify-center h-64\">\n        <motion.div\n          animate={{ rotate: 360 }}\n          transition={{ duration: 1, repeat: Infinity, ease: \"linear\" }}\n          className=\"w-8 h-8 border-2 border-accent border-t-transparent rounded-full\"\n        />\n      </div>\n    )\n  }\n\n  return (\n    <div className=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4\">\n      {data.map((point) => (\n        <motion.div\n          key={point.id}\n          whileHover={{ scale: 1.02 }}\n          onClick={() => setSelected(point.id)}\n          className=\"glass p-4 rounded-xl cursor-pointer\"\n        >\n          <h3 className=\"text-sm font-medium text-white/70\">{point.label}</h3>\n          <p className=\"text-2xl font-bold text-accent mt-1\">{point.value}</p>\n        </motion.div>\n      ))}\n    </div>\n  )\n}\n\nexport default DataDashboard\n```\n\nThis component features loading states, hover animations, and responsive grid layout."],
  "Analyze data": ["Here's my data analysis:\n\n**Dataset Overview:**\n- Total records: 1,247\n- Features analyzed: 12\n- Time period: Q1-Q4 2024\n\n**Key Insights:**\n\n1. **Trend Detection**\n   - Revenue increased by **23.4%** YoY\n   - Customer acquisition cost decreased by **15%**\n   - User engagement peaked in Q3\n\n2. **Anomalies Found**\n   - Unusual spike in traffic on March 15 (bot activity suspected)\n   - Drop in conversion rate during holiday weekend\n\n3. **Recommendations**\n   ```\n   - Increase marketing spend in high-performing channels\n   - Optimize onboarding flow (current drop-off: 34%)\n   - A/B test pricing page layout\n   ```\n\nWould you like me to dive deeper into any specific metric?"],
  "Translate to Spanish": ["Here's the translation:\n\n**English:** Hello, how can I help you today? I'm your AI assistant powered by advanced language models.\n\n**Spanish:** ¡Hola! ¿Cómo puedo ayudarte hoy? Soy tu asistente de IA impulsado por modelos de lenguaje avanzados.\n\n---\n\n**Common Phrases:**\n\n| English | Spanish |\n|---------|--------|\n| Good morning | Buenos días |\n| Thank you | Gracias |\n| Please | Por favor |\n| You're welcome | De nada |\n\nWould you like me to translate anything else?"],
  "Create a marketing plan": ["Here's a comprehensive marketing plan:\n\n**Executive Summary**\nA data-driven marketing strategy targeting **tech-savvy professionals** aged 25-45.\n\n**Channels:**\n1. **Content Marketing** (40% of budget)\n   - Blog posts: 4x/month\n   - Video tutorials: 2x/month\n   - Case studies: 1x/month\n\n2. **Social Media** (30% of budget)\n   - LinkedIn: thought leadership\n   - Twitter/X: community engagement\n   - YouTube: product demos\n\n3. **Paid Advertising** (30% of budget)\n   - Google Ads: high-intent keywords\n   - LinkedIn Sponsored: B2B targeting\n\n**KPIs to Track:**\n- Customer Acquisition Cost (CAC)\n- Lifetime Value (LTV)\n- Conversion Rate\n- Engagement Rate\n\n**Timeline:** 6 months with monthly reviews."],
  "Explain quantum computing": ["Here's a simple explanation of quantum computing:\n\n**The Basics**\n\nClassical computers use **bits** (0 or 1). Quantum computers use **qubits** which can be both 0 and 1 at the same time (superposition).\n\n**Key Concepts:**\n\n1. **Superposition** - Like a spinning coin that's both heads and tails until it lands\n2. **Entanglement** - Two qubits can be linked so measuring one instantly affects the other\n3. **Quantum Interference** - Amplifying correct answers while canceling wrong ones\n\n**Why It Matters:**\n```\nClassical: 2^n operations for n bits\nQuantum: 2^n operations with n qubits\n```\n\nThis means certain problems that would take **thousands of years** on classical computers could be solved in **minutes** on quantum computers.\n\n**Current Limitations:**\n- Qubits are unstable (decoherence)\n- Requires near absolute zero temperatures\n- Error correction is a major challenge\n\nThink of it as computing at the **atomic level** - weird, powerful, and just getting started!"],
  "Debug my code": ["Let me debug your code. Here's what I found:\n\n**Issue:** Potential race condition in async operation\n\n```typescript\n// Problematic code\nconst data = await fetchData()\nsetState(data)\n// State may be stale if component unmounts\n```\n\n**Solution:**\n\n```typescript\nimport { useEffect, useRef } from 'react'\n\nfunction useSafeAsync() {\n  const isMounted = useRef(true)\n\n  useEffect(() => {\n    return () => { isMounted.current = false }\n  }, [])\n\n  const safeFetch = async (url: string) => {\n    try {\n      const data = await fetch(url).then(r => r.json())\n      if (isMounted.current) {\n        return data\n      }\n    } catch (error) {\n      console.error('Fetch error:', error)\n      throw error\n    }\n  }\n\n  return { safeFetch }\n}\n```\n\n**Additional issues detected:**\n- Missing error boundary wrapper\n- Unused variable `count` on line 42\n- Consider adding loading states\n\nLet me know if you need me to fix anything else!"],
}

function getRandomResponse(input: string): string {
  const lower = input.toLowerCase()
  for (const [key, responses] of Object.entries(MOCK_RESPONSES)) {
    if (key !== "default" && lower.includes(key.toLowerCase().slice(0, 10))) {
      return responses[Math.floor(Math.random() * responses.length)]
    }
  }
  const defaultResponses = MOCK_RESPONSES.default
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
}

async function fetchAIResponse(
  messages: { role: string; content: string }[],
  model: string,
  onChunk: (chunk: string) => void,
  onDone: (fullText: string) => void,
  onError: (err: string) => void
) {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages, model }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const reader = res.body?.getReader()
    if (!reader) throw new Error("No reader")
    const decoder = new TextDecoder()
    let fullText = ""
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      const chunk = decoder.decode(value, { stream: true })
      fullText += chunk
      onChunk(chunk)
    }
    onDone(fullText)
  } catch (err: any) {
    onError(err.message || "Request failed")
  }
}

let messageCounter = 0

function generateId(): string {
  messageCounter++
  return `msg-${Date.now()}-${messageCounter}`
}

interface ChatWindowProps {
  onClose?: () => void
  onMinimize?: () => void
  embedded?: boolean
}

export function ChatWindow({ onClose, onMinimize, embedded }: ChatWindowProps) {
  const [messages, setMessages] = useState<ChatMessageData[]>([])
  const [input, setInput] = useState("")
  const [selectedModel, setSelectedModel] = useState("gpt-4o")
  const [isThinking, setIsThinking] = useState(false)
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null)
  const [showSuggestions, setShowSuggestions] = useState(true)
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([])
  const { theme, setTheme } = useTheme()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const messagesRef = useRef(messages)
  messagesRef.current = messages

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, isThinking, scrollToBottom])

  const handleSend = useCallback(() => {
    const text = input.trim()
    if (!text || isThinking) return

    const userMessage: ChatMessageData = {
      id: generateId(),
      role: "user",
      content: text,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setShowSuggestions(false)
    setIsThinking(true)

    const assistantId = generateId()

    setMessages((prev) => [
      ...prev,
      { id: assistantId, role: "assistant", content: "", timestamp: new Date() },
    ])

    setStreamingMessageId(assistantId)

    const currentMessages = messagesRef.current
    fetchAIResponse(
      [...currentMessages, userMessage].map((m) => ({ role: m.role, content: m.content })),
      selectedModel,
      (chunk) => {
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, content: m.content + chunk } : m))
        )
      },
      () => {
        setStreamingMessageId(null)
        setIsThinking(false)
      },
      () => {
        const fallback = getRandomResponse(text)
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, content: fallback } : m))
        )
        setStreamingMessageId(null)
        setIsThinking(false)
      }
    )
  }, [input, isThinking, selectedModel])

  const handlePromptClick = useCallback(
    (prompt: string) => {
      setInput(prompt)
      setTimeout(() => {
        inputRef.current?.focus()
      }, 100)
    },
    []
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault()
        handleSend()
      }
    },
    [handleSend]
  )

  const handleFilesChange = useCallback((files: any[]) => {
    setUploadedFiles(files)
  }, [])

  const isLight = theme === "light"

  return (
    <div
      className={cn(
        "flex flex-col h-full rounded-3xl overflow-hidden",
        "glass border-white/[0.08]",
        "shadow-[0_20px_60px_0_rgba(0,0,0,0.3)]"
      )}
    >
      {/* Header */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 md:px-6 py-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent via-secondary to-highlight flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="text-base font-bold bg-gradient-to-r from-accent via-secondary to-highlight bg-clip-text text-transparent">
              Gogo Ai
            </h2>
            <p className="text-[10px] text-white/30 hidden sm:block">Premium AI Assistant</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ModelSelector selected={selectedModel} onSelect={setSelectedModel} />
          <button
            onClick={() => setTheme(isLight ? "dark" : "light")}
            className={cn(
              "w-8 h-8 rounded-xl flex items-center justify-center",
              "glass glass-hover",
              "text-white/40 hover:text-white/80",
              "transition-all duration-200"
            )}
          >
            {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
          </button>
          {onMinimize && (
            <button
              onClick={onMinimize}
              className={cn(
                "w-8 h-8 rounded-xl flex items-center justify-center",
                "glass glass-hover",
                "text-white/40 hover:text-white/80",
                "transition-all duration-200"
              )}
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              className={cn(
                "w-8 h-8 rounded-xl flex items-center justify-center",
                "glass glass-hover",
                "text-white/40 hover:text-white/80",
                "transition-all duration-200"
              )}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-4 space-y-4 scroll-smooth">
        {messages.length === 0 && !isThinking ? (
          <div className="flex flex-col items-center justify-center h-full min-h-[300px]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-md"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 via-secondary/20 to-highlight/20 border border-white/[0.06] flex items-center justify-center mx-auto mb-5">
                <Sparkles className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-xl font-bold text-white/90 mb-2">
                How can I help you today?
              </h2>
              <p className="text-sm text-white/40 leading-relaxed">
                I&apos;m your AI assistant powered by{" "}
                <span className="text-accent">advanced language models</span>. Ask me anything —
                from writing code to analyzing data.
              </p>
            </motion.div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message}
                isStreaming={message.id === streamingMessageId}
              />
            ))}

            {isThinking && !streamingMessageId && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary/40 to-accent/40 border border-white/[0.06] flex items-center justify-center backdrop-blur-xl">
                  <Bot className="w-4 h-4 text-accent" />
                </div>
                <div className="glass rounded-2xl px-4 py-3 border border-white/[0.06]">
                  <div className="flex items-center gap-1.5">
                    <motion.span
                      className="w-2 h-2 rounded-full bg-accent/60"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                    />
                    <motion.span
                      className="w-2 h-2 rounded-full bg-secondary/60"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                    />
                    <motion.span
                      className="w-2 h-2 rounded-full bg-highlight/60"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested prompts */}
      {showSuggestions && messages.length === 0 && (
        <div className="flex-shrink-0 px-4 md:px-6 pb-3">
          <SuggestedPrompts onPromptClick={handlePromptClick} />
        </div>
      )}

      {/* Input area */}
      <div className="flex-shrink-0 px-4 md:px-6 pb-4 pt-2 border-t border-white/[0.06]">
        <div className="flex items-end gap-2">
          <div className="flex-1 flex items-end gap-2 glass rounded-2xl border border-white/[0.06] px-3 py-2 min-h-[44px]">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              rows={1}
              className={cn(
                "flex-1 bg-transparent text-sm text-white placeholder:text-white/30",
                "outline-none resize-none leading-relaxed",
                "max-h-[120px] scrollbar-thin"
              )}
              style={{ scrollbarWidth: "thin" }}
            />
            <div className="flex items-center gap-1 flex-shrink-0">
              <VoiceInput disabled={isThinking} />
              <div className="relative">
                <FileUpload onFilesChange={handleFilesChange} />
              </div>
              <button
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center",
                  "glass glass-hover",
                  "text-white/40 hover:text-white/80",
                  "transition-all duration-200"
                )}
              >
                <Image alt="" className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <button
            onClick={handleSend}
            disabled={!input.trim() || isThinking}
            className={cn(
              "w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0",
              "bg-gradient-to-r from-accent to-secondary",
              "text-white shadow-lg shadow-accent/20",
              "hover:shadow-xl hover:shadow-accent/30",
              "active:scale-[0.95]",
              "transition-all duration-200",
              "disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100"
            )}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
