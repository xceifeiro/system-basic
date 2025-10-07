import { getCurrentUserFromDB } from "@/lib/auth-db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const dynamic = "force-dynamic"

export default async function DashboardPage() {
  const user = await getCurrentUserFromDB()

  return (
    <div className="p-4 lg:p-8">
      <div className="mx-auto max-w-4xl space-y-6 lg:space-y-8">
        <h1 className="text-2xl font-bold lg:text-3xl">Painel</h1>

        <Card>
          <CardHeader>
            <CardTitle>Bem-vindo de volta!</CardTitle>
            <CardDescription>Você está logado como {user?.email}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:gap-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                <span className="font-medium">E-mail:</span>
                <span className="break-all text-muted-foreground sm:text-right">{user?.email}</span>
              </div>
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                <span className="font-medium">Função:</span>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  {user?.role}
                </span>
              </div>
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                <span className="font-medium">ID do Usuário:</span>
                <span className="break-all text-muted-foreground sm:text-right">{user?.userId}</span>
              </div>
            </div>

            <div className="mt-6 space-y-2 border-t pt-4">
              <p className="text-sm text-muted-foreground">
                Use a barra lateral para navegar entre as diferentes seções do sistema de acordo com suas permissões.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
