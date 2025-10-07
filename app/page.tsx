import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Sistema de Autenticação Next.js</CardTitle>
          <CardDescription className="text-base">
            Autenticação segura com PostgreSQL, bcrypt, JWT e controle de acesso baseado em funções
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-semibold">Recursos:</h3>
            <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground">
              <li>Hash seguro de senhas com bcrypt</li>
              <li>Autenticação baseada em JWT com cookies httpOnly</li>
              <li>Controle de acesso baseado em funções (usuário, gestor, admin)</li>
              <li>Rotas protegidas com middleware</li>
              <li>Limitação de taxa e validação de entrada</li>
              <li>Prevenção de injeção SQL com prepared statements</li>
            </ul>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild className="flex-1">
              <Link href="/signup">Cadastrar</Link>
            </Button>
            <Button asChild variant="outline" className="flex-1 bg-transparent">
              <Link href="/login">Entrar</Link>
            </Button>
          </div>

          <div className="rounded-lg border bg-muted/50 p-4">
            <h4 className="mb-2 text-sm font-semibold">Hierarquia de Funções:</h4>
            <div className="space-y-1 text-sm text-muted-foreground">
              <p>
                <span className="font-medium">Usuário:</span> Acesso ao painel
              </p>
              <p>
                <span className="font-medium">Gestor:</span> Acesso ao painel + painel de gestor
              </p>
              <p>
                <span className="font-medium">Admin:</span> Acesso completo a todas as páginas
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
