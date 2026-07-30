"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import {
  Mail,
  Phone,
  MessageCircle,
  MessageSquare,
  Send,
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@gogoai.com",
    description: "We respond within 24 hours",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    description: "Mon-Fri 9AM-6PM EST",
  },
  {
    icon: MessageCircle,
    label: "Live Chat",
    value: "Chat with us now",
    description: "Average response: 2 minutes",
  },
  {
    icon: MessageSquare,
    label: "WhatsApp",
    value: "+1 (555) 987-6543",
    description: "Available on WhatsApp",
  },
]

const staggerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>()

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    toast.success("Message sent successfully! We'll get back to you soon.")
    reset()
  }

  return (
    <section id="contact" className="relative section-padding overflow-hidden">
      <div className="gradient-orb -top-96 -right-96" />
      <div className="gradient-orb-2 -bottom-96 -left-96" />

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
              Get in Touch
            </GradientText>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Have a project in mind? Let&apos;s build something amazing together.
          </p>
        </motion.div>

        <motion.div
          variants={staggerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <motion.div variants={fadeUpVariants} className="glass-card p-8">
            <h3 className="text-xl font-semibold text-white/90 mb-6">
              Send us a message
            </h3>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-white/60">Name *</label>
                  <Input
                    placeholder="Your name"
                    {...register("name", { required: "Name is required" })}
                    className={cn(errors.name ? "ring-2 ring-destructive/50" : "")}
                  />
                  {errors.name && (
                    <span className="text-xs text-destructive">
                      {errors.name.message}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-white/60">Email *</label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    className={cn(errors.email ? "ring-2 ring-destructive/50" : "")}
                  />
                  {errors.email && (
                    <span className="text-xs text-destructive">
                      {errors.email.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm text-white/60">Subject *</label>
                <Input
                  placeholder="How can we help?"
                  {...register("subject", { required: "Subject is required" })}
                  className={cn(errors.subject ? "ring-2 ring-destructive/50" : "")}
                />
                {errors.subject && (
                  <span className="text-xs text-destructive">
                    {errors.subject.message}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm text-white/60">Message *</label>
                <textarea
                  rows={5}
                  placeholder="Tell us about your project..."
                  {...register("message", { required: "Message is required" })}
                  className={cn(
                    "flex w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white",
                    "backdrop-blur-xl placeholder:text-white/40",
                    "transition-all duration-200 resize-none",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/50 focus-visible:border-purple-500/50",
                    errors.message ? "ring-2 ring-destructive/50" : ""
                  )}
                />
                {errors.message && (
                  <span className="text-xs text-destructive">
                    {errors.message.message}
                  </span>
                )}
              </div>

              <Button
                type="submit"
                variant="gradient"
                size="lg"
                className="w-full gap-2 group"
                loading={isSubmitting}
              >
                <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                Send Message
              </Button>
            </form>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="flex flex-col gap-6">
            {contactInfo.map((info, i) => (
              <div
                key={i}
                className="glass-card p-5 flex items-center gap-4 group hover:border-accent/20 transition-all duration-300 cursor-default"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 group-hover:border-accent/30 transition-all duration-300">
                  <info.icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-white/50">{info.label}</p>
                  <p className="text-sm font-semibold text-white/90">
                    {info.value}
                  </p>
                  <p className="text-xs text-white/40 mt-0.5">
                    {info.description}
                  </p>
                </div>
              </div>
            ))}

            <div className="glass-card p-5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-accent" />
                <span className="text-sm font-semibold text-white/90">
                  Book a Demo
                </span>
              </div>
              <p className="text-sm text-white/50">
                See Gogo Ai in action with a personalized demo from our team.
              </p>
              <Button variant="gradient" className="w-full gap-2 group">
                <Calendar className="w-4 h-4" />
                Schedule a Call
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Button>
            </div>

            <div className="glass-card p-5 flex items-start gap-4">
              <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white/90">
                  Our Location
                </p>
                <p className="text-sm text-white/50 mt-1">
                  123 AI Innovation Drive, San Francisco, CA 94105
                </p>
                <div className="flex items-center gap-2 mt-2 text-xs text-white/40">
                  <Clock className="w-3.5 h-3.5" />
                  Mon - Fri, 9:00 AM - 6:00 PM EST
                </div>
              </div>
            </div>

            <div className="glass-card p-5 overflow-hidden relative min-h-[120px] flex items-center justify-center">
              <div className="absolute inset-0 grid-bg opacity-30" />
              <div className="relative z-10 text-center">
                <MapPin className="w-6 h-6 text-accent mx-auto mb-2" />
                <p className="text-sm text-white/60">
                  San Francisco Bay Area
                </p>
                <p className="text-xs text-white/40">
                  Interactive map coming soon
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
