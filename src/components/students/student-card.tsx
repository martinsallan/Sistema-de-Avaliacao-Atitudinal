import Link from "next/link";
import { StudentStatus } from "@/components/students/student-status";
import type { Estudante } from "@/types/domain";

type StudentCardProps = {
  estudante: Estudante;
};

export function CartaoEstudante({ estudante }: StudentCardProps) {
  const nameId = `student-name-${estudante.id}`;

  return (
    <Link
      href={`/students/${estudante.id}`}
      aria-labelledby={nameId}
      className="group block h-full rounded-card border border-line bg-surface p-5 hover:border-control-line hover:shadow-sm"
    >
      <article className="flex h-full flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <h2
            id={nameId}
            className="text-lg font-semibold wrap-anywhere text-ink group-hover:text-accent"
          >
            {estudante.nome}
          </h2>
          <span aria-hidden="true" className="text-lg leading-none text-accent">
            ↗
          </span>
        </div>
        <dl className="mt-auto grid gap-3 text-sm">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <dt className="text-muted">Matrícula</dt>
            <dd className="font-medium tabular-nums">{estudante.matricula}</dd>
          </div>
          <div>
            <dt className="sr-only">Situação</dt>
            <dd>
              <StudentStatus status={estudante.situacao} />
            </dd>
          </div>
        </dl>
      </article>
    </Link>
  );
}

export { CartaoEstudante as StudentCard };
