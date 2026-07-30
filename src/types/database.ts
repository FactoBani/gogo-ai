export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Profile {
  id: string
  email: string | null
  full_name: string | null
  avatar_url: string | null
  role: "user" | "admin" | "superadmin"
  plan: "free" | "pro" | "business" | "enterprise"
  credits: number
  created_at: string
  updated_at: string
}

export interface Conversation {
  id: string
  user_id: string
  title: string
  model: string
  messages: Json[]
  created_at: string
  updated_at: string
}

export interface Document {
  id: string
  user_id: string
  name: string
  type: string
  size: number | null
  url: string | null
  content: string | null
  created_at: string
}

export type AuthUser = {
  id: string
  email?: string
  full_name?: string
  avatar_url?: string
  role: "user" | "admin" | "superadmin"
  plan: string
  credits: number
}