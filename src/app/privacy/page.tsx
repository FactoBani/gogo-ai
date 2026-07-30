import type { Metadata } from "next"
import { GradientText } from "@/components/ui/gradient-text"
import { Badge } from "@/components/ui/badge"
import { Shield, Database, Cookie, Users, Globe, Mail, Server } from "lucide-react"

export const metadata: Metadata = {
  title: "Privacy Policy - Gogo Ai",
  description: "Gogo Ai's privacy policy. Learn how we collect, use, and protect your personal data.",
}

const sections = [
  {
    icon: Shield,
    title: "Information We Collection",
    content: `We collect information you provide directly to us when creating an account, using our services, or communicating with us. This includes your name, email address, billing information, and any content you upload or generate using Gogo Ai. We also automatically collect certain technical information such as your IP address, browser type, device information, and usage data to improve our services and ensure platform security.`,
  },
  {
    icon: Database,
    title: "How We Use Your Data",
    content: `Your data is used to provide, maintain, and improve our AI services. This includes processing your conversations to generate AI responses, analyzing usage patterns to enhance model performance, and communicating with you about service updates. We do not use your personal conversations to train our models without explicit consent. Aggregated, anonymized data may be used for research and service improvement.`,
  },
  {
    icon: Server,
    title: "Data Storage & Security",
    content: `Your data is stored securely on encrypted servers using industry-standard encryption protocols (AES-256 at rest, TLS 1.3 in transit). We maintain SOC 2 compliance and undergo regular security audits. Data is replicated across multiple geographic regions for redundancy. You retain full ownership of all content you create using Gogo Ai. We retain your data for as long as your account is active or as needed to provide services.`,
  },
  {
    icon: Globe,
    title: "Third-Party Services",
    content: `We may integrate with third-party services to deliver our AI capabilities, including cloud infrastructure providers and AI model providers. These third parties are bound by strict data processing agreements and are prohibited from using your data for any purpose other than providing services to Gogo Ai. We do not sell your personal information to third parties. Some features may require sharing data with third-party AI model providers to generate responses.`,
  },
  {
    icon: Cookie,
    title: "Cookies & Tracking",
    content: `We use essential cookies to maintain your session and provide core functionality. Analytics cookies help us understand how you interact with our platform so we can improve the user experience. You can control cookie preferences through your browser settings. We also use local storage to cache your preferences and improve performance. No third-party tracking cookies are used for advertising purposes.`,
  },
  {
    icon: Users,
    title: "Your Rights & Choices",
    content: `You have the right to access, correct, or delete your personal data at any time. You can export your data through your account settings or by contacting our support team. You may opt out of non-essential communications and request data portability. We will respond to all legitimate requests within 30 days. If you have concerns about how your data is handled, you have the right to lodge a complaint with your local data protection authority.`,
  },
  {
    icon: Mail,
    title: "Contact Us",
    content: `If you have any questions about this privacy policy or our data practices, please contact our Data Protection Officer at privacy@gogo-ai.com or write to us at: Gogo Ai, Inc., 100 Market Street, Suite 300, San Francisco, CA 94105, United States. We're committed to resolving any concerns you may have about your privacy.`,
  },
]

export default function PrivacyPage() {
  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="gradient-orb -top-96 -left-96" />
        <div className="gradient-orb-2 -bottom-96 -right-96" />
        <div className="relative z-10 max-width text-center">
          <Badge variant="gradient" className="mb-6 px-4 py-1.5">
            Privacy
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <GradientText gradient="mixed">Privacy Policy</GradientText>
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Last updated: March 1, 2026. Your privacy matters to us. This policy explains how we handle your data.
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
              This privacy policy was last updated on March 1, 2026. We will notify users of material changes via email.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
