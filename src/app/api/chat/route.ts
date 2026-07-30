import { NextResponse } from "next/server"

// This would connect to your AI provider of choice
// For demo purposes, we simulate streaming responses

export async function POST(req: Request) {
  const { messages, model } = await req.json()

  const lastMessage = messages[messages.length - 1]?.content || ""

  // Simulate AI response generation
  const responses: Record<string, string> = {
    "write": "Here's a professional email draft:\n\n**Subject:** Project Update and Next Steps\n\nDear Team,\n\nI hope this message finds you well. I wanted to share a quick update on our recent progress and outline the next steps for our project.\n\n**Key Achievements:**\n- Completed the initial research phase\n- Developed the core architecture\n- Successfully tested the prototype\n\n**Next Steps:**\n1. Finalize the design specifications\n2. Begin implementation of the user interface\n3. Conduct thorough testing\n\nPlease let me know if you have any questions or suggestions.\n\nBest regards,\nGogo Ai",
    "summarize": "## Summary\n\nBased on the provided content, here's a concise summary:\n\n- **Main Topic:** The discussion centers around improving operational efficiency through AI-powered automation\n- **Key Points:**\n  - Automation reduces manual workload by up to 80%\n  - AI tools can handle repetitive tasks 24/7\n  - Integration with existing workflows is seamless\n- **Conclusion:** Implementing AI solutions leads to significant productivity gains and cost savings",
    "code": "Here's a React component with TypeScript:\n\n```tsx\nimport { useState } from 'react'\n\ninterface AIAssistantProps {\n  apiKey: string\n  model?: string\n}\n\nexport function AIAssistant({ apiKey, model = 'gpt-4' }: AIAssistantProps) {\n  const [prompt, setPrompt] = useState('')\n  const [response, setResponse] = useState('')\n\n  const generateResponse = async () => {\n    try {\n      const res = await fetch('/api/chat', {\n        method: 'POST',\n        headers: { 'Content-Type': 'application/json' },\n        body: JSON.stringify({ messages: [{ role: 'user', content: prompt }] })\n      })\n      const data = await res.json()\n      setResponse(data.content)\n    } catch (error) {\n      console.error('Error:', error)\n    }\n  }\n\n  return (\n    <div className=\"space-y-4\">\n      <textarea\n        value={prompt}\n        onChange={(e) => setPrompt(e.target.value)}\n        className=\"w-full p-3 rounded-xl border border-white/10 bg-white/5\"\n        rows={4}\n      />\n      <button onClick={generateResponse} className=\"px-6 py-2 rounded-xl bg-accent text-white\">\n        Generate\n      </button>\n      {response && (\n        <div className=\"p-4 rounded-xl glass\">\n          {response}\n        </div>\n      )}\n    </div>\n  )\n}\n```\n\nThis component provides a clean interface for interacting with AI models.",
    "translate": "**Translation Complete** 🌍\n\nOriginal: \"Hello, how can I help you today? I'm here to assist with any questions or tasks you have.\"\n\n| Language | Translation |\n|----------|------------|\n| Spanish | \"Hola, ¿cómo puedo ayudarte hoy? Estoy aquí para asistirte con cualquier pregunta o tarea que tengas.\" |\n| French | \"Bonjour, comment puis-je vous aider aujourd'hui ? Je suis là pour vous assister avec toutes vos questions ou tâches.\" |\n| German | \"Hallo, wie kann ich Ihnen heute helfen? Ich bin hier, um bei Fragen oder Aufgaben zu unterstützen.\" |\n| Japanese | \"こんにちは、今日はどのようなお手伝いができますでしょうか？質問やタスクについてサポートいたします。\" |\n| Chinese | \"你好，今天我能帮你什么？我在这里协助你处理任何问题或任务。\" |",
    "analyze": "## Data Analysis Results\n\n**Dataset Overview:**\n- Total Records: 1,247\n- Time Period: Q1 2024 - Q2 2024\n- Key Metrics: Revenue, Users, Engagement\n\n**Key Insights:**\n\n📈 **Revenue Growth:** +34.2% quarter-over-quarter\n- Q1: $2.1M → Q2: $2.8M\n\n👥 **User Acquisition:** +28.7%\n- New users increased from 12,400 to 15,960\n\n🎯 **Engagement Rate:** 87.3%\n- Average session duration: 8.4 minutes\n\n**Recommendations:**\n1. Invest more in top-performing channels\n2. Optimize onboarding for higher retention\n3. Expand to new market segments",
  }

  // Find the best matching response
  let responseText = responses["write"] // default
  const lowerMessage = lastMessage.toLowerCase()
  
  if (lowerMessage.includes("summarize") || lowerMessage.includes("summary")) {
    responseText = responses["summarize"]
  } else if (lowerMessage.includes("code") || lowerMessage.includes("react") || lowerMessage.includes("component")) {
    responseText = responses["code"]
  } else if (lowerMessage.includes("translate") || lowerMessage.includes("translation") || lowerMessage.includes("spanish") || lowerMessage.includes("french")) {
    responseText = responses["translate"]
  } else if (lowerMessage.includes("analyze") || lowerMessage.includes("data") || lowerMessage.includes("analytics")) {
    responseText = responses["analyze"]
  } else if (lowerMessage.includes("email")) {
    responseText = responses["write"]
  } else {
    responseText = `That's a great question! Here's what I can help you with:\n\n**I can assist with:**\n- ✍️ **Writing** emails, articles, and content\n- 💻 **Coding** in various programming languages\n- 📊 **Data analysis** and insights\n- 🌍 **Translation** between multiple languages\n- 📝 **Summarizing** documents and articles\n- 💡 **Brainstorming** ideas and solutions\n\nWhat specific task would you like me to help with? I'm here to make your work easier and more productive!`
  }

  // Simulate streaming by creating a ReadableStream
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      const words = responseText.split(" ")
      for (let i = 0; i < words.length; i++) {
        const chunk = (i === 0 ? "" : " ") + words[i]
        controller.enqueue(encoder.encode(chunk))
        await new Promise((resolve) => setTimeout(resolve, 30 + Math.random() * 20))
      }
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain",
      "Cache-Control": "no-cache",
    },
  })
}