"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  MapPin,
  Briefcase,
  Clock,
  HeartHandshake,
  Rocket,
  Users,
  Coffee,
  GraduationCap,
  Home,
  Dumbbell,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Position {
  title: string
  department: string
  location: string
  type: string
  description: string
}

const positions: Position[] = [
  {
    title: "Senior AI Engineer",
    department: "Engineering",
    location: "San Francisco, CA",
    type: "On-site",
    description: "Build and optimize cutting-edge AI models powering millions of conversations daily.",
  },
  {
    title: "Full-Stack Developer",
    department: "Engineering",
    location: "Remote",
    type: "Remote",
    description: "Design and develop features for our AI platform used by thousands of businesses.",
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "San Francisco, CA",
    type: "On-site",
    description: "Craft beautiful, intuitive interfaces that make AI accessible to everyone.",
  },
  {
    title: "Developer Relations",
    department: "Marketing",
    location: "Remote",
    type: "Remote",
    description: "Build and nurture our developer community through content, events, and support.",
  },
  {
    title: "Customer Success Manager",
    department: "Operations",
    location: "San Francisco, CA",
    type: "Hybrid",
    description: "Ensure our customers achieve their goals with Gogo Ai through guidance and support.",
  },
  {
    title: "Marketing Lead",
    department: "Marketing",
    location: "Remote",
    type: "Remote",
    description: "Drive brand awareness and growth through innovative marketing campaigns.",
  },
]

const benefits = [
  { icon: Rocket, title: "Equity & Ownership", desc: "Every full-time employee receives competitive equity packages." },
  { icon: HeartHandshake, title: "Health & Wellness", desc: "Comprehensive medical, dental, and vision coverage for you and your family." },
  { icon: Coffee, title: "Flexible Time Off", desc: "Take the time you need. We trust you to manage your own schedule." },
  { icon: GraduationCap, title: "Learning Budget", desc: "$5,000 annual budget for courses, conferences, and books." },
  { icon: Home, title: "Remote-First Culture", desc: "Work from anywhere in the US. We provide a home office stipend." },
  { icon: Dumbbell, title: "Wellness Perks", desc: "Gym membership, meditation apps, and wellness program reimbursements." },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
}

export default function CareersPage() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="gradient-orb -top-96 -left-96" />
        <div className="gradient-orb-2 -bottom-96 -right-96" />
        <div className="relative z-10 max-width text-center">
          <Badge variant="gradient" className="mb-6 px-4 py-1.5">
            Careers
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <GradientText gradient="mixed">Join the Team</GradientText>
          </h1>
          <p className="text-lg sm:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            Help us build the future of AI. We&apos;re looking for passionate people who want to make a real impact.
          </p>
        </div>
      </section>

      {/* Culture */}
      <section className="section-padding pt-0">
        <div className="max-width">
          <div className="glass-card p-8 lg:p-12 max-w-4xl mx-auto">
            <Users className="w-10 h-10 text-accent mb-4" />
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              <GradientText gradient="mixed">Our Culture</GradientText>
            </h2>
            <div className="space-y-4 text-white/60 leading-relaxed">
              <p>
                At Gogo Ai, we believe that great AI is built by great teams. We foster a culture of curiosity,
                collaboration, and continuous learning. Every team member has a voice and the autonomy to
                drive meaningful change.
              </p>
              <p>
                We&apos;re a remote-first company with a headquarters in San Francisco. Whether you&apos;re
                coding from a coffee shop in Austin or designing from a coworking space in New York, you&apos;ll
                have the tools and support you need to do your best work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-padding pt-0">
        <div className="max-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <GradientText gradient="mixed">Open Positions</GradientText>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              Join us in shaping the future of conversational AI.
            </p>
          </div>

          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {positions.map((position, i) => (
              <motion.div key={i} variants={itemVariants} whileHover={{ y: -4 }}>
                <Card variant="glass" className="p-6 h-full group">
                  <CardContent className="p-0">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white/90 group-hover:text-accent transition-colors duration-300">
                          {position.title}
                        </h3>
                        <p className="text-sm text-white/50 mt-1">{position.department}</p>
                      </div>
                      <Badge
                        variant={position.type === "Remote" ? "accent" : position.type === "Hybrid" ? "default" : "outline"}
                        className="text-[10px]"
                      >
                        {position.type}
                      </Badge>
                    </div>

                    <p className="text-sm text-white/50 leading-relaxed mb-4">
                      {position.description}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2 text-xs text-white/40">
                        <MapPin className="w-3.5 h-3.5" />
                        {position.location}
                      </div>
                      <Button variant="ghost" size="sm" className="gap-1 text-xs group/btn">
                        Apply Now
                        <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding pt-0">
        <div className="max-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <GradientText gradient="mixed">Benefits & Perks</GradientText>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              We take care of our team so you can focus on doing your best work.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {benefits.map((benefit) => {
              const Icon = benefit.icon
              return (
                <Card key={benefit.title} variant="glass" className="p-6 group hover:-translate-y-1 transition-all duration-300">
                  <CardContent className="p-0">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-all duration-300">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <h3 className="font-semibold text-white/90 mb-2">{benefit.title}</h3>
                    <p className="text-sm text-white/50">{benefit.desc}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <p className="text-white/40 text-sm mb-4">
              Don&apos;t see the perfect role? We&apos;d still love to hear from you.
            </p>
            <Button variant="gradient" size="lg" className="gap-2 group">
              <Sparkles className="w-5 h-5" />
              Send Open Application
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
