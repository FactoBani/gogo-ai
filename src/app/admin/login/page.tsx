"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { GradientText } from "@/components/ui/gradient-text"
import { Button } from "@/components/ui/button"
import { Shield, Eye, EyeOff, ArrowLeft } from "lucide-react"

export default function AdminLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const { signIn, user, isAdmin, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (loading) return
    if (user && isAdmin) router.push("/admin")
    else if (user && !isAdmin) setError("This account does not have admin access.")
  }, [user, isAdmin, loading, router])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    const { error } = await signIn(email, password)
    if (error) {
      setError(error)
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050816]">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-accent/60 animate-bounce" style={{ animationDelay: "0s" }} />
          <div className="w-3 h-3 rounded-full bg-secondary/60 animate-bounce" style={{ animationDelay: "0.15s" }} />
          <div className="w-3 h-3 rounded-full bg-highlight/60 animate-bounce" style={{ animationDelay: "0.3s" }} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden bg-[#050816]">
      <div className="gradient-orb -top-96 -right-96" />
      <div className="gradient-orb-2 -bottom-96 -left-96" />
      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center mx-auto mb-4 border border-white/[0.06]">
            <Shield className="w-8 h-8 text-secondary" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Admin Access</h1>
          <p className="text-white/60">Sign in with an admin account</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5 border-secondary/20">
          {error && (
            <div className="text-sm text-red-400 bg-red-400/10 px-4 py-3 rounded-xl">{error}</div>
          )}

          <div>
            <label className="block text-sm font-medium text-white/70 mb-1.5">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-secondary/50 transition-colors"
              placeholder="admin@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/70 mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-secondary/50 transition-colors pr-10"
                placeholder="••••••••"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <Button type="submit" variant="secondary" size="lg" className="w-full" loading={submitting}>
            <Shield className="w-4 h-4 mr-2" />
            Admin Sign In
          </Button>

          <p className="text-center text-sm text-white/40">
            <Link href="/" className="text-white/50 hover:text-white/80 inline-flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" />
              Back to website
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
