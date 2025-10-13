"use client"

import type React from "react"

import { useEffect, useState, useRef, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { LynxLogo } from "@/components/lynx-logo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Send, MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"
import { useUser } from "@/contexts/user-context"

interface Message {
  id: number
  text: string
  sender: "user" | "other"
  timestamp: string
  senderName?: string
}

interface Conversation {
  id: number
  name: string
  online?: boolean
}

function ChatContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const conversationId = searchParams.get("id")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { user } = useUser()

  const [conversations, setConversations] = useState<Conversation[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [activeConversation, setActiveConversation] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const token = localStorage.getItem("lynx-token")
    if (!token) {
      router.push("/login")
      return
    }

    fetch("/api/conversations")
      .then((res) => res.json())
      .then((data) => {
        setConversations(data)
        setIsLoading(false)

        const id = conversationId ? Number.parseInt(conversationId) : data[0]?.id
        if (id) {
          setActiveConversation(id)
          loadMessages(id)
        }
      })
      .catch(() => {
        setIsLoading(false)
      })
  }, [router, conversationId])

  const loadMessages = async (convId: number) => {
    try {
      const res = await fetch(`/api/messages/${convId}`)
      const data = await res.json()
      setMessages(data)
    } catch (error) {
      console.error("[v0] Error loading messages:", error)
    }
  }

  const handleConversationClick = (convId: number) => {
    setActiveConversation(convId)
    loadMessages(convId)
    router.push(`/chat?id=${convId}`)
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !activeConversation) return

    const tempMessage: Message = {
      id: Date.now(),
      text: newMessage,
      sender: "user",
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      senderName: user?.name,
    }

    setMessages((prev) => [...prev, tempMessage])
    setNewMessage("")

    try {
      await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversationId: activeConversation,
          text: newMessage,
        }),
      })
    } catch (error) {
      console.error("[v0] Error sending message:", error)
    }
  }

  const activeConv = conversations.find((c) => c.id === activeConversation)

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-foreground">Carregando...</div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm flex-shrink-0">
        <div className="px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className="p-2 hover:bg-secondary rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                aria-label="Voltar ao painel"
              >
                <ArrowLeft className="w-5 h-5 text-foreground" />
              </Link>
              <LynxLogo />
            </div>
            <div className="flex items-center gap-4">
              {activeConv && (
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{activeConv.name}</span>
                  {activeConv.online && (
                    <span className="flex items-center gap-1 text-sm text-primary">
                      <span className="w-2 h-2 bg-primary rounded-full" aria-hidden="true"></span>
                      <span className="sr-only">Online</span>
                      Online
                    </span>
                  )}
                </div>
              )}
              {user && <span className="text-sm text-muted-foreground">{user.name}</span>}
            </div>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Conversations List */}
        <aside className="w-80 bg-sidebar border-r border-sidebar-border flex-shrink-0 overflow-y-auto">
          <div className="p-4">
            <h2 className="text-lg font-serif font-bold text-sidebar-foreground mb-4">Conversas</h2>
            <div className="space-y-2">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => handleConversationClick(conv.id)}
                  className={cn(
                    "w-full p-3 rounded-lg text-left transition-colors focus:outline-none focus:ring-2 focus:ring-sidebar-ring",
                    activeConversation === conv.id
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent/80",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "p-2 rounded-full",
                        activeConversation === conv.id ? "bg-sidebar-primary-foreground/20" : "bg-sidebar-primary",
                      )}
                    >
                      <MessageSquare
                        className={cn(
                          "w-4 h-4",
                          activeConversation === conv.id
                            ? "text-sidebar-primary-foreground"
                            : "text-sidebar-primary-foreground",
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium truncate">{conv.name}</span>
                        {conv.online && (
                          <span className="flex items-center gap-1 text-xs">
                            <span
                              className={cn(
                                "w-2 h-2 rounded-full",
                                activeConversation === conv.id ? "bg-sidebar-primary-foreground" : "bg-primary",
                              )}
                              aria-hidden="true"
                            ></span>
                            <span className="sr-only">Online</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Chat Window */}
        <main className="flex-1 flex flex-col">
          {activeConversation ? (
            <>
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn("flex", message.sender === "user" ? "justify-end" : "justify-start")}
                  >
                    <div
                      className={cn(
                        "max-w-md px-4 py-3 rounded-lg",
                        message.sender === "user"
                          ? "bg-accent text-accent-foreground"
                          : "bg-secondary text-secondary-foreground",
                      )}
                    >
                      {message.senderName && (
                        <div className="text-xs font-medium mb-1 text-foreground">{message.senderName}</div>
                      )}
                      <p className="leading-relaxed text-balance">{message.text}</p>
                      <div
                        className={cn(
                          "text-xs mt-1",
                          message.sender === "user" ? "text-accent-foreground/70" : "text-muted-foreground",
                        )}
                      >
                        {message.timestamp}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="border-t border-border bg-card p-4 flex-shrink-0">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Digite sua mensagem"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-1 bg-background border-border focus:ring-primary focus:border-primary"
                    aria-label="Campo de mensagem"
                  />
                  <Button
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-6"
                  >
                    <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                    Enviar
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-50" aria-hidden="true" />
                <p className="leading-relaxed">Selecione uma conversa para começar a enviar mensagens</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default function ChatPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-foreground">Carregando...</div>
        </div>
      }
    >
      <ChatContent />
    </Suspense>
  )
}
