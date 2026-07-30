"use client"

import { type ReactNode } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Sparkles, Layout, CreditCard, FileText, Code, BookOpen, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface MobileNavProps {
  open: boolean
  onClose: () => void
}

interface LinkItem {
  label: string
  href: string
  icon: LucideIcon
}

const links: LinkItem[] = [
  { label: "Features", href: "#features", icon: Sparkles },
  { label: "Solutions", href: "#solutions", icon: Layout },
  { label: "Pricing", href: "#pricing", icon: CreditCard },
  { label: "Templates", href: "#templates", icon: FileText },
  { label: "API", href: "#api", icon: Code },
  { label: "Blog", href: "/blog", icon: BookOpen },
]

const drawerVariants = {
  hidden: { x: "100%" },
  visible: { x: 0 },
}

const linkVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.05, type: "spring", stiffness: 300, damping: 25 },
  }),
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={drawerVariants}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-72 max-w-[80vw] bg-background/95 backdrop-blur-2xl border-l border-white/10 z-50 flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <span className="text-lg font-bold">
                <span className="text-gradient">Gogo Ai</span>
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex-1 p-4 space-y-1 overflow-y-auto no-scrollbar">
              {links.map((link, i) => {
                const Icon = link.icon
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    custom={i}
                    variants={linkVariants}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-200"
                    onClick={onClose}
                  >
                    <Icon className="h-4 w-4" />
                    {link.label}
                  </motion.a>
                )
              })}
            </div>

            <div className="p-4 border-t border-white/10 space-y-2">
              <Button variant="ghost" className="w-full" onClick={onClose}>
                Sign In
              </Button>
              <Button variant="gradient" className="w-full" onClick={onClose}>
                Get Started
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
