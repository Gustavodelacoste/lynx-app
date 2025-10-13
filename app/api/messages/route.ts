import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { conversationId, text } = await request.json()

    // Mock sending a message - in production, this would save to database
    const newMessage = {
      id: Date.now(),
      text,
      sender: "user",
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
    }

    return NextResponse.json({
      success: true,
      message: newMessage,
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error sending message" }, { status: 500 })
  }
}
