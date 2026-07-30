"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Maximize2, Minimize2, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { ChatWindow } from "./chat-window"

interface ChatDemoProps {
  isEmbedded?: boolean
  onClose?: () => void
}

export function ChatDemo({ isEmbedded = false, onClose }: ChatDemoProps) {
  const [isFullScreen, setIsFullScreen] = useState(false)

  const toggleFullScreen = useCallback(() => {
    setIsFullScreen((prev) => !prev)
  }, [])

  const handleClose = useCallback(() => {
    if (isFullScreen) {
      setIsFullScreen(false)
    } else {
      onClose?.()
    }
  }, [isFullScreen, onClose])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isFullScreen) {
          setIsFullScreen(false)
        } else {
          onClose?.()
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        if (e.target instanceof HTMLElement) {
          const sendButton = document.querySelector('[data-send-button]')
          if (sendButton instanceof HTMLButtonElement) {
            sendButton.click()
          }
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isFullScreen, onClose])

  useEffect(() => {
    if (isFullScreen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isFullScreen])

  const containerClasses = cn(
    "relative",
    isFullScreen
      ? "fixed inset-0 z-50 p-4 md:p-6 bg-[#050816]/95 backdrop-blur-2xl"
      : isEmbedded
        ? "w-full h-full min-h-[600px]"
        : "w-full max-w-4xl mx-auto h-[700px]"
  )

  return (
    <div className={containerClasses}>
      <AnimatePresence mode="wait">
        <motion.div
          key={isFullScreen ? "fullscreen" : "normal"}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={cn(
            "h-full",
            isFullScreen && "max-w-5xl mx-auto"
          )}
        >
          <ChatWindow
            onClose={handleClose}
            onMinimize={isFullScreen ? toggleFullScreen : undefined}
            embedded={isEmbedded}
          />
        </motion.div>
      </AnimatePresence>

      {/* Full screen toggle */}
      {!isEmbedded && !isFullScreen && (
        <button
          onClick={toggleFullScreen}
          className={cn(
            "absolute -top-3 -right-3 w-8 h-8 rounded-xl z-10",
            "glass glass-hover",
            "flex items-center justify-center",
            "text-white/40 hover:text-white/80",
            "transition-all duration-200"
          )}
          title="Toggle full screen"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      )}

      {isFullScreen && (
        <button
          onClick={toggleFullScreen}
          className={cn(
            "absolute top-2 right-2 md:top-4 md:right-4 w-9 h-9 rounded-xl z-10",
            "glass glass-hover",
            "flex items-center justify-center",
            "text-white/40 hover:text-white/80",
            "transition-all duration-200"
          )}
          title="Exit full screen"
        >
          <Minimize2 className="w-4 h-4" />
        </button>
      )}

      {/* Powered by badge */}
      <div className={cn(
        "flex items-center justify-center gap-1.5 mt-3",
        isFullScreen && "absolute bottom-4 left-1/2 -translate-x-1/2"
      )}>
        <span className="text-[10px] text-white/20 flex items-center gap-1">
          <Sparkles className="w-2.5 h-2.5" />
          Powered by{" "}
          <span className="text-white/30 font-medium">Gogo Ai</span>
        </span>
      </div>
    </div>
  )
}
