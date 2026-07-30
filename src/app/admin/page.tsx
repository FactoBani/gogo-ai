"use client"

import { motion } from "framer-motion"
import {
  Users, MessageSquare, Activity, CreditCard,
  TrendingUp, TrendingDown, DollarSign,
} from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const stats = [
  { label: "Total Users", value: "3,421", change: "+12.5%", trend: "up", icon: Users, color: "text-accent" },
  { label: "Conversations", value: "12,847", change: "+8.2%", trend: "up", icon: MessageSquare, color: "text-secondary" },
  { label: "API Calls (24h)", value: "892K", change: "+23.1%", trend: "up", icon: Activity, color: "text-highlight" },
  { label: "Revenue (MTD)", value: "$48,290", change: "+18.3%", trend: "up", icon: CreditCard, color: "text-emerald-400" },
]

const recentActivity = [
  { user: "alex@example.com", action: "Signed up", time: "2 min ago" },
  { user: "sarah@example.com", action: "Upgraded to Pro", time: "15 min ago" },
  { user: "james@example.com", action: "Deleted account", time: "1 hour ago" },
  { user: "emily@example.com", action: "API key created", time: "3 hours ago" },
  { user: "mike@example.com", action: "Reported issue", time: "5 hours ago" },
  { user: "lisa@example.com", action: "Upgraded to Business", time: "1 day ago" },
  { user: "tom@example.com", action: "Password reset", time: "1 day ago" },
]

const userDistribution = [
  { plan: "Free", count: 2450, pct: 71 },
  { plan: "Pro", count: 620, pct: 18 },
  { plan: "Business", count: 280, pct: 8 },
  { plan: "Enterprise", count: 71, pct: 3 },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
}

export default function AdminOverviewPage() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      <motion.div variants={itemVariants} className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            <GradientText gradient="mixed">Admin Overview</GradientText>
          </h1>
          <p className="text-white/50 text-sm mt-1">Full control over your platform.</p>
        </div>
        <Button variant="glass" size="sm">
          <Activity className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown
          return (
            <Card key={stat.label} variant="glass" className="p-5">
              <CardContent className="p-0">
                <div className="flex items-start justify-between mb-3">
                  <div className={cn("w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center", stat.color)}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={cn(
                    "inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full",
                    stat.trend === "up" ? "text-emerald-400 bg-emerald-500/10" : "text-red-400 bg-red-500/10"
                  )}>
                    <TrendIcon className="w-3 h-3" />
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-xs text-white/40">{stat.label}</p>
              </CardContent>
            </Card>
          )
        })}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="text-lg text-white/90">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="p-0 pb-2">
              <div className="divide-y divide-white/5">
                {recentActivity.map((item, i) => (
                  <div key={i} className="flex items-center justify-between px-6 py-3 text-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-secondary/10 flex items-center justify-center">
                        <Users className="w-3.5 h-3.5 text-secondary" />
                      </div>
                      <div>
                        <p className="text-white/80">{item.user}</p>
                        <p className="text-white/40 text-xs">{item.action}</p>
                      </div>
                    </div>
                    <span className="text-xs text-white/30">{item.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="text-lg text-white/90">User Distribution</CardTitle>
            </CardHeader>
            <CardContent className="p-0 pb-4 px-6 space-y-4">
              {userDistribution.map((item) => (
                <div key={item.plan}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-white/70">{item.plan}</span>
                    <span className="text-white/50">{item.count} ({item.pct}%)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        item.plan === "Free" ? "bg-white/20" :
                        item.plan === "Pro" ? "bg-accent" :
                        item.plan === "Business" ? "bg-secondary" : "bg-highlight"
                      )}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-white/5">
                <Button variant="ghost" size="sm" className="w-full text-xs">
                  <DollarSign className="w-3 h-3 mr-1" />
                  Revenue: $48,290 MTD
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}
