import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "@/styles/globals.css"
import { Providers } from "./providers"
import { Navigation } from "@/components/layout/navigation"
import { Footer } from "@/components/layout/footer"
import { ScrollProgress } from "@/components/layout/scroll-progress"
import { MouseGlow } from "@/components/layout/mouse-glow"
import { CommandPalette } from "@/components/layout/command-palette"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Gogo Ai - The AI Assistant That Works Like Your Best Employee",
  description:
    "Automate conversations, answer customer questions, generate content, analyze files, and work 24/7 with one intelligent AI chatbot.",
  keywords: "AI chatbot, AI assistant, GPT, Claude, automation, AI writing, AI chat",
  openGraph: {
    title: "Gogo Ai - The AI Assistant That Works Like Your Best Employee",
    description: "Automate conversations, answer questions, generate content, analyze files with AI.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gogo Ai - The AI Assistant That Works Like Your Best Employee",
    description: "Automate conversations, answer questions, generate content, analyze files with AI.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head />
      <body className="min-h-screen bg-background font-sans antialiased">
        <Providers>
          <Navigation />
          <ScrollProgress />
          <MouseGlow />
          <CommandPalette />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
