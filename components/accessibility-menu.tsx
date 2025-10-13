"use client"

import { useAccessibility } from "@/contexts/accessibility-context"
import { Button } from "@/components/ui/button"
import { Settings, X, Check } from "lucide-react"
import { useState } from "react"

export function AccessibilityMenu() {
  const { settings, updateSettings } = useAccessibility()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Accessibility Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        size="icon"
        className="fixed bottom-4 right-4 z-50 w-14 h-14 rounded-full shadow-lg bg-card border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-colors"
        aria-label="Abrir menu de acessibilidade"
        aria-expanded={isOpen}
      >
        <Settings className="w-6 h-6" aria-hidden="true" />
      </Button>

      {/* Accessibility Panel */}
      {isOpen && (
        <div
          className="fixed bottom-20 right-4 z-50 w-80 bg-card border-2 border-border rounded-lg shadow-2xl p-6"
          role="dialog"
          aria-label="Configurações de acessibilidade"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-serif font-bold text-foreground">Acessibilidade</h2>
            <Button
              onClick={() => setIsOpen(false)}
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              aria-label="Fechar menu de acessibilidade"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </Button>
          </div>

          <div className="space-y-6">
            {/* High Contrast */}
            <div>
              <button
                onClick={() => updateSettings({ highContrast: !settings.highContrast })}
                className="w-full flex items-center justify-between p-3 rounded-lg border border-border hover:bg-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                aria-pressed={settings.highContrast}
              >
                <span className="text-foreground font-medium">Alto Contraste</span>
                <div
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    settings.highContrast ? "bg-primary border-primary" : "border-muted-foreground"
                  }`}
                  aria-hidden="true"
                >
                  {settings.highContrast && <Check className="w-4 h-4 text-primary-foreground" />}
                </div>
              </button>
            </div>

            {/* Font Size */}
            <div>
              <label className="block text-foreground font-medium mb-3">Tamanho da Fonte</label>
              <div className="space-y-2">
                {[
                  { value: "normal", label: "Normal" },
                  { value: "large", label: "Grande" },
                  { value: "extra-large", label: "Extra Grande" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => updateSettings({ fontSize: option.value as any })}
                    className={`w-full p-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${
                      settings.fontSize === option.value
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border hover:bg-secondary text-muted-foreground"
                    }`}
                    aria-pressed={settings.fontSize === option.value}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Reduced Motion */}
            <div>
              <button
                onClick={() => updateSettings({ reducedMotion: !settings.reducedMotion })}
                className="w-full flex items-center justify-between p-3 rounded-lg border border-border hover:bg-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                aria-pressed={settings.reducedMotion}
              >
                <span className="text-foreground font-medium">Reduzir Movimento</span>
                <div
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    settings.reducedMotion ? "bg-primary border-primary" : "border-muted-foreground"
                  }`}
                  aria-hidden="true"
                >
                  {settings.reducedMotion && <Check className="w-4 h-4 text-primary-foreground" />}
                </div>
              </button>
            </div>

            {/* Screen Reader Announcements */}
            <div>
              <button
                onClick={() => updateSettings({ screenReaderAnnouncements: !settings.screenReaderAnnouncements })}
                className="w-full flex items-center justify-between p-3 rounded-lg border border-border hover:bg-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                aria-pressed={settings.screenReaderAnnouncements}
              >
                <span className="text-foreground font-medium">Anúncios para Leitores de Tela</span>
                <div
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    settings.screenReaderAnnouncements ? "bg-primary border-primary" : "border-muted-foreground"
                  }`}
                  aria-hidden="true"
                >
                  {settings.screenReaderAnnouncements && <Check className="w-4 h-4 text-primary-foreground" />}
                </div>
              </button>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Estas configurações são salvas localmente e aplicadas em todas as páginas do Lynx.
            </p>
          </div>
        </div>
      )}

      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/20 z-40" onClick={() => setIsOpen(false)} aria-hidden="true" />}
    </>
  )
}
