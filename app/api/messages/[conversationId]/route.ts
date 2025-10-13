import { NextResponse } from "next/server"

// Mock messages database
const mockMessagesDB: Record<number, any[]> = {
  1: [
    {
      id: 1,
      text: "Olá! Como está o projeto?",
      sender: "other",
      senderName: "Helena Costa",
      timestamp: "10:30",
    },
    {
      id: 2,
      text: "Está indo bem! Terminei a primeira fase.",
      sender: "user",
      timestamp: "10:32",
    },
    {
      id: 3,
      text: "Ótimo! Vamos revisar o relatório amanhã?",
      sender: "other",
      senderName: "Helena Costa",
      timestamp: "10:35",
    },
  ],
  2: [
    {
      id: 1,
      text: "Reunião às 15h, não esqueça!",
      sender: "other",
      senderName: "Carlos Mendes",
      timestamp: "09:15",
    },
    {
      id: 2,
      text: "Confirmado! Estarei lá.",
      sender: "user",
      timestamp: "09:20",
    },
  ],
  3: [
    {
      id: 1,
      text: "Aprovado! Excelente trabalho.",
      sender: "other",
      senderName: "Ana Paula",
      timestamp: "14:20",
    },
  ],
  4: [
    {
      id: 1,
      text: "Orçamento enviado para sua análise.",
      sender: "other",
      senderName: "Roberto Lima",
      timestamp: "11:00",
    },
    {
      id: 2,
      text: "Obrigado! Vou revisar hoje.",
      sender: "user",
      timestamp: "11:05",
    },
  ],
}

export async function GET(request: Request, { params }: { params: { conversationId: string } }) {
  const conversationId = Number.parseInt(params.conversationId)

  // Return mock messages for this conversation
  const messages = mockMessagesDB[conversationId] || []

  return NextResponse.json(messages)
}
