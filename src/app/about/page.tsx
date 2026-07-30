import type { Metadata } from "next"
import { GradientText } from "@/components/ui/gradient-text"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, MessageSquare, Shield, Globe, Target, Eye, Heart, Sparkles } from "lucide-react"

export const metadata: Metadata = {
  title: "About - Gogo Ai",
  description: "Learn about Gogo Ai's mission, team, and story. We're building the AI assistant that works like your best employee.",
  openGraph: {
    title: "About - Gogo Ai",
    description: "Learn about Gogo Ai's mission, team, and story.",
  },
}

const stats = [
  { icon: Users, value: "10,000+", label: "Active Users" },
  { icon: MessageSquare, value: "1M+", label: "Conversations" },
  { icon: Shield, value: "99.9%", label: "Uptime" },
  { icon: Globe, value: "50+", label: "Countries" },
]

const team = [
  { name: "Alex Chen", role: "CEO & Founder", initials: "AC" },
  { name: "Sarah Miller", role: "CTO", initials: "SM" },
  { name: "James Wilson", role: "Head of Design", initials: "JW" },
  { name: "Emily Zhang", role: "Head of AI", initials: "EZ" },
  { name: "Marcus Johnson", role: "Head of Engineering", initials: "MJ" },
  { name: "Priya Patel", role: "Head of Product", initials: "PP" },
]

const values = [
  {
    icon: Sparkles,
    title: "Innovation First",
    desc: "We push the boundaries of what AI can do, constantly iterating and improving.",
  },
  {
    icon: Heart,
    title: "User Obsessed",
    desc: "Every decision we make starts with the question: how does this help our users?",
  },
  {
    icon: Target,
    title: "Relentless Quality",
    desc: "We hold ourselves to the highest standards of accuracy, reliability, and performance.",
  },
  {
    icon: Eye,
    title: "Radical Transparency",
    desc: "We believe in being open about our capabilities, limitations, and roadmap.",
  },
]

export default function AboutPage() {
  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="gradient-orb -top-96 -left-96" />
        <div className="gradient-orb-2 -bottom-96 -right-96" />
        <div className="relative z-10 max-width text-center">
          <Badge variant="gradient" className="mb-6 px-4 py-1.5">
            About Us
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            We&apos;re Building the{" "}
            <GradientText gradient="mixed">Future of AI</GradientText>
            <br />
            Conversations
          </h1>
          <p className="text-lg sm:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            Gogo Ai was founded with a simple belief: AI should work for you, not the other way around.
            We&apos;re a team of engineers, designers, and dreamers building the most intuitive AI assistant on the planet.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding pt-0">
        <div className="max-width">
          <div className="glass-card p-8 lg:p-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              <GradientText gradient="mixed">Our Story</GradientText>
            </h2>
            <div className="space-y-4 text-white/60 leading-relaxed max-w-3xl">
              <p>
                Gogo Ai started in 2024 when our founders realized that most AI tools were either
                too complex for everyday use or too limited to be genuinely useful. They set out to
                build something different — an AI assistant that combines cutting-edge intelligence
                with a beautiful, intuitive experience.
              </p>
              <p>
                What began as a side project quickly grew into a mission. We assembled a world-class
                team of AI researchers, software engineers, and product designers who shared a common
                vision: make AI assistance as natural as talking to a colleague.
              </p>
              <p>
                Today, Gogo Ai powers millions of conversations for thousands of users across 50+
                countries. We&apos;re backed by leading investors and trusted by enterprises, startups,
                and individuals alike.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding pt-0">
        <div className="max-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card variant="glass" className="p-8">
              <Target className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white/90 mb-3">Our Mission</h3>
              <p className="text-white/60 leading-relaxed">
                To democratize access to advanced AI, empowering everyone — from solo creators to
                global enterprises — to achieve more with less effort.
              </p>
            </Card>
            <Card variant="glass" className="p-8">
              <Eye className="w-8 h-8 text-secondary mb-4" />
              <h3 className="text-xl font-bold text-white/90 mb-3">Our Vision</h3>
              <p className="text-white/60 leading-relaxed">
                A world where AI assistance is as ubiquitous and essential as the internet itself,
                seamlessly integrated into every aspect of work and life.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding pt-0">
        <div className="max-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <GradientText gradient="mixed">Our Values</GradientText>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              The principles that guide everything we build.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <Card key={value.title} variant="glass" className="p-6 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold text-white/90 mb-2">{value.title}</h3>
                  <p className="text-sm text-white/50">{value.desc}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding pt-0">
        <div className="max-width">
          <div className="glass-card p-8 lg:p-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div key={stat.label} className="text-center">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-7 h-7 text-accent" />
                    </div>
                    <div className="text-3xl lg:text-4xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-white/50">{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding pt-0">
        <div className="max-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <GradientText gradient="mixed">Meet the Team</GradientText>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              The brilliant minds behind Gogo Ai.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {team.map((member) => (
              <Card key={member.name} variant="glass" className="p-6 text-center hover:-translate-y-1 transition-transform duration-300">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent/30 to-secondary/30 flex items-center justify-center mx-auto mb-3">
                  <span className="text-lg font-bold text-white">{member.initials}</span>
                </div>
                <h3 className="font-semibold text-white/90 text-sm">{member.name}</h3>
                <p className="text-xs text-white/50 mt-1">{member.role}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
