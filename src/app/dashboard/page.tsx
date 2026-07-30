"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  LayoutDashboard,
  MessageSquare,
  Users,
  CreditCard,
  Activity,
  Cpu,
  BookOpen,
  FileText,
  Users2,
  HeadphonesIcon,
  Settings,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Plus,
  Download,
  Search,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  LucideIcon,
} from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { GradientText } from "@/components/ui/gradient-text"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface NavItem {
  icon: LucideIcon
  label: string
  active?: boolean
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: "Analytics", active: true },
  { icon: MessageSquare, label: "Conversations" },
  { icon: Users, label: "Users" },
  { icon: CreditCard, label: "Billing" },
  { icon: Activity, label: "API Usage" },
  { icon: Cpu, label: "Models" },
  { icon: BookOpen, label: "Knowledge Base" },
  { icon: FileText, label: "Documents" },
  { icon: Users2, label: "Team Members" },
  { icon: HeadphonesIcon, label: "Support Tickets" },
  { icon: Settings, label: "Settings" },
]

interface Stat {
  label: string
  value: string
  change: string
  trend: "up" | "down"
  icon: LucideIcon
  color: string
}

const stats: Stat[] = [
  { label: "Total Conversations", value: "12,847", change: "+12.5%", trend: "up", icon: MessageSquare, color: "text-accent" },
  { label: "Active Users", value: "3,421", change: "+8.2%", trend: "up", icon: Users, color: "text-secondary" },
  { label: "Revenue", value: "$48,290", change: "+23.1%", trend: "up", icon: CreditCard, color: "text-highlight" },
  { label: "API Calls", value: "892K", change: "-2.4%", trend: "down", icon: Activity, color: "text-orange-400" },
]

const revenueData = [
  { name: "Jan", revenue: 24000 },
  { name: "Feb", revenue: 28000 },
  { name: "Mar", revenue: 32000 },
  { name: "Apr", revenue: 38000 },
  { name: "May", revenue: 35000 },
  { name: "Jun", revenue: 42000 },
  { name: "Jul", revenue: 48000 },
  { name: "Aug", revenue: 52000 },
  { name: "Sep", revenue: 48000 },
  { name: "Oct", revenue: 55000 },
  { name: "Nov", revenue: 58000 },
  { name: "Dec", revenue: 62000 },
]

