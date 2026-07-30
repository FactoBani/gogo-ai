"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Avatar } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface Testimonial {
  name: string
  title: string
  company: string
  quote: string
  initials: string
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah Chen",
    title: "CEO",
    company: "TechCorp",
    quote:
      "Gogo Ai has completely transformed how our team handles customer support. We've reduced response times by 80% and our customers couldn't be happier. The AI understands context better than any other tool we've tried.",
    initials: "SC",
  },
  {
    name: "Marcus Johnson",
    title: "Head of Marketing",
    company: "DataFlow",
    quote:
      "The content generation capabilities are incredible. We're producing twice as much content in half the time. The AI writing templates alone have saved us thousands in freelance costs.",
    initials: "MJ",
  },
  {
    name: "Elena Rodriguez",
    title: "CTO",
    company: "CloudNine",
    quote:
      "As a tech company, we needed an AI solution that could handle complex code analysis and documentation. Gogo Ai exceeded our expectations. It's like having a senior developer on call 24/7.",
    initials: "ER",
  },
  {
    name: "James Park",
    title: "Director of Operations",
    company: "SmartSoft",
    quote:
      "The file analysis feature is a game-changer. We process hundreds of PDFs daily, and Gogo Ai extracts the key information in seconds. What used to take hours now takes minutes.",
    initials: "JP",
  },
  {
    name: "Lisa Thompson",
    title: "Founder",
    company: "NexGen Solutions",
    quote:
      "I've tried dozens of AI tools, and Gogo Ai is the only one that truly delivers on its promises. The multi-model support means I can always pick the best AI for each specific task.",
    initials: "LT",
  },
  {
    name: "David Kim",
    title: "VP of Engineering",
    company: "InnovateTech",
    quote:
      "The workflow automation capabilities have streamlined our entire development pipeline. From code reviews to documentation, Gogo Ai handles it all seamlessly.",
    initials: "DK",
  },
  {
    name: "Anna Martinez",
    title: "Content Director",
    company: "MediaPro",
    quote:
      "The image understanding feature is remarkably accurate. We use it for content moderation and metadata generation, and it's reduced our manual review time by 70%.",
    initials: "AM",
  },
  {
    name: "Tom Wilson",
    title: "Customer Success Manager",
    company: "ServiceFirst",
    quote:
      "Our support team handles 5x more tickets since implementing Gogo Ai. The AI is empathetic, accurate, and learns from every interaction. It's revolutionized our customer experience.",
    initials: "TW",
  },
]

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const totalSlides = Math.ceil(testimonials.length / 2)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % totalSlides)
  }, [totalSlides])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides)
  }, [totalSlides])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next, isPaused])

  const visible = testimonials.slice(current * 2, current * 2 + 2)

  return (
    <section
      id="testimonials"
      className="relative section-padding overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="gradient-orb top-1/3 -left-96 -translate-y-1/2" />
      <div className="gradient-orb-2 top-2/3 -right-96 -translate-y-1/2" />

      <div className="relative z-10 max-width">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <GradientText gradient="mixed">
              Loved by Teams Worldwide
            </GradientText>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            See what our customers say about Gogo Ai
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:grid grid-cols-2 gap-6 min-h-[280px]">
            <AnimatePresence mode="wait">
              {visible.map((t, i) => (
                <motion.div
                  key={`${current}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="relative glass-card p-6 flex flex-col gap-4"
                >
                  <Quote className="w-8 h-8 text-accent/30" />
                  <p className="text-sm text-white/70 leading-relaxed flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <Avatar
                      fallback={t.initials}
                      size="md"
                      className="ring-2 ring-accent/20"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white/90">
                        {t.name}
                      </p>
                      <p className="text-xs text-white/50">
                        {t.title}, {t.company}
                      </p>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star
                          key={s}
                          className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="lg:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="glass-card p-6 flex flex-col gap-4"
              >
                <Quote className="w-8 h-8 text-accent/30" />
                <p className="text-sm text-white/70 leading-relaxed flex-1">
                  &ldquo;{testimonials[current].quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <Avatar
                    fallback={testimonials[current].initials}
                    size="md"
                    className="ring-2 ring-accent/20"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white/90">
                      {testimonials[current].name}
                    </p>
                    <p className="text-xs text-white/50">
                      {testimonials[current].title},{" "}
                      {testimonials[current].company}
                    </p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="glass p-2.5 rounded-full hover:bg-white/10 transition-all duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4 text-white/70" />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === current
                      ? "w-8 bg-accent"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  )}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="glass p-2.5 rounded-full hover:bg-white/10 transition-all duration-200"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4 text-white/70" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
