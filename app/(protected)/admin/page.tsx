import { redirect } from "next/navigation"
import { getCurrentUserFromDB } from "@/lib/auth-db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { query } from "@/lib/db"

export const dynamic = "force-dynamic"

export default async function AdminPage() {
  const user = await getCurrentUserFromDB()

  if (!user || user.role !== "admin") {
    redirect("/dashboard")
  }

  const stats = await query(`
    SELECT 
      COUNT(*) as total_users,
      COUNT(CASE WHEN role = 'user' THEN 1 END) as regular_users,
      COUNT(CASE WHEN role = 'gestor' THEN 1 END) as gestors,
      COUNT(CASE WHEN role = 'admin' THEN 1 END) as admins
    FROM users
  `)

  const userStats = stats.rows[0]

  return (
    <div className="p-4 lg:p-8">
      <div className="mx-auto max-w-4xl space-y-6 lg:space-y-8">
        <h1 className="text-2xl font-bold lg:text-3xl">Painel do Administrador</h1>

        <Card>
          <CardHeader>
            <CardTitle>Acesso de Administrador</CardTitle>
            <CardDescription>Esta página é acessível apenas para usuários admin</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <p className="text-sm text-muted-foreground sm:text-base">
                Bem-vindo, {user.email}! Você tem acesso administrativo completo ao sistema.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Total de Usuários</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{userStats.total_users}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Usuários Regulares</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{userStats.regular_users}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Gestores</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{userStats.gestors}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Administradores</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{userStats.admins}</div>
                  </CardContent>
                </Card>
              </div>

              <div className="rounded-lg border bg-muted/50 p-4">
                <h3 className="mb-2 font-semibold">Permissões de Admin:</h3>
                <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                  <li>Acesso completo ao sistema e configuração</li>
                  <li>Gerenciamento de usuários e atribuição de funções</li>
                  <li>Acesso a todos os recursos de gestor</li>
                  <li>Monitoramento do sistema e análises</li>
                  <li>Logs de segurança e auditoria</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
