import { cookies } from "next/headers"
import { query } from "./db"
import { verifyToken, JWTPayload } from "./auth"

export async function getCurrentUserFromDB() {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth-token")?.value

  if (!token) return null

  const payload = await verifyToken(token)
  if (!payload) return null

  try {
    const result = await query(
      "SELECT id, email, role, phone, status, created_at, updated_at, password_hash FROM users WHERE id = $1",
      [payload.userId]
    )

    if (result.rows.length === 0) return null

    const user = result.rows[0]

    return {
        id: user.id,
        userId: user.id,
        nome: user.nome, // 👈 adicionado
        email: user.email,
        role: user.role,
        phone: user.phone,
        status: user.status,
        created_at: user.created_at,
        updated_at: user.updated_at,
        password_hash: user.password_hash,
    }
  } catch (error) {
    console.error("Erro ao buscar usuário do banco:", error)
    return null
  }
}