const recentConversations = [
  { id: "#1024", user: "Alex Morgan", model: "GPT-4o", messages: 12, status: "Active", duration: "4m 32s" },
  { id: "#1023", user: "Sarah Chen", model: "Claude 3.5", messages: 8, status: "Resolved", duration: "2m 15s" },
  { id: "#1022", user: "James Wilson", model: "Gemini Pro", messages: 5, status: "Active", duration: "1m 48s" },
  { id: "#1021", user: "Emily Davis", model: "GPT-4o", messages: 15, status: "Resolved", duration: "6m 12s" },
  { id: "#1020", user: "Michael Brown", model: "Claude 3.5", messages: 3, status: "Active", duration: "45s" },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card px-4 py-3 text-sm shadow-xl">
        <p className="text-white/50 mb-1">{label}</p>
        <p className="text-accent font-semibold">${payload[0].value.toLocaleString()}</p>
      </div>
    )
  }
  return null
}

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  }

  return (
    <div className="min-h-screen pt-16 lg:pt-20">
      <div className="gradient-orb -top-96 -left-96" />
      <div className="gradient-orb-2 -bottom-96 -right-96" />

      <div className="relative z-10 flex">
        {/* Mobile sidebar toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-accent text-accent-foreground shadow-xl flex items-center justify-center"
        >
          <BarChart3 className="w-5 h-5" />
        </button>

        {/* Sidebar overlay */}
        {sidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black/60 z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={cn(
            "fixed lg:sticky top-16 lg:top-20 z-40 h-[calc(100vh-5rem)] w-64 flex-shrink-0 border-r border-white/5 bg-background/80 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <nav className="p-4 space-y-1 overflow-y-auto h-full no-scrollbar">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.label}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                    item.active
                      ? "bg-accent/10 text-accent"
                      : "text-white/50 hover:text-white/80 hover:bg-white/5"
                  )}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.label}</span>
                  {item.active && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent" />
                  )}
                </button>
              )
            })}
          </nav>
        </aside>

        {/* Main content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">
                <GradientText gradient="mixed">Dashboard</GradientText>
              </h1>
              <p className="text-white/50 text-sm mt-1">
                Welcome back! Here&apos;s what&apos;s happening today.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="glass" size="sm" className="hidden sm:flex gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
              <Button variant="gradient" size="sm" className="gap-2">
                <Plus className="w-4 h-4" />
                New Report
              </Button>
            </div>
          </motion.div>

          {/* Stats cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          >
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
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full",
                          stat.trend === "up"
                            ? "text-emerald-400 bg-emerald-500/10"
                            : "text-red-400 bg-red-500/10"
                        )}
                      >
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

          {/* Revenue Chart */}
          <motion.div variants={itemVariants} className="mb-8">
            <Card variant="glass">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-lg text-white/90">Revenue Overview</CardTitle>
                <Badge variant="outline" className="text-xs">
                  +32.5% vs last year
                </Badge>
              </CardHeader>
              <CardContent className="p-0 pb-4">
                <div className="h-[300px] px-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
                      <defs>
                        <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#00E5FF" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis
                        dataKey="name"
                        stroke="rgba(255,255,255,0.2)"
                        tick={{ fontSize: 12, fill: "rgba(255,255,255,0.4)" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        stroke="rgba(255,255,255,0.2)"
                        tick={{ fontSize: 12, fill: "rgba(255,255,255,0.4)" }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(value: number) => `$${(value / 1000).toFixed(0)}k`}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#00E5FF"
                        strokeWidth={2}
                        fill="url(#revenueGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Conversations + Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Table */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <Card variant="glass">
                <CardHeader className="flex flex-row items-center justify-between pb-4">
                  <CardTitle className="text-lg text-white/90">Recent Conversations</CardTitle>
                  <Button variant="ghost" size="sm" className="gap-1 text-xs">
                    View All
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </CardHeader>
                <CardContent className="p-0 overflow-x-auto no-scrollbar">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5">
                        <th className="text-left p-4 text-white/40 font-medium">ID</th>
                        <th className="text-left p-4 text-white/40 font-medium">User</th>
                        <th className="text-left p-4 text-white/40 font-medium">Model</th>
                        <th className="text-left p-4 text-white/40 font-medium">Messages</th>
                        <th className="text-left p-4 text-white/40 font-medium">Status</th>
                        <th className="text-left p-4 text-white/40 font-medium">Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentConversations.map((conv) => (
                        <tr
                          key={conv.id}
                          className="border-b border-white/5 transition-colors hover:bg-white/[0.02]"
                        >
                          <td className="p-4 text-white/80 font-mono text-xs">{conv.id}</td>
                          <td className="p-4 text-white/80">{conv.user}</td>
                          <td className="p-4 text-white/60">{conv.model}</td>
                          <td className="p-4 text-white/60">{conv.messages}</td>
                          <td className="p-4">
                            <Badge
                              variant={conv.status === "Active" ? "accent" : "secondary"}
                              className="text-[10px]"
                            >
                              {conv.status}
                            </Badge>
                          </td>
                          <td className="p-4 text-white/60">{conv.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div variants={itemVariants}>
              <Card variant="glass">
                <CardHeader>
                  <CardTitle className="text-lg text-white/90">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="p-0 pb-4 space-y-2 px-4">
                  <Button variant="glass" className="w-full justify-between gap-4 group h-12">
                    <span className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-accent" />
                      <span>View Analytics</span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-white/30 group-hover:translate-x-0.5 transition-transform" />
                  </Button>
                  <Button variant="glass" className="w-full justify-between gap-4 group h-12">
                    <span className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-secondary" />
                      <span>Invite Team</span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-white/30 group-hover:translate-x-0.5 transition-transform" />
                  </Button>
                  <Button variant="glass" className="w-full justify-between gap-4 group h-12">
                    <span className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-highlight" />
                      <span>View Conversations</span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-white/30 group-hover:translate-x-0.5 transition-transform" />
                  </Button>
                  <Button variant="glass" className="w-full justify-between gap-4 group h-12">
                    <span className="flex items-center gap-2">
                      <Settings className="w-4 h-4 text-orange-400" />
                      <span>API Settings</span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-white/30 group-hover:translate-x-0.5 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
