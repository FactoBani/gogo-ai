import type { Metadata } from "next"
import { GradientText } from "@/components/ui/gradient-text"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertTriangle, CreditCard, Ban, XCircle, Scale, RefreshCw } from "lucide-react"

export const metadata: Metadata = {
  title: "Terms of Service - Gogo Ai",
  description: "Gogo Ai's terms of service. Please read these terms carefully before using our services.",
}

const sections = [
  {
    icon: CheckCircle,
    title: "Acceptance of Terms",
    content:
      "By accessing or using Gogo Ai's services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services. These terms apply to all users, including but not limited to visitors, registered users, and subscribers. We reserve the right to update these terms at any time, and continued use of the service after changes constitutes acceptance of the new terms.",
  },
  {
    icon: Scale,
    title: "Account Terms",
    content:
      "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must provide accurate, current, and complete information during the registration process. You may not use the service for any illegal or unauthorized purpose. You must notify us immediately of any unauthorized use of your account. We reserve the right to suspend or terminate accounts that violate these terms.",
  },
  {
    icon: AlertTriangle,
    title: "Usage Limits & Restrictions",
    content:
      "Usage of Gogo Ai is subject to fair use limits based on your subscription plan. You may not use the service to generate illegal content, harass individuals, impersonate others, violate intellectual property rights, or attempt to circumvent our safety systems. Automated or programmatic access that exceeds documented API rate limits is prohibited. We reserve the right to throttle or block usage that negatively impacts service stability or violates our Acceptable Use Policy.",
  },
  {
    icon: CreditCard,
    title: "Payments & Billing",
    content:
      "Paid subscriptions are billed in advance on a monthly or annual basis. All payments are non-refundable except as expressly stated in our refund policy. We use third-party payment processors and do not store full payment card information. Prices are subject to change with 30 days' notice. Failure to pay may result in suspension of service. You are responsible for all applicable taxes. Enterprise customers may be subject to separate billing terms as defined in their agreement.",
  },
  {
    icon: Ban,
    title: "Termination",
    content:
      "Either party may terminate your account at any time for any reason. Upon termination, your right to access the service ceases immediately. We will delete your data within 30 days of termination unless required to retain it by law. You may export your data before termination. We are not liable for any damages resulting from termination of service. Provisions regarding payment, intellectual property, and limitation of liability survive termination.",
  },
  {
    icon: XCircle,
    title: "Limitation of Liability",
    content:
      "Gogo Ai provides its services 'as is' without warranties of any kind, either express or implied. We are not liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the service. Our total liability for any claim arising from these terms or the service is limited to the amount you have paid us in the 12 months preceding the claim. Some jurisdictions do not allow certain limitations of liability, so these limitations may not apply to you.",
  },
  {
    icon: RefreshCw,
    title: "Changes to Terms",
    content:
      "We may modify these terms at any time. Changes will be effective immediately upon posting. We will notify users of material changes via email or through the service. Your continued use of the service after changes constitutes acceptance of the modified terms. We encourage you to review these terms periodically. The latest version will always be available at gogo-ai.com/terms. If you do not agree to the modified terms, you should discontinue use of the service.",
  },
]

export default function TermsPage() {
  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="gradient-orb -top-96 -left-96" />
        <div className="gradient-orb-2 -bottom-96 -right-96" />
        <div className="relative z-10 max-width text-center">
          <Badge variant="gradient" className="mb-6 px-4 py-1.5">
            Legal
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <GradientText gradient="mixed">Terms of Service</GradientText>
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Last updated: March 1, 2026. Please read these terms carefully before using Gogo Ai.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding pt-0">
        <div className="max-width max-w-4xl mx-auto">
          <div className="glass-card p-8 lg:p-12 space-y-10">
            {sections.map((section) => {
              const Icon = section.icon
              return (
                <div key={section.title}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <h2 className="text-xl font-bold text-white/90">{section.title}</h2>
                  </div>
                  <p className="text-white/60 leading-relaxed ml-14">{section.content}</p>
                </div>
              )
            })}
          </div>

          <div className="text-center mt-8">
            <p className="text-sm text-white/30">
              These terms of service were last updated on March 1, 2026. For questions, contact legal@gogo-ai.com.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
