"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Wifi,
  MessageSquare,
  Globe,
  Database,
  Lock,
  HardDrive,
  Clock,
  ArrowRight,
} from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Service {
  name: string
  icon: typeof Wifi
  status: "operational" | "degraded" | "down"
  uptime: string
  lastIncident: string
}

const services: Service[] = [
  { name: "API", icon: Wifi, status: "operational", uptime: "99.99%", lastIncident: "12 days ago" },
  { name: "Chat", icon: MessageSquare, status: "operational", uptime: "99.97%", lastIncident: "8 days ago" },
  { name: "Web App", icon: Globe, status: "operational", uptime: "99.99%", lastIncident: "30+ days ago" },
  { name: "Database", icon: Database, status: "operational", uptime: "99.99%", lastIncident: "30+ days ago" },
  { name: "Auth", icon: Lock, status: "operational", uptime: "99.99%", lastIncident: "30+ days ago" },
  { name: "Storage", icon: HardDrive, status: "operational", uptime: "99.95%", lastIncident: "5 days ago" },
]

const incidents = [
  { date: "Mar 20, 2026", title: "Elevated API Latency", status: "Resolved", duration: "23 minutes" },
  { date: "Mar 15, 2026", title: "Storage Service Degradation", status: "Resolved", duration: "12 minutes" },
  { date: "Mar 8, 2026", title: "Chat Response Delay", status: "Resolved", duration: "8 minutes" },
  { date: "Feb 28, 2026", title: "Database Maintenance Window", status: "Completed", duration: "45 minutes" },
  { date: "Feb 14, 2026", title: "Auth Service Outage", status: "Resolved", duration: "6 minutes" },
]

const statusConfig = {
  operational: {
    icon: CheckCircle2,
    label: "Operational",
    dot: "bg-emerald-400",
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    border: "border-emerald-500/20",
  },
  degraded: {
    icon: AlertTriangle,
    label: "Degraded",
    dot: "bg-amber-400",
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    border: "border-amber-500/20",
  },
  down: {
    icon: XCircle,
    label: "Down",
    dot: "bg-red-400",
    bg: "bg-red-500/10",
    text: "text-red-400",
    border: "border-red-500/20",
  },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
}

export default function StatusPage() {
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
            System Status
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <GradientText gradient="mixed">Service Status</GradientText>
          </h1>

          {/* Overall status indicator */}
          <div className="inline-flex items-center gap-3 glass px-6 py-3 rounded-2xl mb-8">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
            </span>
            <span className="text-lg font-semibold text-white/90">All Systems Operational</span>
          </div>

          <p className="text-white/50">
            Current status of Gogo Ai services. Last updated: just now.
          </p>
        </div>
      </section>

      {/* Service cards */}
      <section className="section-padding pt-0">
        <div className="max-width">
          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {services.map((service) => {
              const config = statusConfig[service.status]
              const Icon = config.icon
              const SvcIcon = service.icon
              return (
                <motion.div key={service.name} variants={itemVariants}>
                  <Card variant="glass" className="p-5 group hover:-translate-y-1 transition-all duration-300">
                    <CardContent className="p-0">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", config.bg)}>
                            <SvcIcon className={cn("w-5 h-5", config.text)} />
                          </div>
                          <div>
                            <h3 className="font-semibold text-white/90 text-sm">{service.name}</h3>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className={cn("w-2 h-2 rounded-full", config.dot)} />
                              <span className={cn("text-xs font-medium", config.text)}>{config.label}</span>
                            </div>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-[10px]">
                          {service.uptime}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-white/30">
                        <Clock className="w-3 h-3" />
                        Last incident: {service.lastIncident}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* 30-day uptime */}
      <section className="section-padding pt-0">
        <div className="max-width">
          <Card variant="glass" className="p-8 text-center">
            <CardContent className="p-0">
              <div className="text-5xl font-bold text-white mb-2">99.98%</div>
              <p className="text-white/50">Average uptime across all services (last 30 days)</p>
              <div className="flex items-center justify-center gap-2 mt-6">
                {Array.from({ length: 30 }).map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "w-3 h-8 rounded-sm transition-colors duration-300",
                      i < 28 ? "bg-emerald-500/60" : i === 28 ? "bg-amber-500/50" : "bg-emerald-500/60"
                    )}
                  />
                ))}
              </div>
              <p className="text-xs text-white/30 mt-2">Last 30 days — green = no issues</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Incident history */}
      <section className="section-padding pt-0">
        <div className="max-width">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">
            <GradientText gradient="mixed">Incident History</GradientText>
          </h2>

          <Card variant="glass" className="overflow-hidden">
            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left p-4 text-white/40 font-medium">Date</th>
                    <th className="text-left p-4 text-white/40 font-medium">Incident</th>
                    <th className="text-left p-4 text-white/40 font-medium">Status</th>
                    <th className="text-left p-4 text-white/40 font-medium">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {incidents.map((incident, i) => (
                    <tr
                      key={i}
                      className="border-b border-white/5 transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="p-4 text-white/60 text-xs">{incident.date}</td>
                      <td className="p-4 text-white/80">{incident.title}</td>
                      <td className="p-4">
                        <Badge
                          variant={incident.status === "Resolved" ? "accent" : "secondary"}
                          className="text-[10px]"
                        >
                          {incident.status}
                        </Badge>
                      </td>
                      <td className="p-4 text-white/50">{incident.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <div className="text-center mt-8">
            <p className="text-white/30 text-sm">
              Subscribe to status updates at{" "}
              <a href="#" className="text-accent hover:underline">
                status.gogo-ai.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
