"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import * as DropdownMenu from "@radix-ui/react-dropdown-menu"
import { ChevronDown, Sparkles, Zap, Cpu, DollarSign, Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface Model {
  id: string
  name: string
  provider: string
  badge?: { label: string; color: string }
}

const MODELS: Model[] = [
  { id: "gpt-4o", name: "GPT-4o", provider: "OpenAI", badge: { label: "Best", color: "accent" } },
  { id: "claude-3.5-sonnet", name: "Claude 3.5 Sonnet", provider: "Anthropic", badge: { label: "Smart", color: "secondary" } },
  { id: "gemini-pro", name: "Gemini Pro", provider: "Google", badge: { label: "Fast", color: "highlight" } },
  { id: "llama-3", name: "Llama 3", provider: "Meta", badge: { label: "Open", color: "secondary" } },
  { id: "mistral-large", name: "Mistral Large", provider: "Mistral", badge: { label: "Efficient", color: "accent" } },
  { id: "deepseek", name: "DeepSeek", provider: "DeepSeek", badge: { label: "Cheap", color: "highlight" } },
  { id: "grok", name: "Grok", provider: "xAI", badge: { label: "New", color: "accent" } },
  { id: "openrouter", name: "OpenRouter", provider: "OpenRouter", badge: { label: "Multi", color: "secondary" } },
]

const badgeColors: Record<string, string> = {
  accent: "bg-accent/20 text-accent border-accent/30",
  secondary: "bg-secondary/20 text-secondary border-secondary/30",
  highlight: "bg-highlight/20 text-highlight border-highlight/30",
}

interface ModelSelectorProps {
  selected: string
  onSelect: (id: string) => void
}

export function ModelSelector({ selected, onSelect }: ModelSelectorProps) {
  const [open, setOpen] = useState(false)
  const currentModel = MODELS.find((m) => m.id === selected) ?? MODELS[0]

  return (
    <DropdownMenu.Root open={open} onOpenChange={setOpen}>
      <DropdownMenu.Trigger asChild>
        <button
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm",
            "glass glass-hover",
            "text-white/80 hover:text-white",
            "transition-all duration-200"
          )}
        >
          <Sparkles className="w-3.5 h-3.5 text-accent" />
          <span className="hidden sm:inline">{currentModel.name}</span>
          <span className="sm:hidden">{currentModel.provider}</span>
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-3.5 h-3.5 text-white/40" />
          </motion.div>
        </button>
      </DropdownMenu.Trigger>

      <AnimatePresence>
        {open && (
          <DropdownMenu.Portal forceMount>
            <DropdownMenu.Content asChild sideOffset={4} align="start">
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className={cn(
                  "z-50 min-w-[220px] p-1.5 mt-1 rounded-2xl",
                  "glass border-white/[0.06]",
                  "shadow-[0_20px_60px_0_rgba(0,0,0,0.4)]"
                )}
              >
                <div className="px-2.5 py-1.5 mb-1">
                  <p className="text-[10px] uppercase tracking-widest text-white/30 font-semibold">Select Model</p>
                </div>

                {MODELS.map((model) => {
                  const isSelected = model.id === selected
                  return (
                    <DropdownMenu.Item key={model.id} asChild>
                      <button
                        onClick={() => {
                          onSelect(model.id)
                          setOpen(false)
                        }}
                        className={cn(
                          "w-full flex items-center gap-3 px-2.5 py-2.5 rounded-xl text-sm transition-all duration-200",
                          "text-white/70 hover:text-white",
                          isSelected
                            ? "bg-accent/10 border border-accent/20"
                            : "hover:bg-white/[0.04] border border-transparent"
                        )}
                      >
                        <div
                          className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold",
                            "bg-gradient-to-br from-secondary/30 to-accent/30 border border-white/[0.06]"
                          )}
                        >
                          {model.provider[0]}
                        </div>

                        <div className="flex-1 text-left">
                          <div className="font-medium text-white/90">{model.name}</div>
                          <div className="text-[11px] text-white/40">{model.provider}</div>
                        </div>

                        {model.badge && (
                          <span
                            className={cn(
                              "px-2 py-0.5 rounded-full text-[10px] font-semibold border",
                              badgeColors[model.badge.color]
                            )}
                          >
                            {model.badge.label}
                          </span>
                        )}

                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center">
                            <Check className="w-3 h-3 text-accent" />
                          </div>
                        )}
                      </button>
                    </DropdownMenu.Item>
                  )
                })}

                <div className="mt-1 px-2.5 py-2 border-t border-white/[0.06]">
                  <p className="text-[10px] text-white/30 text-center">
                    Powered by multiple providers
                  </p>
                </div>
              </motion.div>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        )}
      </AnimatePresence>
    </DropdownMenu.Root>
  )
}
