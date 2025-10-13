import { NextResponse } from "next/server"

export async function GET() {
  // Mock conversations list
  const mockConversations = [
    { id: 1, name: "Helena Costa", online: true },
    { id: 2, name: "Carlos Mendes", online: false },
    { id: 3, name: "Ana Paula", online: true },
    { id: 4, name: "Roberto Lima", online: true },
    { id: 5, name: "Mariana Santos", online: false },
    { id: 6, name: "Pedro Oliveira", online: true },
    { id: 7, name: "Juliana Ferreira", online: true },
    { id: 8, name: "Lucas Almeida", online: false },
    { id: 9, name: "Rafael Tech", online: true },
    { id: 10, name: "Camila Dev", online: true },
  ]

  return NextResponse.json(mockConversations)
}
