"use client"

import { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import {
  FileText,
  Home,
  Sparkles,
  CreditCard,
  Layout,
  Code,
  BookOpen,
  User,
  Mail,
  HelpCircle,
  type LucideIcon,
} from "lucide-react"
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command"

interface PageItem {
  label: string
  href: string
  icon: LucideIcon
}

const pages: PageItem[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "Features", href: "/#features", icon: Sparkles },
  { label: "Solutions", href: "/#solutions", icon: Layout },
  { label: "Pricing", href: "/pricing", icon: CreditCard },
  { label: "Templates", href: "/templates", icon: FileText },
  { label: "API", href: "/#api", icon: Code },
  { label: "Blog", href: "/blog", icon: BookOpen },
  { label: "About", href: "/about", icon: User },
  { label: "Contact", href: "/contact", icon: Mail },
  { label: "Documentation", href: "/docs", icon: HelpCircle },
]

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  const handleSelect = useCallback(
    (href: string) => {
      setOpen(false)
      router.push(href)
    },
    [router]
  )

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search pages..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          {pages.map((page) => {
            const Icon = page.icon
            return (
              <CommandItem
                key={page.href}
                onSelect={() => handleSelect(page.href)}
              >
                <Icon className="mr-2 h-4 w-4" />
                <span>{page.label}</span>
              </CommandItem>
            )
          })}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
