"use client"

import { motion } from "framer-motion"
import { GradientText } from "@/components/ui/gradient-text"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"

const conversations = [
  { id: "#1024", user: "Alex Morgan", model: "GPT-4o", messages: 12, status: "Active", duration: "4m 32s" },
  { id: "#1023", user: "Sarah Chen", model: "Claude 3.5", messages: 8, status: "Resolved", duration: "2m 15s" },
  { id: "#1022", user: "James Wilson", model: "Gemini Pro", messages: 5, status: "Active", duration: "1m 48s" },
  { id: "#1021", user: "Emily Davis", model: "GPT-4o", messages: 15, status: "Flagged", duration: "6m 12s" },
  { id: "#1020", user: "Michael Brown", model: "Claude 3.5", messages: 3, status: "Resolved", duration: "45s" },
]

export default function AdminConversationsPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">
          <GradientText gradient="mixed">Conversations</GradientText>
        </h1>
        <p className="text-white/50 text-sm mt-1">Monitor and review all user conversations.</p>
      </div>

      <Card variant="glass">
        <CardHeader>
          <CardTitle className="text-lg text-white/90">All Conversations</CardTitle>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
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
              {conversations.map((conv) => (
                <tr key={conv.id} className="border-b border-white/5 transition-colors hover:bg-white/[0.02]">
                  <td className="p-4 text-white/80 font-mono text-xs">{conv.id}</td>
                  <td className="p-4 text-white/80">{conv.user}</td>
                  <td className="p-4 text-white/60">{conv.model}</td>
                  <td className="p-4 text-white/60">{conv.messages}</td>
                  <td className="p-4">
                    <Badge variant={
                      conv.status === "Active" ? "accent" :
                      conv.status === "Flagged" ? "outline" :
                      "secondary"
                    } className={cn(
                      "text-[10px]",
                      conv.status === "Flagged" && "text-red-400 border-red-500/30"
                    )}>{conv.status}</Badge>
                  </td>
                  <td className="p-4 text-white/60">{conv.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </motion.div>
  )
}
