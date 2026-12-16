"use client";

import Link from "next/link";
import { useActionState } from "react";
import { excluirEstudante } from "@/app/students/actions";
import { Button, buttonVariants } from "@/components/ui/button";

export function StudentDeleteForm({ id }: { id: string }) {
  const [estado, acao, enviando] = useActionState(
    excluirEstudante.bind(null, id),
    null,
  );

  return (
    <form action={acao} className="grid gap-4">
      {estado && (
        <p role="alert" className="text-sm font-medium text-danger">
          {estado.mensagem}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Button
          type="submit"
          variant="secondary"
          disabled={enviando}
          className="border-danger text-danger hover:bg-soft-danger"
        >
          {enviando ? "Excluindo…" : "Confirmar exclusão"}
        </Button>
        <Link
          href={`/students/${id}`}
          className={buttonVariants({ variant: "secondary" })}
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}
