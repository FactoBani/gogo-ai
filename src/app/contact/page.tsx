"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { Mail, Phone, MapPin, MessageCircle, Send, Clock, Sparkles } from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@gogo-ai.com",
    href: "mailto:hello@gogo-ai.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "San Francisco, CA 94105",
    href: null,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "24/7 Support Available",
    href: null,
  },
]

export default function ContactPage() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  })

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500))
    toast.success("Message sent!", {
      description: "We'll get back to you within 24 hours.",
    })
    reset()
  }

  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="gradient-orb -top-96 -left-96" />
        <div className="gradient-orb-2 -bottom-96 -right-96" />
        <div className="relative z-10 max-width text-center">
          <Badge variant="gradient" className="mb-6 px-4 py-1.5">
            Get in Touch
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Let&apos;s{" "}
            <GradientText gradient="mixed">Talk</GradientText>
          </h1>
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            Have a question, idea, or just want to say hi? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="section-padding pt-0">
        <div className="max-width">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {contactInfo.map((item) => {
              const Icon = item.icon
              const content = (
                <Card variant="glass" className="p-6 text-center hover:-translate-y-1 transition-all duration-300 h-full">
                  <CardContent className="p-0">
                    <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-3">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-sm font-medium text-white/50 mb-1">{item.label}</h3>
                    <p className="text-sm text-white/90 font-medium">{item.value}</p>
                  </CardContent>
                </Card>
              )
              return item.href ? (
                <a key={item.label} href={item.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              )
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Form */}
            <div className="lg:col-span-3">
              <Card variant="glass" className="p-8">
                <CardContent className="p-0">
                  <h2 className="text-2xl font-bold mb-2">
                    <GradientText gradient="mixed">Send Us a Message</GradientText>
                  </h2>
                  <p className="text-white/50 text-sm mb-8">
                    Fill out the form below and we&apos;ll get back to you within 24 hours.
                  </p>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm text-white/70">
                          Name *
                        </label>
                        <input
                          id="name"
                          {...register("name", { required: "Name is required" })}
                          className={cn(
                            "flex h-11 w-full rounded-lg border bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40",
                            "backdrop-blur-xl transition-all duration-200",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:border-accent/50",
                            errors.name ? "border-red-500/50" : "border-white/10"
                          )}
                          placeholder="Your name"
                        />
                        {errors.name && (
                          <p className="text-xs text-red-400">{errors.name.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm text-white/70">
                          Email *
                        </label>
                        <input
                          id="email"
                          type="email"
                          {...register("email", {
                            required: "Email is required",
                            pattern: {
                              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                              message: "Invalid email address",
                            },
                          })}
                          className={cn(
                            "flex h-11 w-full rounded-lg border bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40",
                            "backdrop-blur-xl transition-all duration-200",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:border-accent/50",
                            errors.email ? "border-red-500/50" : "border-white/10"
                          )}
                          placeholder="you@example.com"
                        />
                        {errors.email && (
                          <p className="text-xs text-red-400">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm text-white/70">
                        Subject *
                      </label>
                      <input
                        id="subject"
                        {...register("subject", { required: "Subject is required" })}
                        className={cn(
                          "flex h-11 w-full rounded-lg border bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40",
                          "backdrop-blur-xl transition-all duration-200",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:border-accent/50",
                          errors.subject ? "border-red-500/50" : "border-white/10"
                        )}
                        placeholder="How can we help?"
                      />
                      {errors.subject && (
                        <p className="text-xs text-red-400">{errors.subject.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm text-white/70">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        rows={6}
                        {...register("message", { required: "Message is required" })}
                        className={cn(
                          "flex w-full rounded-lg border bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 resize-none",
                          "backdrop-blur-xl transition-all duration-200",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:border-accent/50",
                          errors.message ? "border-red-500/50" : "border-white/10"
                        )}
                        placeholder="Tell us what's on your mind..."
                      />
                      {errors.message && (
                        <p className="text-xs text-red-400">{errors.message.message}</p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      variant="gradient"
                      size="lg"
                      loading={isSubmitting}
                      className="w-full gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <Card variant="glass" className="p-8">
                <CardContent className="p-0">
                  <MessageCircle className="w-8 h-8 text-accent mb-4" />
                  <h3 className="text-lg font-semibold text-white/90 mb-2">
                    Live Chat
                  </h3>
                  <p className="text-sm text-white/50 mb-4">
                    Need an instant answer? Chat with our AI assistant right now — it&apos;s
                    available 24/7 and can handle most questions instantly.
                  </p>
                  <Button variant="gradient" className="w-full gap-2">
                    <Sparkles className="w-4 h-4" />
                    Start Live Chat
                  </Button>
                </CardContent>
              </Card>

              <Card variant="glass" className="p-8">
                <CardContent className="p-0">
                  <h3 className="text-lg font-semibold text-white/90 mb-4">
                    Response Times
                  </h3>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center justify-between">
                      <span className="text-white/50">Email</span>
                      <span className="text-white/80">&lt; 24 hours</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-white/50">Live Chat</span>
                      <span className="text-white/80">&lt; 5 minutes</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-white/50">Phone (Enterprise)</span>
                      <span className="text-white/80">&lt; 1 hour</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-white/50">Emergency</span>
                      <span className="text-accent">Priority 24/7</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card variant="glass" className="p-8 overflow-hidden">
                <CardContent className="p-0">
                  <h3 className="text-lg font-semibold text-white/90 mb-4">
                    Visit Us
                  </h3>
                  <div className="aspect-video rounded-xl bg-white/5 flex items-center justify-center border border-white/5">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-accent/50 mx-auto mb-2" />
                      <p className="text-xs text-white/40">Map placeholder</p>
                      <p className="text-xs text-white/30 mt-1">San Francisco, CA</p>
                    </div>
                  </div>
                  <p className="text-xs text-white/40 mt-3">
                    By appointment only. Reach out to schedule a visit.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
