import { redirect } from "next/navigation"
import { getCurrentUserFromDB } from "@/lib/auth-db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const dynamic = "force-dynamic"

export default async function GestorPage() {
  const user = await getCurrentUserFromDB()

  if (!user || !["gestor", "admin"].includes(user.role)) {
    redirect("/dashboard")
  }

  return (
    <div className="p-4 lg:p-8">
      <div className="mx-auto max-w-4xl space-y-6 lg:space-y-8">
        <h1 className="text-2xl font-bold lg:text-3xl">Painel do Gestor</h1>

        <Card>
          <CardHeader>
            <CardTitle>Acesso de Gestor</CardTitle>
            <CardDescription>Esta página é acessível apenas para funções de gestor e admin</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground sm:text-base">
                Bem-vindo, {user.email}! Você tem acesso de nível gestor para gerenciar recursos.
              </p>
              <div className="rounded-lg border bg-muted/50 p-4">
                <h3 className="mb-2 font-semibold">Suas Permissões:</h3>
                <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                  <li>Visualizar e gerenciar dados de usuários</li>
                  <li>Acessar ferramentas de relatórios</li>
                  <li>Moderar conteúdo</li>
                  <li>Configurar definições do sistema</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
