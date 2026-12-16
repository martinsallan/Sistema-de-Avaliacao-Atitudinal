import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { sair } from "./actions";
import { GoogleButton } from "./google-button";

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <div className="mx-auto grid min-h-dvh max-w-lg content-center px-4 py-10 sm:px-6">
      <section className="grid gap-4 rounded-card border border-line bg-surface p-6 sm:p-8">
        <p className="text-sm font-semibold text-accent">
          Sistema de Avaliação Atitudinal
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Entrar</h1>
        <Suspense fallback={<p role="status">Carregando…</p>}>
          <OpcoesDeAcesso searchParams={searchParams} />
        </Suspense>
      </section>
    </div>
  );
}

async function OpcoesDeAcesso({
  searchParams,
}: Pick<PageProps<"/login">, "searchParams">) {
  const { erro } = await searchParams;

  if (erro === "sair") {
    return (
      <>
        <p role="alert" className="text-sm text-danger">
          Não foi possível encerrar a sessão. Tente novamente.
        </p>
        <form action={sair}>
          <Button type="submit" variant="secondary">
            Sair da conta
          </Button>
        </form>
      </>
    );
  }

  return (
    <>
      <p className="text-sm text-muted">Entre com sua conta do IFNMG.</p>
      {erro === "oauth" && (
        <p role="alert" className="text-sm text-danger">
          Não foi possível concluir o login. Tente novamente.
        </p>
      )}
      {erro === "dominio" && (
        <p role="alert" className="text-sm text-danger">
          Esta conta não tem acesso. Use sua conta @aluno.ifnmg.edu.br ou
          solicite autorização à equipe responsável.
        </p>
      )}
      <GoogleButton />
    </>
  );
}
