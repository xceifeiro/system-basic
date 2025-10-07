import { getCurrentUserFromDB } from "@/lib/auth-db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { updateProfile } from "./actions"

export const dynamic = "force-dynamic"

export default async function PerfilPage() {
  const user = await getCurrentUserFromDB()

  return (
    <div className="p-4 lg:p-8">
      <div className="mx-auto max-w-2xl space-y-4 lg:space-y-6">
        <div>
          <h1 className="text-2xl font-bold lg:text-3xl">Meu Perfil</h1>
          <p className="text-sm text-muted-foreground lg:text-base">Gerencie suas informações pessoais</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Informações Pessoais</CardTitle>
            <CardDescription>Atualize seus dados cadastrais</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={updateProfile} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome</Label>
                <Input
                  id="nome"
                  name="nome"
                  type="text"
                  placeholder="Seu nome completo"
                  defaultValue={user?.nome || ""}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" defaultValue={user?.email} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="(00) 00000-0000"
                  defaultValue={user?.phone || ""}
                />
              </div>

              <div className="space-y-2">
                <Label>Status</Label>
                <Input
                  disabled
                  className={`bg-muted font-bold ${
                    user?.status === "ativo"
                      ? "text-green-600"
                      : user?.status === "inativo"
                        ? "text-red-600"
                        : "text-yellow-600"
                  }`}
                  value={user?.status === "ativo" ? "Ativo" : user?.status === "inativo" ? "Inativo" : "Pendente"}
                />
              </div>

              <Button type="submit" className="w-full">
                Salvar Alterações
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alterar Senha</CardTitle>
            <CardDescription>Atualize sua senha de acesso</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={updateProfile} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Senha Atual</Label>
                <Input id="currentPassword" name="currentPassword" type="password" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="newPassword">Nova Senha</Label>
                <Input id="newPassword" name="newPassword" type="password" required />
                <p className="text-xs text-muted-foreground">Mínimo de 8 caracteres</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmar Nova Senha</Label>
                <Input id="confirmPassword" name="confirmPassword" type="password" required />
              </div>

              <Button type="submit" className="w-full">
                Alterar Senha
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Informações da Conta</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <span className="text-muted-foreground">Conta criada em:</span>
              <span className="font-medium">
                {user?.created_at ? new Date(user.created_at).toLocaleDateString("pt-BR") : "-"}
              </span>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <span className="text-muted-foreground">Última atualização:</span>
              <span className="font-medium">
                {user?.updated_at ? new Date(user.updated_at).toLocaleDateString("pt-BR") : "-"}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
