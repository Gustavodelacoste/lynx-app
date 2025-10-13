import type React from "react"
import type { Metadata } from "next"
import { Quattrocento, Jomolhari } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"
import { AccessibilityProvider } from "@/contexts/accessibility-context"
import { AccessibilityMenu } from "@/components/accessibility-menu"
import { UserProvider } from "@/contexts/user-context"

const quattrocento = Quattrocento({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-quattrocento",
  display: "swap",
})

const jomolhari = Jomolhari({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-jomolhari",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Lynx - Comunicação Profissional",
  description: "Plataforma de comunicação profissional para o ambiente de trabalho",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans ${quattrocento.variable} ${jomolhari.variable} antialiased`}>
        <a href="#main-content" className="skip-to-content">
          Pular para o conteúdo principal
        </a>
        <UserProvider>
          <AccessibilityProvider>
            <Suspense fallback={null}>{children}</Suspense>
            <AccessibilityMenu />
          </AccessibilityProvider>
        </UserProvider>
        <Analytics />
      </body>
    </html>
  )
}
