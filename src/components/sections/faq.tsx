"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import * as Accordion from "@radix-ui/react-accordion"
import { Search, ChevronDown, MessageCircle } from "lucide-react"
import { GradientText } from "@/components/ui/gradient-text"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: "What is Gogo Ai and how does it work?",
    answer:
      "Gogo Ai is an advanced AI chatbot platform that connects you to multiple AI models including GPT-4o, Claude 3.5, Gemini Pro, and more. You can chat, generate content, analyze files, and automate workflows through a single intuitive interface. Simply create an account, choose your preferred AI model, and start interacting.",
  },
  {
    question: "Which AI models are available?",
    answer:
      "We offer access to the most powerful AI models including GPT-4o, Claude 3.5, Gemini Pro, Llama 3, Mistral, DeepSeek, Grok, and more through OpenRouter. You can switch between models at any time to find the best one for your specific task.",
  },
  {
    question: "Is there a free plan available?",
    answer:
      "Yes! We offer a free Starter plan that includes 100 messages per month, access to basic AI models, and 1GB of file storage. No credit card is required to get started. You can upgrade to a paid plan at any time as your needs grow.",
  },
  {
    question: "Can I upload and analyze files?",
    answer:
      "Absolutely. Gogo Ai supports file uploads including PDFs, images, code files, spreadsheets, and documents. Our AI can analyze the content, extract key information, summarize documents, and answer questions about your files.",
  },
  {
    question: "Is my data secure and private?",
    answer:
      "Security is our top priority. All data is encrypted in transit and at rest. We never use your data to train AI models without explicit consent. Enterprise plans include additional security features like SSO, audit logs, and custom data retention policies.",
  },
  {
    question: "Can I integrate Gogo Ai with my existing tools?",
    answer:
      "Yes, Gogo Ai offers API access and integrations with popular tools and platforms. Business and Enterprise plans include custom integrations. You can connect Gogo Ai with your CRM, project management tools, and other business applications.",
  },
  {
    question: "What kind of support do you offer?",
    answer:
      "We offer tiered support levels. Starter plans include email support, Professional plans include priority support, Business plans include 24/7 dedicated support, and Enterprise plans come with a dedicated account manager. All plans have access to our knowledge base and community forum.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Yes, you can cancel your subscription at any time with no penalties. If you cancel, you'll retain access to paid features until the end of your billing period. We also offer a 14-day money-back guarantee on all paid plans.",
  },
  {
    question: "How does billing work?",
    answer:
      "We offer both monthly and annual billing options. Annual plans save you 20% compared to monthly billing. All paid plans include a 14-day free trial so you can test the features before committing. We accept all major credit cards and PayPal.",
  },
  {
    question: "Can I use Gogo Ai for commercial purposes?",
    answer:
      "Yes, all our paid plans include commercial usage rights. You can use Gogo Ai to generate content for your business, analyze commercial documents, and automate business workflows. The Starter plan is also available for commercial use with usage limits.",
  },
]

export default function FAQ() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [search, setSearch] = useState("")

  const filtered = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section id="faq" className="relative section-padding overflow-hidden">
      <div className="gradient-orb top-1/2 -left-96 -translate-y-1/2" />
      <div className="gradient-orb-2 top-1/2 -right-96 -translate-y-1/2" />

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
              Frequently Asked Questions
            </GradientText>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Everything you need to know about Gogo Ai
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative mb-8"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all duration-200"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Accordion.Root
              type="single"
              collapsible
              className="flex flex-col gap-3"
            >
              <AnimatePresence mode="wait">
                {filtered.map((faq, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <Accordion.Item
                      value={`item-${i}`}
                      className="glass-card overflow-hidden"
                    >
                      <Accordion.Header>
                        <Accordion.Trigger
                          className={cn(
                            "flex w-full items-center justify-between p-5 text-left text-sm font-medium text-white/80",
                            "hover:text-white transition-colors duration-200",
                            "group"
                          )}
                        >
                          <span>{faq.question}</span>
                          <ChevronDown className="w-4 h-4 text-white/40 group-data-[state=open]:rotate-180 transition-transform duration-300 flex-shrink-0 ml-4" />
                        </Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Content className="data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up overflow-hidden">
                        <div className="px-5 pb-5 text-sm text-white/50 leading-relaxed">
                          {faq.answer}
                        </div>
                      </Accordion.Content>
                    </Accordion.Item>
                  </motion.div>
                ))}
              </AnimatePresence>
            </Accordion.Root>
          </motion.div>

          {filtered.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-white/40 py-12"
            >
              No questions found matching your search.
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 p-6 glass-card"
          >
            <MessageCircle className="w-5 h-5 text-accent" />
            <p className="text-sm text-white/70">
              Still have questions?
            </p>
            <Button variant="gradient" size="sm" className="gap-2">
              Contact our team
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
