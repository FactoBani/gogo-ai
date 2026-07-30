"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mic, Square, Send, StopCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface VoiceInputProps {
  onRecordingComplete?: (duration: number) => void
  disabled?: boolean
}

function formatDuration(seconds: number) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
}

function WaveformBar({ active, delay }: { active: boolean; delay: number }) {
  return (
    <motion.div
      className={cn(
        "w-[3px] rounded-full",
        active ? "bg-accent" : "bg-white/20"
      )}
      animate={
        active
          ? {
              height: [8, 24, 12, 28, 16, 8],
              transition: {
                duration: 0.8,
                repeat: Infinity,
                delay,
                ease: "easeInOut",
              },
            }
          : { height: 8 }
      }
      style={{ height: 8 }}
    />
  )
}

export function VoiceInput({ onRecordingComplete, disabled }: VoiceInputProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [duration, setDuration] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const toggleRecording = useCallback(() => {
    if (isRecording) {
      setIsRecording(false)
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      onRecordingComplete?.(duration)
      setDuration(0)
    } else {
      setIsRecording(true)
    }
  }, [isRecording, duration, onRecordingComplete])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.code === "Space" && !e.repeat) {
        e.preventDefault()
        toggleRecording()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [toggleRecording])

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setDuration((prev) => prev + 1)
      }, 1000)
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }, [isRecording])

  const cancelRecording = useCallback(() => {
    setIsRecording(false)
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    setDuration(0)
  }, [])

  return (
    <AnimatePresence mode="wait">
      {isRecording ? (
        <motion.div
          key="recording"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.15 }}
          className={cn(
            "flex items-center gap-3 px-4 py-2.5 rounded-2xl",
            "glass border border-red-500/30",
            "shadow-[0_0_30px_rgba(239,68,68,0.1)]"
          )}
        >
          <div className="flex items-center gap-2">
            <motion.div
              className="w-2.5 h-2.5 rounded-full bg-red-500"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="text-sm text-white/80 font-medium">
              {formatDuration(duration)}
            </span>
          </div>

          <div className="flex items-center gap-[2px] h-8">
            {Array.from({ length: 20 }).map((_, i) => (
              <WaveformBar key={i} active={isRecording} delay={i * 0.04} />
            ))}
          </div>

          <span className="text-xs text-white/40 animate-pulse">Listening...</span>

          <div className="flex items-center gap-1.5 ml-2">
            <button
              onClick={cancelRecording}
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center",
                "hover:bg-white/10 transition-colors",
                "text-white/40 hover:text-white/80"
              )}
            >
              <Square className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={toggleRecording}
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center",
                "bg-accent/20 hover:bg-accent/30 transition-colors",
                "text-accent"
              )}
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.button
          key="mic"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.15 }}
          onClick={toggleRecording}
          disabled={disabled}
          className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center",
            "glass glass-hover",
            "text-white/40 hover:text-accent",
            "transition-all duration-200",
            disabled && "opacity-50 cursor-not-allowed"
          )}
        >
          <Mic className="w-4 h-4" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
