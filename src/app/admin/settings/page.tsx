"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Key, Eye, EyeOff, Save, Globe, Mail,
  Lock, DollarSign,
} from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const apiKeys = [
  { provider: "OpenAI", key: "sk-...1234", status: "connected" },
  { provider: "Anthropic", key: "sk-ant-...5678", status: "connected" },
  { provider: "Google AI", key: "AIza...9012", status: "disconnected" },
]

export default function AdminSettingsPage() {
  const [showKeys, setShowKeys] = useState(false)
  const [saved, setSaved] = useState(false)
  const [siteName, setSiteName] = useState("Gogo Ai")

  function handleSave() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            <GradientText gradient="mixed">Settings</GradientText>
          </h1>
          <p className="text-white/50 text-sm mt-1">Manage platform configuration.</p>
        </div>
        <Button variant="gradient" size="sm" onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          {saved ? "Saved!" : "Save Changes"}
        </Button>
      </div>

      <div className="space-y-6 max-w-3xl">
        {/* General */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="text-lg text-white/90 flex items-center gap-2">
              <Globe className="w-4 h-4 text-accent" />
              General
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white/70 mb-1.5">Site Name</label>
              <input
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-accent/50 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/70 mb-1.5">Site Description</label>
              <textarea
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-accent/50 transition-colors resize-none"
                defaultValue="Premium AI chatbot platform powered by advanced language models."
              />
            </div>
          </CardContent>
        </Card>

        {/* API Keys */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="text-lg text-white/90 flex items-center gap-2">
              <Key className="w-4 h-4 text-accent" />
              API Keys
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {apiKeys.map((api) => (
              <div key={api.provider} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-2.5 h-2.5 rounded-full",
                    api.status === "connected" ? "bg-emerald-400" : "bg-red-400"
                  )} />
                  <div>
                    <p className="text-sm font-medium text-white/80">{api.provider}</p>
                    <p className="text-xs text-white/40 font-mono">
                      {showKeys ? api.key : api.key.slice(0, 8) + "..." + api.key.slice(-4)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowKeys(!showKeys)}
                  className="text-white/30 hover:text-white/70 transition-colors"
                >
                  {showKeys ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* System */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="text-lg text-white/90 flex items-center gap-2">
              <Lock className="w-4 h-4 text-accent" />
              System
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-white/40" />
                <div>
                  <p className="text-sm font-medium text-white/80">Email Notifications</p>
                  <p className="text-xs text-white/40">Send system alerts to admin email</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-9 h-5 bg-white/10 rounded-full peer peer-checked:bg-accent after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
              </label>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
              <div className="flex items-center gap-3">
                <DollarSign className="w-4 h-4 text-white/40" />
                <div>
                  <p className="text-sm font-medium text-white/80">Maintenance Mode</p>
                  <p className="text-xs text-white/40">Disable public access during updates</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-9 h-5 bg-white/10 rounded-full peer peer-checked:bg-accent after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
              </label>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}
