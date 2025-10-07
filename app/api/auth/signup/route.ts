import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { hashPassword, createToken, setAuthCookie } from "@/lib/auth"
import { isValidEmail, isValidPassword, isValidRole } from "@/lib/validation"
import { rateLimit } from "@/lib/rate-limit"

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.headers.get("x-forwarded-for") || "unknown"
    if (!rateLimit(`signup:${ip}`, 5, 15 * 60 * 1000)) {
      return NextResponse.json(
        { error: "Muitas tentativas de cadastro. Tente novamente mais tarde." },
        { status: 429 },
      )
    }

    const body = await request.json()
    const { email, password, role } = body

    const finalRole = role ?? "user" // garante que sempre tenha valor

    // Validate input
    if (!email || !password) {
      return NextResponse.json({ error: "E-mail e senha são obrigatórios" }, { status: 400 })
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Formato de e-mail inválido" }, { status: 400 })
    }

    const passwordValidation = isValidPassword(password)
    if (!passwordValidation.valid) {
      return NextResponse.json({ error: passwordValidation.errors.join(", ") }, { status: 400 })
    }

    if (!isValidRole(finalRole)) {
      return NextResponse.json({ error: "Função inválida" }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = await query("SELECT id FROM users WHERE email = $1", [email])
    if (existingUser.rows.length > 0) {
      return NextResponse.json({ error: "Usuário já existe" }, { status: 409 })
    }

    // Hash password
    const passwordHash = await hashPassword(password)

    // Insert user into database (cast explícito para ENUM)
    const result = await query(
      "INSERT INTO users (email, password_hash, role) VALUES ($1, $2, $3::user_role) RETURNING id, email, role, created_at",
      [email, passwordHash, finalRole],
    )

    const user = result.rows[0]

    // Create JWT token
    const token = await createToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    })

    // Set httpOnly cookie
    await setAuthCookie(token)

    return NextResponse.json(
      {
        message: "Usuário criado com sucesso",
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          createdAt: user.created_at,
        },
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Signup error:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
