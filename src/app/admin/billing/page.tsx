"use client"

import { motion } from "framer-motion"
import { GradientText } from "@/components/ui/gradient-text"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreditCard, DollarSign, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"

const plans = [
  { name: "Free", price: "$0", users: 2450, color: "text-white/40" },
  { name: "Pro", price: "$29/mo", users: 620, color: "text-accent" },
  { name: "Business", price: "$99/mo", users: 280, color: "text-secondary" },
  { name: "Enterprise", price: "$499/mo", users: 71, color: "text-highlight" },
]

export default function AdminBillingPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">
          <GradientText gradient="mixed">Plans & Billing</GradientText>
        </h1>
        <p className="text-white/50 text-sm mt-1">Manage subscription plans and pricing.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {plans.map((plan) => (
          <Card key={plan.name} variant="glass" className="p-5 text-center">
            <CardContent className="p-0">
              <p className={cn("text-lg font-bold mb-1", plan.color)}>{plan.price}</p>
              <p className="text-white/80 font-medium mb-2">{plan.name}</p>
              <p className="text-xs text-white/40">{plan.users} subscribers</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card variant="glass">
        <CardHeader>
          <CardTitle className="text-lg text-white/90">Revenue Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">$48,290</p>
              <p className="text-xs text-white/40">Monthly Recurring Revenue</p>
            </div>
          </div>
          <p className="text-white/40 text-sm">Full billing management with Stripe integration coming soon.</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
