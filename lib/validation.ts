// Email validation
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validateEmail(email: string): { isValid: boolean; error?: string } {
  if (!email || email.trim() === "") {
    return { isValid: false, error: "Email é obrigatório" }
  }

  if (!isValidEmail(email)) {
    return { isValid: false, error: "Email inválido" }
  }

  return { isValid: true }
}

// Password validation
export function isValidPassword(password: string): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []

  if (password.length < 8) {
    errors.push("A senha deve ter pelo menos 8 caracteres")
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("A senha deve conter pelo menos uma letra maiúscula")
  }
  if (!/[a-z]/.test(password)) {
    errors.push("A senha deve conter pelo menos uma letra minúscula")
  }
  if (!/[0-9]/.test(password)) {
    errors.push("A senha deve conter pelo menos um número")
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

// Role validation
export function isValidRole(role: string): role is "user" | "gestor" | "admin" {
  return ["user", "gestor", "admin"].includes(role)
}
