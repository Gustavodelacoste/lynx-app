"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { LynxLogo } from "@/components/lynx-logo"
import { Button } from "@/components/ui/button"
import { MessageSquare, Users, ArrowLeft } from "lucide-react"
import { useUser } from "@/contexts/user-context"

interface Chat {
  id: number
  name: string
  lastMessage?: string
  online?: boolean
}

interface Group {
  name: string
  chats: Chat[]
}

interface DashboardData {
  user: string
  groups: Group[]
}

export default function DashboardPage() {
  const router = useRouter()
  const { user, logout } = useUser()
  const [data, setData] = useState<DashboardData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem("lynx-token")
    if (!token) {
      router.push("/login")
      return
    }

    // Fetch dashboard data
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then((data) => {
        setData(data)
        setIsLoading(false)
      })
      .catch(() => {
        setIsLoading(false)
      })
  }, [router])

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-foreground">Carregando...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/")}
                className="text-foreground hover:bg-secondary"
                aria-label="Voltar para página inicial"
              >
                <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />
                Voltar
              </Button>
              <LynxLogo />
            </div>
            <div className="flex items-center gap-4">
              <span className="text-foreground font-medium">Bem-vindo, {user?.name || "Usuário"}</span>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="border-border text-foreground hover:bg-secondary bg-transparent"
              >
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-2">Painel</h1>
          <p className="text-muted-foreground leading-relaxed">Suas conversas organizadas por departamento e função</p>
        </div>

        {/* Groups */}
        <div className="space-y-8">
          {data?.groups.map((group) => (
            <div key={group.name} className="bg-card rounded-lg shadow-md border border-border p-6">
              {/* Group Header */}
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
                <div className="p-2 bg-accent rounded-lg">
                  <Users className="w-5 h-5 text-accent-foreground" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-serif font-bold text-foreground">{group.name}</h2>
              </div>

              {/* Chats List */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.chats.map((chat) => (
                  <Link
                    key={chat.id}
                    href={`/chat?id=${chat.id}`}
                    className="block p-4 bg-secondary hover:bg-secondary/80 rounded-lg border border-border transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary rounded-full">
                        <MessageSquare className="w-4 h-4 text-primary-foreground" aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-foreground truncate">{chat.name}</h3>
                          {chat.online && (
                            <span className="flex items-center gap-1 text-xs text-primary">
                              <span className="w-2 h-2 bg-primary rounded-full" aria-hidden="true"></span>
                              <span className="sr-only">Online</span>
                              Online
                            </span>
                          )}
                        </div>
                        {chat.lastMessage && (
                          <p className="text-sm text-muted-foreground truncate leading-relaxed">{chat.lastMessage}</p>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
