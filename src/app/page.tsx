import Hero from "@/components/sections/hero"
import Features from "@/components/sections/features"
import HowItWorks from "@/components/sections/how-it-works"
import AIModels from "@/components/sections/ai-models"
import UseCases from "@/components/sections/use-cases"
import Templates from "@/components/sections/templates"
import Pricing from "@/components/sections/pricing"
import Testimonials from "@/components/sections/testimonials"
import FAQ from "@/components/sections/faq"
import Contact from "@/components/sections/contact"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <AIModels />
      <UseCases />
      <Templates />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  )
}
