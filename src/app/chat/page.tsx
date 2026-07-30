import type { Metadata } from "next"
import { ChatDemo } from "@/components/chat/chat-demo"

export const metadata: Metadata = {
  title: "Chat - Gogo Ai",
  description: "Experience the power of Gogo Ai's intelligent chatbot. Ask questions, generate content, analyze files, and more.",
}

export default function ChatPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center pt-16 lg:pt-20 px-4">
      <div className="gradient-orb -top-48 -left-48" />
      <div className="gradient-orb-2 -bottom-48 -right-48" />
      <div className="relative z-10 w-full max-w-5xl h-[calc(100vh-8rem)] min-h-[600px]">
        <ChatDemo isEmbedded={false} />
      </div>
    </div>
  )
}
