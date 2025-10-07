"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { getCurrentUserFromDB } from "@/lib/auth-db"
import { hashPassword, verifyPassword } from "@/lib/auth"
import { query } from "@/lib/db"
import { validateEmail } from "@/lib/validation"

export async function updateProfile(formData: FormData) {
  const user = await getCurrentUserFromDB()

  if (!user) {
    redirect("/login")
  }
  const nome = formData.get("nome") as string
  const email = formData.get("email") as string
  const phone = formData.get("phone") as string
  const currentPassword = formData.get("currentPassword") as string
  const newPassword = formData.get("newPassword") as string
  const confirmPassword = formData.get("confirmPassword") as string

  try {
    // ========== ALTERAÇÃO DE SENHA ==========
    if (currentPassword && newPassword && confirmPassword) {
      const isValidPassword = await verifyPassword(currentPassword, user.password_hash)
      if (!isValidPassword) throw new Error("Senha atual incorreta")

      if (newPassword.length < 8) throw new Error("A nova senha deve ter no mínimo 8 caracteres")
      if (newPassword !== confirmPassword) throw new Error("As senhas não coincidem")

      const newPasswordHash = await hashPassword(newPassword)
      await query("UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2", [
        newPasswordHash,
        user.id,
      ])

      revalidatePath("/perfil")
      redirect("/perfil?success=password")
    }

    // ========== ATUALIZAÇÃO DE DADOS ==========
    if (email || nome || phone) {
      // Validação de email
      const emailValidation = validateEmail(email)
      if (!emailValidation.isValid) {
        throw new Error(emailValidation.error || "Email inválido")
      }

      // Verifica duplicidade de email
      if (email !== user.email) {
        const existingUser = await query("SELECT id FROM users WHERE email = $1 AND id != $2", [email, user.id])
        if (existingUser.rows.length > 0) {
          throw new Error("Este email já está em uso")
        }
      }
      await query(
        "UPDATE users SET nome = $1, email = $2, phone = $3, updated_at = NOW() WHERE id = $4",
        [nome || user.nome, email, phone || null, user.id]
      )

      revalidatePath("/perfil")
      redirect("/perfil?success=profile")
    }
  } catch (error) {
    // Ignora redirecionamentos internos do Next
    if (error instanceof Error && error.message === "NEXT_REDIRECT") throw error

    console.error("Erro ao atualizar perfil:", error)
    redirect(`/perfil?error=${encodeURIComponent(error instanceof Error ? error.message : "Erro ao atualizar perfil")}`)
  }
}
