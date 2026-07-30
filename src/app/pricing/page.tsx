import type { Metadata } from "next"
import Pricing from "@/components/sections/pricing"
import { GradientText } from "@/components/ui/gradient-text"
import { Check, Zap, Shield, HeadphonesIcon, Infinity, GitBranch } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Pricing - Gogo Ai",
  description: "Choose the perfect plan for your needs. Start free, upgrade as you grow. No hidden fees, no surprises.",
  openGraph: {
    title: "Pricing - Gogo Ai",
    description: "Choose the perfect plan for your needs. Start free, upgrade as you grow.",
  },
}

const perks = [
  { icon: Zap, title: "Cancel anytime", desc: "No long-term contracts. Pause or cancel whenever." },
  { icon: Shield, title: "Bank-grade security", desc: "Your data is encrypted at rest and in transit." },
  { icon: HeadphonesIcon, title: "24/7 support", desc: "Get help whenever you need it, day or night." },
  { icon: Infinity, title: "Unlimited upgrades", desc: "Change plans anytime, prorated billing." },
  { icon: GitBranch, title: "Team collaboration", desc: "Invite teammates, share conversations." },
  { icon: Check, title: "30-day money back", desc: "Not satisfied? Full refund within 30 days." },
]

export default function PricingPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <Pricing />

      <section className="section-padding">
        <div className="max-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <GradientText gradient="mixed">
                Everything You Need
              </GradientText>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              All plans include these perks, no matter which tier you choose.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk) => {
              const Icon = perk.icon
              return (
                <Card key={perk.title} variant="glass" className="p-6">
                  <CardContent className="p-0 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white/90 mb-1">{perk.title}</h3>
                      <p className="text-sm text-white/50">{perk.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="max-width">
          <div className="glass-card p-8 lg:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              <GradientText gradient="mixed">Need a Custom Plan?</GradientText>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto mb-8">
              We offer tailored pricing for enterprises with custom requirements, dedicated support, and volume discounts.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-medium bg-gradient-to-r from-accent via-secondary to-highlight text-white hover:opacity-90 transition-all duration-300"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
