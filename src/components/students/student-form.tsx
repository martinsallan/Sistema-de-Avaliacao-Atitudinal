"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { salvarEstudante } from "@/app/students/actions";
import { Button, buttonVariants } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { type CampoEstudante } from "@/lib/student-form";
import { rotulosSituacao } from "@/lib/student-status";
import type { Estudante } from "@/types/domain";

const camposTexto = [
  { id: "nome", label: "Nome", maxLength: 150 },
  { id: "email", label: "E-mail", type: "email" },
  { id: "matricula", label: "Matrícula" },
  { id: "turmaId", label: "ID da turma (UUID)" },
] as const;

export function StudentForm({ student }: { student?: Estudante }) {
  const [valores, setValores] = useState<Record<CampoEstudante, string>>({
    nome: student?.nome ?? "",
    email: student?.email ?? "",
    matricula: student?.matricula ?? "",
    turmaId: student?.turmaId ?? "",
    situacao: student?.situacao ?? "active",
  });
  const [estado, acao, enviando] = useActionState(
    salvarEstudante.bind(null, student?.id ?? null),
    null,
  );
  const cancelar = student ? `/students/${student.id}` : "/students";

  function atualizar(campo: CampoEstudante, valor: string) {
    setValores((atuais) => ({ ...atuais, [campo]: valor }));
  }

  return (
    <form
      action={acao}
      className="max-w-2xl rounded-card border border-line bg-surface p-5 sm:p-6"
    >
      <fieldset disabled={enviando} className="grid gap-5">
        {camposTexto.map((campo) => (
          <TextField
            {...campo}
            key={campo.id}
            name={campo.id}
            value={valores[campo.id]}
            onChange={(event) => atualizar(campo.id, event.target.value)}
            aria-invalid={estado?.campo === campo.id || undefined}
            aria-describedby={
              estado?.campo === campo.id ? "student-form-error" : undefined
            }
            required
          />
        ))}
        <div className="grid gap-2">
          <label htmlFor="situacao" className="text-sm font-semibold">
            Situação
          </label>
          <select
            id="situacao"
            name="situacao"
            value={valores.situacao}
            onChange={(event) => atualizar("situacao", event.target.value)}
            aria-invalid={estado?.campo === "situacao" || undefined}
            aria-describedby={
              estado?.campo === "situacao" ? "student-form-error" : undefined
            }
            className="min-h-12 w-full rounded-control border border-control-line bg-surface px-3 aria-invalid:border-danger"
            required
          >
            {Object.entries(rotulosSituacao).map(([valor, rotulo]) => (
              <option key={valor} value={valor}>
                {rotulo}
              </option>
            ))}
          </select>
        </div>
        {estado && (
          <p
            id="student-form-error"
            role="alert"
            className="text-sm font-medium text-danger"
          >
            {estado.mensagem}
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <Button type="submit">
            {enviando ? "Salvando…" : "Salvar estudante"}
          </Button>
          <Link
            href={cancelar}
            className={buttonVariants({ variant: "secondary" })}
          >
            Cancelar
          </Link>
        </div>
      </fieldset>
    </form>
  );
}
