"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: string
}

interface User {
  name: string
  email: string
}

export default function AssistantPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "Hello! I'm your Health Assistant. I'm here to help answer your health questions and provide general medical information. How can I help you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/")
    } else {
      setUser(JSON.parse(userData))
    }
  }, [router])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      type: "user",
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    // Simulate API call to health assistant
    setTimeout(() => {
      const assistantMessage: Message = {
        id: Math.random().toString(36).substr(2, 9),
        type: "assistant",
        content: generateMockResponse(input),
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setLoading(false)
    }, 1000)
  }

  const generateMockResponse = (userInput: string): string => {
    const responses: { [key: string]: string } = {
      headache:
        "Headaches can have various causes including stress, dehydration, or tension. I recommend: 1) Stay hydrated, 2) Rest in a quiet, dark room, 3) Apply a cold or warm compress, 4) Consider over-the-counter pain relief if needed. If headaches persist, consult your doctor.",
      fever:
        "A fever is your body's way of fighting infection. Here's what you can do: 1) Rest and stay hydrated, 2) Use fever-reducing medication if needed, 3) Wear light clothing, 4) Monitor your temperature. Seek medical attention if fever exceeds 103°F or lasts more than 3 days.",
      cold: "For common cold symptoms: 1) Get plenty of rest, 2) Stay hydrated with water, tea, or soup, 3) Use saline nasal drops, 4) Gargle with salt water for sore throat, 5) Eat vitamin C-rich foods. Most colds resolve in 7-10 days.",
      sleep:
        "For better sleep: 1) Maintain a consistent sleep schedule, 2) Create a dark, cool bedroom, 3) Avoid screens 1 hour before bed, 4) Limit caffeine after 2 PM, 5) Try relaxation techniques like deep breathing. If insomnia persists, consult a sleep specialist.",
      exercise:
        "Regular exercise is beneficial! Aim for: 1) 150 minutes of moderate aerobic activity per week, 2) Strength training 2-3 times weekly, 3) Flexibility exercises daily. Start slowly if you're new to exercise and consult your doctor before starting a new program.",
    }

    const lowerInput = userInput.toLowerCase()
    for (const [key, response] of Object.entries(responses)) {
      if (lowerInput.includes(key)) {
        return response
      }
    }

    return "Thank you for your question. Based on your concern, I recommend consulting with a healthcare professional for personalized medical advice. In the meantime, ensure you're staying hydrated, getting adequate rest, and maintaining a healthy lifestyle. If symptoms persist or worsen, please seek immediate medical attention."
  }

  const handleVoiceInput = () => {
    setIsListening(!isListening)
    // Mock voice input - in production, use Web Speech API
    if (!isListening) {
      setTimeout(() => {
        setInput("What should I do about my headache?")
        setIsListening(false)
      }, 2000)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar userName={user?.name} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Health Assistant</h1>
          <p className="text-muted-foreground">Chat with your AI health companion for instant health advice</p>
        </div>

        {/* Chat Container */}
        <Card className="border-border/50 flex-1 flex flex-col">
          {/* Messages Area */}
          <CardContent className="flex-1 overflow-y-auto p-6 space-y-4 max-h-[500px]">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground rounded-br-none"
                      : "bg-muted text-foreground rounded-bl-none"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p
                    className={`text-xs mt-1 ${message.type === "user" ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                  >
                    {message.timestamp}
                  </p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-muted text-foreground px-4 py-3 rounded-lg rounded-bl-none">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </CardContent>

          {/* Input Area */}
          <div className="border-t border-border/50 p-6">
            <form onSubmit={handleSendMessage} className="space-y-4">
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Ask me about your health..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading}
                  className="bg-input border-border/50 flex-1"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={handleVoiceInput}
                  className={`border-border/50 ${isListening ? "bg-accent text-accent-foreground" : ""}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4"
                    />
                  </svg>
                </Button>
                <Button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                </Button>
              </div>
              {isListening && (
                <p className="text-xs text-accent text-center">Listening... (Click microphone to stop)</p>
              )}
            </form>

            {/* Quick Actions */}
            <div className="mt-4 pt-4 border-t border-border/50">
              <p className="text-xs text-muted-foreground mb-3">Quick questions:</p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setInput("What should I do about a headache?")}
                  className="text-xs border-border/50 bg-transparent justify-start"
                >
                  Headache relief
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setInput("How can I improve my sleep?")}
                  className="text-xs border-border/50 bg-transparent justify-start"
                >
                  Sleep tips
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setInput("What are good exercises?")}
                  className="text-xs border-border/50 bg-transparent justify-start"
                >
                  Exercise advice
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setInput("How to manage stress?")}
                  className="text-xs border-border/50 bg-transparent justify-start"
                >
                  Stress management
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </main>
    </div>
  )
}
