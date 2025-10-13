"use client"

import Link from "next/link"
import { LynxLogo } from "@/components/lynx-logo"
import { Button } from "@/components/ui/button"
import { MessageSquare, Shield, Users, Zap, LogOut } from "lucide-react"
import { useUser } from "@/contexts/user-context"

export default function LandingPage() {
  const { user, logout } = useUser()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <LynxLogo />
            <nav className="flex items-center gap-4" aria-label="Navegação principal">
              {user ? (
                <>
                  <span className="text-muted-foreground text-sm">
                    Olá, <span className="text-foreground font-medium">{user.name}</span>
                  </span>
                  <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Link href="/dashboard">Ir para o Painel</Link>
                  </Button>
                  <Button
                    onClick={logout}
                    variant="outline"
                    size="icon"
                    className="border-border hover:bg-secondary bg-transparent"
                    aria-label="Sair"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-foreground hover:text-primary transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded px-3 py-2"
                  >
                    Entrar
                  </Link>
                  <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Link href="/dashboard">Começar</Link>
                  </Button>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* Hero Section */}
        <section className="relative overflow-hidden" aria-labelledby="hero-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
            <div className="text-center max-w-3xl mx-auto">
              {user ? (
                <>
                  <h1
                    id="hero-heading"
                    className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-6 text-balance"
                  >
                    Bem-vindo de volta, {user.name}!
                  </h1>
                  <p className="text-xl text-muted-foreground mb-8 leading-relaxed text-pretty">
                    Continue suas conversas e mantenha-se conectado com sua equipe através do Lynx.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button
                      asChild
                      size="lg"
                      className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8"
                    >
                      <Link href="/dashboard">Ir para o Painel</Link>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="border-border text-foreground hover:bg-secondary text-lg px-8 bg-transparent"
                    >
                      <Link href="/chat">Abrir Chat</Link>
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <h1
                    id="hero-heading"
                    className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-6 text-balance"
                  >
                    Comunicação Profissional, Simplificada
                  </h1>
                  <p className="text-xl text-muted-foreground mb-8 leading-relaxed text-pretty">
                    Lynx traz clareza e eficiência para conversas no ambiente de trabalho. Conecte-se com sua equipe
                    através de comunicação organizada e focada em departamentos.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button
                      asChild
                      size="lg"
                      className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8"
                    >
                      <Link href="/dashboard">Começar a Comunicar</Link>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="border-border text-foreground hover:bg-secondary text-lg px-8 bg-transparent"
                    >
                      <Link href="/login">Fazer Login</Link>
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Decorative Element */}
          <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-3xl"></div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-card/30" aria-labelledby="features-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 id="features-heading" className="text-4xl font-serif font-bold text-foreground mb-4">
                Feito para Equipes Modernas
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Tudo que você precisa para comunicação perfeita no trabalho, organizado e acessível.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Feature 1 */}
              <article className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground mb-2">Organizado por Departamento</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Conversas agrupadas por equipes e funções para fácil navegação e contexto.
                </p>
              </article>

              {/* Feature 2 */}
              <article className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <MessageSquare className="w-6 h-6 text-accent" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground mb-2">Mensagens em Tempo Real</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Comunicação instantânea com seus colegas, mantendo todos sincronizados.
                </p>
              </article>

              {/* Feature 3 */}
              <article className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground mb-2">Seguro e Privado</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Suas conversas são protegidas com padrões de segurança de nível empresarial.
                </p>
              </article>

              {/* Feature 4 */}
              <article className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-accent" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground mb-2">Extremamente Rápido</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Performance otimizada garante comunicação suave sem atrasos.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24" aria-labelledby="cta-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-primary rounded-2xl p-12 text-center">
              <h2 id="cta-heading" className="text-4xl font-serif font-bold text-primary-foreground mb-4">
                Pronto para Transformar sua Comunicação no Trabalho?
              </h2>
              <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed max-w-2xl mx-auto">
                Junte-se às equipes que já descobriram a calma e eficiência de conversas organizadas.
              </p>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="bg-card text-foreground hover:bg-card/90 text-lg px-8"
              >
                <Link href="/dashboard">Começar Agora</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <LynxLogo />
            <p className="text-muted-foreground text-sm leading-relaxed">
              © 2025 Lynx. Comunicação profissional no ambiente de trabalho.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
