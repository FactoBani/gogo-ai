import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, Home } from "lucide-react"

export const metadata: Metadata = {
  title: "404 - Page Not Found | Gogo Ai",
  description: "The page you're looking for doesn't exist or has been moved.",
}

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="gradient-orb" />
      <div className="gradient-orb-2" />

      <div className="relative z-10 text-center px-4">
        <div className="glass-card inline-flex flex-col items-center p-8 sm:p-12 lg:p-16 max-w-lg mx-auto">
          <span className="text-8xl sm:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent via-secondary to-highlight leading-none mb-4">
            404
          </span>

          <h1 className="text-xl sm:text-2xl font-bold text-white/90 mb-3">
            Page Not Found
          </h1>

          <p className="text-sm sm:text-base text-white/50 mb-8 max-w-sm">
            Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved.
            Let&apos;s get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium bg-gradient-to-r from-accent via-secondary to-highlight text-white hover:opacity-90 transition-all duration-300 w-full sm:w-auto justify-center"
            >
              <Home className="w-4 h-4" />
              Go Home
            </Link>
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium border border-white/10 bg-white/5 text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300 w-full sm:w-auto justify-center"
            >
              <ArrowLeft className="w-4 h-4" />
              Try Chat
            </Link>
          </div>
        </div>

        <p className="mt-8 text-xs text-white/20">
          Error 404 — Gogo Ai
        </p>
      </div>
    </div>
  )
}
