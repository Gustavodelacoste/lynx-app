import { NextResponse } from "next/server"

export async function GET() {
  // Mock dashboard data grouped by departments/roles
  const mockData = {
    user: "João Silva",
    groups: [
      {
        name: "Gestores",
        chats: [
          { id: 1, name: "Helena Costa", lastMessage: "Vamos revisar o relatório?", online: true },
          { id: 2, name: "Carlos Mendes", lastMessage: "Reunião às 15h", online: false },
          { id: 3, name: "Ana Paula", lastMessage: "Aprovado!", online: true },
        ],
      },
      {
        name: "Financeiro",
        chats: [
          { id: 4, name: "Roberto Lima", lastMessage: "Orçamento enviado", online: true },
          { id: 5, name: "Mariana Santos", lastMessage: "Preciso dos números de Q4", online: false },
          { id: 6, name: "Pedro Oliveira", lastMessage: "Fechamento aprovado", online: true },
        ],
      },
      {
        name: "RH",
        chats: [
          { id: 7, name: "Juliana Ferreira", lastMessage: "Novos candidatos disponíveis", online: true },
          { id: 8, name: "Lucas Almeida", lastMessage: "Treinamento na próxima semana", online: false },
        ],
      },
      {
        name: "Desenvolvimento",
        chats: [
          { id: 9, name: "Rafael Tech", lastMessage: "Deploy concluído", online: true },
          { id: 10, name: "Camila Dev", lastMessage: "Bug corrigido", online: true },
          { id: 11, name: "Bruno Code", lastMessage: "PR pronto para review", online: false },
        ],
      },
    ],
  }

  return NextResponse.json(mockData)
}
