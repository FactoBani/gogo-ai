"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Check, X, ArrowRight, Zap } from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface PricingPlan {
  name: string
  monthlyPrice: string
  yearlyPrice: string
  description: string
  features: string[]
  notIncluded?: string[]
  cta: string
  variant: "outline" | "glass" | "gradient"
  popular?: boolean
}

const plans: PricingPlan[] = [
  {
    name: "Starter",
    monthlyPrice: "$0",
    yearlyPrice: "$0",
    description: "Perfect for getting started with AI",
    features: [
      "100 messages per month",
      "Basic AI models",
      "Single workspace",
      "Email support",
      "1GB file storage",
    ],
    notIncluded: [
      "Advanced analytics",
      "Custom integrations",
      "Priority support",
    ],
    cta: "Get Started Free",
    variant: "outline",
  },
  {
    name: "Professional",
    monthlyPrice: "$29",
    yearlyPrice: "$23",
    description: "For professionals who need more power",
    features: [
      "10,000 messages per month",
      "All AI models",
      "Unlimited workspaces",
      "Priority support",
      "50GB file storage",
      "Advanced analytics",
      "Custom integrations",
    ],
    cta: "Start Free Trial",
    variant: "gradient",
    popular: true,
  },
  {
    name: "Business",
    monthlyPrice: "$99",
    yearlyPrice: "$79",
    description: "For teams scaling their AI operations",
    features: [
      "100,000 messages per month",
      "All AI models + custom models",
      "Unlimited workspaces",
      "24/7 dedicated support",
      "500GB file storage",
      "Advanced analytics & reports",
      "Custom integrations",
      "Team management",
      "API access",
    ],
    cta: "Start Free Trial",
    variant: "glass",
  },
  {
    name: "Enterprise",
    monthlyPrice: "Custom",
    yearlyPrice: "Custom",
    description: "Tailored solutions for large organizations",
    features: [
      "Unlimited messages",
      "Custom AI model training",
      "Unlimited workspaces",
      "Dedicated account manager",
      "Unlimited storage",
      "Enterprise-grade security",
      "Custom integrations & SSO",
      "Advanced team management",
      "Full API access",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    variant: "outline",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

const comparisonFeatures = [
  { name: "Messages per month", starter: "100", pro: "10,000", business: "100,000", enterprise: "Unlimited" },
  { name: "AI Models", starter: "Basic", pro: "All", business: "All + Custom", enterprise: "Custom Training" },
  { name: "Workspaces", starter: "1", pro: "Unlimited", business: "Unlimited", enterprise: "Unlimited" },
  { name: "File Storage", starter: "1GB", pro: "50GB", business: "500GB", enterprise: "Unlimited" },
  { name: "Support", starter: "Email", pro: "Priority", business: "24/7 Dedicated", enterprise: "Account Manager" },
  { name: "API Access", starter: "—", pro: "—", business: "✓", enterprise: "✓" },
  { name: "Custom Integrations", starter: "—", pro: "✓", business: "✓", enterprise: "✓" },
  { name: "Analytics", starter: "—", pro: "Basic", business: "Advanced", enterprise: "Enterprise" },
]

export default function Pricing() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [yearly, setYearly] = useState(false)

  return (
    <section id="pricing" className="relative section-padding overflow-hidden">
      <div className="gradient-orb -top-96 -left-96" />
      <div className="gradient-orb-2 -bottom-96 -right-96" />

      <div className="relative z-10 max-width">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <GradientText gradient="mixed">
              Simple, Transparent Pricing
            </GradientText>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto mb-8">
            No hidden fees. No surprises. Cancel anytime.
          </p>

          <div className="inline-flex items-center gap-4 glass p-1.5 rounded-full">
            <button
              onClick={() => setYearly(false)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                !yearly
                  ? "bg-accent text-accent-foreground shadow-lg"
                  : "text-white/60 hover:text-white/90"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 relative",
                yearly
                  ? "bg-accent text-accent-foreground shadow-lg"
                  : "text-white/60 hover:text-white/90"
              )}
            >
              Yearly
              {yearly && (
                <Badge
                  variant="gradient"
                  className="absolute -top-2 -right-4 text-[10px] px-1.5 py-0.5"
                >
                  Save 20%
                </Badge>
              )}
            </button>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className={cn(
                "relative glass-card p-6 flex flex-col gap-5 transition-all duration-300",
                plan.popular ? "glow-border" : "",
                plan.popular ? "scale-[1.02] lg:scale-105" : ""
              )}
            >
              {plan.popular && (
                <Badge
                  variant="gradient"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1"
                >
                  <Zap className="w-3 h-3 mr-1" />
                  Most Popular
                </Badge>
              )}

              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold text-white/90">
                  {plan.name}
                </h3>
                <p className="text-sm text-white/50">{plan.description}</p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">
                  {yearly ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                {plan.monthlyPrice !== "Custom" && (
                  <span className="text-sm text-white/40">/month</span>
                )}
              </div>

              <ul className="flex flex-col gap-3 flex-1">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-white/70"
                  >
                    <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
                {plan.notIncluded?.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-white/30"
                  >
                    <X className="w-4 h-4 text-white/20 flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.variant as "gradient" | "glass" | "outline"}
                className="w-full gap-2 group/btn"
              >
                {plan.cta}
                {plan.monthlyPrice !== "Custom" && (
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                )}
              </Button>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="glass-card overflow-hidden"
        >
          <div className="p-6 border-b border-white/5">
            <h3 className="text-lg font-semibold text-white/90">
              Feature Comparison
            </h3>
          </div>
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left p-4 text-white/50 font-medium">
                    Feature
                  </th>
                  <th className="text-center p-4 text-white/70 font-medium">
                    Starter
                  </th>
                  <th className="text-center p-4 text-accent font-medium">
                    Professional
                  </th>
                  <th className="text-center p-4 text-white/70 font-medium">
                    Business
                  </th>
                  <th className="text-center p-4 text-white/70 font-medium">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, i) => (
                  <tr
                    key={i}
                    className={cn(
                      "border-b border-white/5 transition-colors duration-200",
                      "hover:bg-white/[0.02]"
                    )}
                  >
                    <td className="p-4 text-white/70">{row.name}</td>
                    <td className="text-center p-4 text-white/50">{row.starter}</td>
                    <td className="text-center p-4 text-white/80">{row.pro}</td>
                    <td className="text-center p-4 text-white/80">{row.business}</td>
                    <td className="text-center p-4 text-white/80">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
