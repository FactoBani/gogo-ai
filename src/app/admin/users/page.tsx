"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Search, Shield, ShieldOff, Ban, Check, X, Mail, MoreHorizontal,
} from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const mockUsers = [
  { id: "1", email: "alex@example.com", name: "Alex Morgan", role: "user", plan: "pro", status: "active", joined: "2024-01-15" },
  { id: "2", email: "sarah@example.com", name: "Sarah Chen", role: "user", plan: "business", status: "active", joined: "2024-02-20" },
  { id: "3", email: "admin@gogo-ai.com", name: "Admin User", role: "admin", plan: "enterprise", status: "active", joined: "2024-01-01" },
  { id: "4", email: "james@example.com", name: "James Wilson", role: "user", plan: "free", status: "active", joined: "2024-03-10" },
  { id: "5", email: "emily@example.com", name: "Emily Davis", role: "user", plan: "pro", status: "suspended", joined: "2024-04-05" },
  { id: "6", email: "mike@example.com", name: "Michael Brown", role: "user", plan: "free", status: "active", joined: "2024-05-18" },
  { id: "7", email: "lisa@example.com", name: "Lisa Anderson", role: "user", plan: "business", status: "active", joined: "2024-06-22" },
  { id: "8", email: "tom@example.com", name: "Tom Harris", role: "user", plan: "free", status: "inactive", joined: "2024-07-30" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { transition: { staggerChildren: 0.05 } },
}

export default function AdminUsersPage() {
  const [search, setSearch] = useState("")
  const [users, setUsers] = useState(mockUsers)

  const filtered = users.filter(u =>
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.name.toLowerCase().includes(search.toLowerCase())
  )

  function toggleRole(userId: string) {
    setUsers(prev => prev.map(u =>
      u.id === userId ? { ...u, role: u.role === "admin" ? "user" : "admin" } : u
    ))
  }

  function toggleStatus(userId: string) {
    setUsers(prev => prev.map(u =>
      u.id === userId ? { ...u, status: u.status === "active" ? "suspended" : "active" } : u
    ))
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            <GradientText gradient="mixed">User Management</GradientText>
          </h1>
          <p className="text-white/50 text-sm mt-1">{users.length} total users</p>
        </div>
      </div>

      <Card variant="glass">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg text-white/90">All Users</CardTitle>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="w-64 h-9 pl-9 pr-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-secondary/50 transition-colors"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-white/40 font-medium">User</th>
                <th className="text-left p-4 text-white/40 font-medium">Role</th>
                <th className="text-left p-4 text-white/40 font-medium">Plan</th>
                <th className="text-left p-4 text-white/40 font-medium">Status</th>
                <th className="text-left p-4 text-white/40 font-medium">Joined</th>
                <th className="text-right p-4 text-white/40 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-b border-white/5 transition-colors hover:bg-white/[0.02]">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center">
                        <Mail className="w-4 h-4 text-white/60" />
                      </div>
                      <div>
                        <p className="text-white/80 font-medium">{u.name}</p>
                        <p className="text-white/40 text-xs">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge variant={u.role === "admin" ? "secondary" : "outline"} className="text-[10px] uppercase">
                      {u.role === "admin" ? <Shield className="w-3 h-3 mr-1" /> : null}
                      {u.role}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <span className={cn(
                      "text-xs font-medium px-2 py-0.5 rounded-full",
                      u.plan === "free" && "text-white/40 bg-white/5",
                      u.plan === "pro" && "text-accent bg-accent/10",
                      u.plan === "business" && "text-secondary bg-secondary/10",
                      u.plan === "enterprise" && "text-highlight bg-highlight/10",
                    )}>
                      {u.plan}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={cn(
                      "inline-flex items-center gap-1 text-xs",
                      u.status === "active" && "text-emerald-400",
                      u.status === "suspended" && "text-red-400",
                      u.status === "inactive" && "text-white/30",
                    )}>
                      {u.status === "active" ? <Check className="w-3 h-3" /> :
                       u.status === "suspended" ? <Ban className="w-3 h-3" /> :
                       <X className="w-3 h-3" />}
                      {u.status}
                    </span>
                  </td>
                  <td className="p-4 text-white/50 text-xs">{u.joined}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => toggleRole(u.id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 hover:text-white/80 hover:bg-white/5 transition-all"
                        title={u.role === "admin" ? "Remove admin" : "Make admin"}
                      >
                        {u.role === "admin" ? <ShieldOff className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => toggleStatus(u.id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 hover:text-white/80 hover:bg-white/5 transition-all"
                        title={u.status === "active" ? "Suspend" : "Activate"}
                      >
                        {u.status === "active" ? <Ban className="w-4 h-4" /> : <Check className="w-4 h-4" />}
                      </button>
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 hover:text-white/80 hover:bg-white/5 transition-all">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </motion.div>
  )
}
