"use client"

import { useState, useEffect, useMemo, useCallback } from "react"
import { motion } from "framer-motion"
import { Bot, User, Copy, Check } from "lucide-react"
import { cn } from "@/lib/utils"

export interface ChatMessageData {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp?: Date
}

interface ChatMessageProps {
  message: ChatMessageData
  isStreaming?: boolean
  onComplete?: () => void
}

interface CodeBlockProps {
  code: string
  language?: string
}

function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [code])

  return (
    <div className="relative group my-3">
      <div className="absolute right-2 top-2 z-10">
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium
            bg-white/5 hover:bg-white/10 border border-white/10
            text-white/60 hover:text-white/80 transition-all duration-200"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div
        className={cn(
          "rounded-xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-xl overflow-hidden",
          "font-mono text-sm leading-relaxed"
        )}
      >
        {language && (
          <div className="px-4 py-1.5 border-b border-white/[0.06] text-xs text-white/40 font-sans">
            {language}
          </div>
        )}
        <pre className="p-4 overflow-x-auto">
          <code className="text-white/80">{code}</code>
        </pre>
      </div>
    </div>
  )
}

function parseMarkdown(text: string) {
  const segments: { type: "text" | "bold" | "inline-code" | "code-block" | "link"; content: string; url?: string }[] = []
  let remaining = text

  while (remaining.length > 0) {
    const codeBlockMatch = remaining.match(/^```(\w*)\n([\s\S]*?)```/)
    if (codeBlockMatch) {
      segments.push({ type: "code-block", content: codeBlockMatch[2], url: codeBlockMatch[1] })
      remaining = remaining.slice(codeBlockMatch[0].length)
      continue
    }

    const linkMatch = remaining.match(/^\[([^\]]+)\]\(([^)]+)\)/)
    if (linkMatch) {
      segments.push({ type: "link", content: linkMatch[1], url: linkMatch[2] })
      remaining = remaining.slice(linkMatch[0].length)
      continue
    }

    const boldMatch = remaining.match(/^\*\*([^*]+)\*\*/)
    if (boldMatch) {
      segments.push({ type: "bold", content: boldMatch[1] })
      remaining = remaining.slice(boldMatch[0].length)
      continue
    }

    const inlineCodeMatch = remaining.match(/^`([^`]+)`/)
    if (inlineCodeMatch) {
      segments.push({ type: "inline-code", content: inlineCodeMatch[1] })
      remaining = remaining.slice(inlineCodeMatch[0].length)
      continue
    }

    const newlineMatch = remaining.match(/^\n/)
    if (newlineMatch) {
      segments.push({ type: "text", content: "\n" })
      remaining = remaining.slice(1)
      continue
    }

    segments.push({ type: "text", content: remaining[0] })
    remaining = remaining.slice(1)
  }

  return segments
}

function ContentRenderer({ content }: { content: string }) {
  const segments = useMemo(() => parseMarkdown(content), [content])

  return (
    <div className="space-y-1">
      {segments.map((seg, i) => {
        switch (seg.type) {
          case "bold":
            return (
              <strong key={i} className="font-semibold text-white/90">
                {seg.content}
              </strong>
            )
          case "inline-code":
            return (
              <code
                key={i}
                className="px-1.5 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.06] text-accent font-mono text-sm"
              >
                {seg.content}
              </code>
            )
          case "code-block":
            return <CodeBlock key={i} code={seg.content} language={seg.url} />
          case "link":
            return (
              <a
                key={i}
                href={seg.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent/80 underline underline-offset-2 transition-colors"
              >
                {seg.content}
              </a>
            )
          case "text":
          default:
            if (seg.content === "\n") return <br key={i} />
            return <span key={i}>{seg.content}</span>
        }
      })}
    </div>
  )
}

function StreamingContent({ content }: { content: string }) {
  const [displayedLength, setDisplayedLength] = useState(0)
  const charsPerInterval = 3

  useEffect(() => {
    if (displayedLength < content.length) {
      const timer = setInterval(() => {
        setDisplayedLength((prev) => {
          const next = prev + charsPerInterval
          return next >= content.length ? content.length : next
        })
      }, 15)
      return () => clearInterval(timer)
    }
  }, [content, displayedLength])

  useEffect(() => {
    if (displayedLength === 0 && content.length > 0) {
      setDisplayedLength(Math.min(20, content.length))
    }
  }, [content, displayedLength])

  const visibleContent = content.slice(0, displayedLength)

  return (
    <span>
      <ContentRenderer content={visibleContent} />
      {displayedLength < content.length && (
        <span className="inline-block w-0.5 h-4 bg-accent/70 ml-0.5 animate-pulse align-text-bottom" />
      )}
    </span>
  )
}

export function ChatMessage({ message, isStreaming, onComplete }: ChatMessageProps) {
  const isUser = message.role === "user"
  const [showTimestamp, setShowTimestamp] = useState(false)

  useEffect(() => {
    if (!isStreaming && onComplete) {
      onComplete()
    }
  }, [isStreaming, onComplete])

  const formatTime = (date?: Date) => {
    if (!date) return ""
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: isUser ? 20 : -20, y: 10 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn("flex gap-3 w-full", isUser ? "justify-end" : "justify-start")}
      onMouseEnter={() => setShowTimestamp(true)}
      onMouseLeave={() => setShowTimestamp(false)}
    >
      {!isUser && (
        <div className="flex-shrink-0 mt-1">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary/40 to-accent/40 border border-white/[0.06] flex items-center justify-center backdrop-blur-xl">
            <Bot className="w-4 h-4 text-accent" />
          </div>
        </div>
      )}

      <div className={cn("flex flex-col gap-1 max-w-[80%] md:max-w-[70%]", isUser && "items-end")}>
        <div
          className={cn(
            "relative px-4 py-3 rounded-2xl text-sm leading-relaxed",
            isUser
              ? "bg-accent/20 border border-accent/30 text-white"
              : "glass border-white/[0.06] text-white/90"
          )}
        >
          {isUser ? (
            <ContentRenderer content={message.content} />
          ) : isStreaming ? (
            <StreamingContent content={message.content} />
          ) : (
            <ContentRenderer content={message.content} />
          )}
        </div>

        {showTimestamp && message.timestamp && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] text-white/30 px-1"
          >
            {formatTime(message.timestamp)}
          </motion.span>
        )}
      </div>

      {isUser && (
        <div className="flex-shrink-0 mt-1">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-highlight/40 to-accent/40 border border-white/[0.06] flex items-center justify-center backdrop-blur-xl">
            <User className="w-4 h-4 text-highlight" />
          </div>
        </div>
      )}
    </motion.div>
  )
}
