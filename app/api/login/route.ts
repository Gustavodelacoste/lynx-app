import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    // Mock authentication - accept any email/password for demo
    // In production, this would validate against a real database
    if (email && password) {
      return NextResponse.json({
        success: true,
        token: "fake-jwt-token-" + Date.now(),
        user: {
          email,
          name: email.split("@")[0],
        },
      })
    }

    return NextResponse.json({ success: false, message: "Invalid credentials" }, { status: 401 })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 })
  }
}
