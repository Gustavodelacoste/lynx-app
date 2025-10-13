"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

interface AccessibilitySettings {
  highContrast: boolean
  fontSize: "normal" | "large" | "extra-large"
  reducedMotion: boolean
  screenReaderAnnouncements: boolean
}

interface AccessibilityContextType {
  settings: AccessibilitySettings
  updateSettings: (settings: Partial<AccessibilitySettings>) => void
  announce: (message: string) => void
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined)

const defaultSettings: AccessibilitySettings = {
  highContrast: false,
  fontSize: "normal",
  reducedMotion: false,
  screenReaderAnnouncements: true,
}

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(defaultSettings)
  const [mounted, setMounted] = useState(false)

  // Load settings from localStorage on mount
  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("lynx-accessibility")
    if (saved) {
      try {
        setSettings(JSON.parse(saved))
      } catch (e) {
        console.error("Failed to load accessibility settings", e)
      }
    }

    // Check for system preferences
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) {
      setSettings((prev) => ({ ...prev, reducedMotion: true }))
    }
  }, [])

  // Save settings to localStorage
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("lynx-accessibility", JSON.stringify(settings))
    }
  }, [settings, mounted])

  // Apply settings to document
  useEffect(() => {
    if (!mounted) return

    const root = document.documentElement

    // High contrast
    if (settings.highContrast) {
      root.classList.add("high-contrast")
    } else {
      root.classList.remove("high-contrast")
    }

    // Font size
    root.classList.remove("font-size-normal", "font-size-large", "font-size-extra-large")
    root.classList.add(`font-size-${settings.fontSize}`)

    // Reduced motion
    if (settings.reducedMotion) {
      root.classList.add("reduced-motion")
    } else {
      root.classList.remove("reduced-motion")
    }
  }, [settings, mounted])

  const updateSettings = (newSettings: Partial<AccessibilitySettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }))
  }

  const announce = (message: string) => {
    if (!settings.screenReaderAnnouncements) return

    const announcement = document.createElement("div")
    announcement.setAttribute("role", "status")
    announcement.setAttribute("aria-live", "polite")
    announcement.setAttribute("aria-atomic", "true")
    announcement.className = "sr-only"
    announcement.textContent = message

    document.body.appendChild(announcement)

    setTimeout(() => {
      document.body.removeChild(announcement)
    }, 1000)
  }

  return (
    <AccessibilityContext.Provider value={{ settings, updateSettings, announce }}>
      {children}
    </AccessibilityContext.Provider>
  )
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext)
  if (context === undefined) {
    throw new Error("useAccessibility must be used within an AccessibilityProvider")
  }
  return context
}
