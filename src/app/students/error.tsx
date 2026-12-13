"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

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
    <>
      <h1 role="alert">Não foi possível carregar os dados dos estudantes.</h1>
      <button type="button" onClick={retry} disabled={isPending}>
        {isPending ? "Carregando…" : "Tentar novamente"}
      </button>
    </>
  );
}
