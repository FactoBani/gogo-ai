import { GradientText } from "@/components/ui/gradient-text"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BookOpen,
  Key,
  MessageSquare,
  Cpu,
  Webhook,
  Gauge,
  Code2,
  FileClock,
  ChevronRight,
} from "lucide-react"

const sidebarItems = [
  { icon: BookOpen, label: "Getting Started", active: true },
  { icon: Key, label: "Authentication" },
  { icon: MessageSquare, label: "Chat API" },
  { icon: Cpu, label: "Models" },
  { icon: Webhook, label: "Webhooks" },
  { icon: Gauge, label: "Rate Limits" },
  { icon: Code2, label: "SDKs" },
  { icon: FileClock, label: "Changelog" },
]

const endpoints = [
  { method: "POST", endpoint: "/v1/chat/completions", description: "Create a chat completion", auth: "Required" },
  { method: "GET", endpoint: "/v1/models", description: "List available models", auth: "Required" },
  { method: "POST", endpoint: "/v1/embeddings", description: "Create embeddings", auth: "Required" },
  { method: "GET", endpoint: "/v1/conversations", description: "List conversations", auth: "Required" },
  { method: "DELETE", endpoint: "/v1/conversations/:id", description: "Delete a conversation", auth: "Required" },
]

function CodeBlock({ code, language }: { code: string; language: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden mb-4">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/5">
        <span className="text-xs text-white/40 font-mono">{language}</span>
        <button className="text-xs text-white/30 hover:text-white/70 transition-colors">
          Copy
        </button>
      </div>
      <pre className="p-4 overflow-x-auto no-scrollbar">
        <code className="text-sm font-mono text-white/80 leading-relaxed whitespace-pre">{code}</code>
      </pre>
    </div>
  )
}

const jsCode = `import GogoAI from 'gogo-ai-sdk';

const client = new GogoAI({
  apiKey: process.env.GOGO_API_KEY,
});

const response = await client.chat.completions.create({
  model: 'gpt-4o',
  messages: [
    { role: 'user', content: 'Hello!' }
  ],
});

console.log(response.choices[0].message.content);`

const pythonCode = `from gogo_ai import GogoAI

client = GogoAI(
    api_key=os.environ["GOGO_API_KEY"]
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "user", "content": "Hello!"}
    ]
)

print(response.choices[0].message.content)`

const curlCode = `curl https://api.gogo-ai.com/v1/chat/completions \\
  -H "Authorization: Bearer $GOGO_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Hello!"}
    ]
  }'`

const sections = [
  {
    id: "quickstart",
    title: "Quick Start Guide",
    content:
      "Get started with Gogo Ai API in minutes. Follow these simple steps to integrate AI-powered chat into your application. Our API is designed to be straightforward and developer-friendly, with comprehensive support for all major programming languages.",
  },
  {
    id: "auth",
    title: "Authentication",
    content:
      "All API requests require authentication via an API key. Include your API key in the Authorization header using the Bearer scheme. You can generate and manage API keys from the Dashboard. Never expose your API key in client-side code.",
  },
  {
    id: "models",
    title: "Available Models",
    content:
      "Gogo Ai supports multiple cutting-edge AI models including GPT-4o, Claude 3.5 Sonnet, and Gemini Pro. Each model has unique strengths optimized for different use cases. You can specify the model parameter in your API calls to choose the best model for your needs.",
  },
]

export default function DocsPage() {
  return (
    <div className="min-h-screen pt-16 lg:pt-20">
      <div className="gradient-orb -top-96 -left-96" />
      <div className="gradient-orb-2 -bottom-96 -right-96" />

      <div className="relative z-10 flex max-width">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0 py-8 pr-8 border-r border-white/5">
          <nav className="space-y-1 sticky top-28">
            {sidebarItems.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href={`#${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    item.active
                      ? "bg-accent/10 text-accent"
                      : "text-white/50 hover:text-white/80 hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.label}</span>
                  {item.active && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
                </a>
              )
            })}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 py-8 px-4 sm:px-8 lg:px-12 min-w-0 max-w-4xl">
          <Badge variant="gradient" className="mb-4 px-4 py-1.5">
            Documentation
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <GradientText gradient="mixed">Getting Started</GradientText>
          </h1>
          <p className="text-lg text-white/60 mb-12">
            Learn how to integrate Gogo Ai into your application and start building AI-powered experiences.
          </p>

          {/* Quick Start Cards */}
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="mb-12">
              <h2 className="text-2xl font-bold text-white/90 mb-4">{section.title}</h2>
              <p className="text-white/60 leading-relaxed mb-6">{section.content}</p>
            </section>
          ))}

          {/* Code Examples */}
          <h2 className="text-2xl font-bold text-white/90 mb-6">Quick Start Code Examples</h2>

          <div className="mb-8">
            <h3 className="text-sm font-semibold text-white/70 mb-3 flex items-center gap-2">
              <Code2 className="w-4 h-4" />
              JavaScript / TypeScript
            </h3>
            <CodeBlock code={jsCode} language="javascript" />
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-semibold text-white/70 mb-3 flex items-center gap-2">
              <Code2 className="w-4 h-4" />
              Python
            </h3>
            <CodeBlock code={pythonCode} language="python" />
          </div>

          <div className="mb-12">
            <h3 className="text-sm font-semibold text-white/70 mb-3 flex items-center gap-2">
              <Code2 className="w-4 h-4" />
              cURL
            </h3>
            <CodeBlock code={curlCode} language="bash" />
          </div>

          {/* API Reference Table */}
          <Card variant="glass" className="mb-12">
            <CardHeader>
              <CardTitle className="text-lg text-white/90">API Reference</CardTitle>
            </CardHeader>
            <CardContent className="p-0 overflow-x-auto no-scrollbar">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left p-4 text-white/40 font-medium">Method</th>
                    <th className="text-left p-4 text-white/40 font-medium">Endpoint</th>
                    <th className="text-left p-4 text-white/40 font-medium">Description</th>
                    <th className="text-left p-4 text-white/40 font-medium">Auth</th>
                  </tr>
                </thead>
                <tbody>
                  {endpoints.map((ep, i) => (
                    <tr
                      key={i}
                      className="border-b border-white/5 transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="p-4">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                            ep.method === "GET"
                              ? "text-emerald-400 bg-emerald-500/10"
                              : ep.method === "POST"
                                ? "text-blue-400 bg-blue-500/10"
                                : "text-red-400 bg-red-500/10"
                          }`}
                        >
                          {ep.method}
                        </span>
                      </td>
                      <td className="p-4 font-mono text-xs text-white/80">{ep.endpoint}</td>
                      <td className="p-4 text-white/60">{ep.description}</td>
                      <td className="p-4">
                        <Badge variant="accent" className="text-[10px]">
                          {ep.auth}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>

          {/* Next steps */}
          <div className="glass-card p-8 text-center">
            <h3 className="text-xl font-bold text-white/90 mb-2">Ready to Build?</h3>
            <p className="text-white/50 mb-6">
              Explore our SDKs, webhooks, and advanced features to take your integration further.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300"
              >
                Browse SDKs
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium border border-white/10 text-white/70 hover:text-white hover:bg-white/5 transition-all duration-300"
              >
                View Changelog
              </a>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
