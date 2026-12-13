import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto grid max-w-content gap-4 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">
        Página não encontrada
      </h1>
      <p className="text-muted">
        Não encontramos o endereço ou o estudante solicitado.
      </p>
      <Link
        href="/students"
        className={buttonVariants({ variant: "secondary" })}
      >
        Ir para a lista de estudantes
      </Link>
    </section>
  );
}
