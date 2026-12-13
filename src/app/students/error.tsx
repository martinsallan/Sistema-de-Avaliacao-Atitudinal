"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";

export default function StudentsError({ reset }: { reset: () => void }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function retry() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return (
    <section className="rounded-card border border-line bg-soft-danger p-5 sm:p-6">
      <h1 role="alert" className="mb-4 text-xl font-semibold text-danger">
        Não foi possível carregar os dados dos estudantes.
      </h1>
      <Button variant="secondary" onClick={retry} disabled={isPending}>
        {isPending ? "Carregando…" : "Tentar novamente"}
      </Button>
    </section>
  );
}
