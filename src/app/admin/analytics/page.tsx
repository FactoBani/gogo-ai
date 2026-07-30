"use client"

import { motion } from "framer-motion"
import { GradientText } from "@/components/ui/gradient-text"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Users, Activity } from "lucide-react"
import { cn } from "@/lib/utils"

const metrics = [
  { label: "DAU", value: "1,247", change: "+5.2%", trend: "up", icon: Users, color: "text-accent" },
  { label: "MAU", value: "8,421", change: "+12.8%", trend: "up", icon: Users, color: "text-secondary" },
  { label: "Avg. Session", value: "8m 24s", change: "+3.1%", trend: "up", icon: Activity, color: "text-highlight" },
  { label: "Retention", value: "87.3%", change: "-1.2%", trend: "down", icon: TrendingUp, color: "text-orange-400" },
]

export default function AdminAnalyticsPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">
          <GradientText gradient="mixed">Analytics</GradientText>
        </h1>
        <p className="text-white/50 text-sm mt-1">Platform metrics and insights.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((m) => {
          const Icon = m.icon
          const TrendIcon = m.trend === "up" ? TrendingUp : TrendingDown
          return (
            <Card key={m.label} variant="glass" className="p-5">
              <CardContent className="p-0">
                <div className="flex items-start justify-between mb-3">
                  <div className={cn("w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center", m.color)}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={cn(
                    "inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full",
                    m.trend === "up" ? "text-emerald-400 bg-emerald-500/10" : "text-red-400 bg-red-500/10"
                  )}>
                    <TrendIcon className="w-3 h-3" />
                    {m.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-white mb-1">{m.value}</p>
                <p className="text-xs text-white/40">{m.label}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card variant="glass">
        <CardHeader>
          <CardTitle className="text-lg text-white/90">Usage Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-white/40 text-sm">Detailed analytics charts would render here with Recharts.</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
